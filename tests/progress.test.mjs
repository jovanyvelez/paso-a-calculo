import test from 'node:test';
import assert from 'node:assert/strict';
const memory=new Map();
globalThis.localStorage={getItem:key=>memory.get(key)??null,setItem:(key,value)=>memory.set(key,value)};
const storage=await import('../js/services/storage.js');
const progress=await import('../js/services/progress.js');
const quiz=await import('../js/views/quiz.js');
const {workshopQuestions}=await import('../content/workshops.js');
const {masteryFor}=await import('../js/learning/mastery.js');
const {getLesson}=await import('../content/curriculum.js');
const makeEvidence=(id,category,date='2026-12-01T10:00:00Z',correct=true,mode='ejercicios')=>({
  questionId:id,lessonId:'signos',category,version:2,correct,solved:correct,date,mode,hints:0,
});
const initial=()=>Array.from({length:10},(_,i)=>makeEvidence(`q${i}`,i<2?'concepto':'procedimiento'));
function answerCurrent(){
  const q=quiz.currentQuestion();
  quiz.submitAnswer(String(q.answer));quiz.quizAction('next-question');
}
test('six states are transparent and old two-question achievements do not grant consolidation',()=>{
  assert.equal(masteryFor('signos',[]).state,'sin-iniciar');
  assert.equal(masteryFor('signos',[],true).state,'aprendizaje');
  assert.equal(masteryFor('signos',[makeEvidence('q0','concepto')]).state,'practica');
  assert.equal(masteryFor('signos',initial()).state,'inicial');
  const legacy=[{lessonId:'signos',correct:true,date:'2026-12-01'}];
  assert.equal(masteryFor('signos',legacy).consolidated,false);
  assert.equal(masteryFor('signos',initial().map(a=>({...a,mode:'guiada'}))).autonomous,false);
  assert.equal(masteryFor('signos',initial().map(a=>({...a,mode:'diagnostico'}))).autonomous,false);
  assert.equal(masteryFor('signos',initial().map(a=>({...a,category:'procedimiento'}))).autonomous,false);
});
test('consolidation needs delayed retrieval, not immediate repetition',()=>{
  const later=Array.from({length:3},(_,i)=>makeEvidence(`q${i}`,'concepto','2026-12-02T10:00:00Z',true,'recuperacion'));
  assert.equal(masteryFor('signos',[...initial(),...later]).consolidated,true);
  assert.equal(masteryFor('signos',[...initial(),...later.map(a=>({...a,date:'2026-12-01T12:00:00Z'}))]).consolidated,false);
  const repeated=later.map(a=>({...a,questionId:'q0'}));
  assert.equal(masteryFor('signos',[...initial(),...repeated]).consolidated,false);
});
test('one error preserves milestones; repeated recent difficulties recommend review',()=>{
  const later=Array.from({length:3},(_,i)=>makeEvidence(`q${i}`,'concepto','2026-12-02T10:00:00Z',true,'recuperacion'));
  const history=[...initial(),...later];
  history.push(makeEvidence('q0','concepto','2026-12-03T10:00:00Z',false));
  assert.equal(masteryFor('signos',history).state,'consolidado');
  for(let i=1;i<5;i++)history.push(makeEvidence(`q${i}`,'procedimiento','2026-12-03T10:01:00Z',false));
  const status=masteryFor('signos',history);
  assert.equal(status.state,'repaso');assert.equal(status.consolidated,true);
});
test('profiles isolate data; reading is not mastery; imports preserve old and new evidence',()=>{
  const first=storage.getProfile().id;progress.markRead('signos');
  assert.equal(progress.lessonStatus('signos').state,'aprendizaje');
  progress.completePractice('signos',[{correct:true},{correct:true}]);
  assert.equal(progress.overallProgress(),0);
  storage.createProfile('  Amiga  ');assert.equal(storage.getProfile().name,'Amiga');
  assert.equal(storage.getProfile().read.length,0);
  storage.switchProfile(first);assert.ok(storage.getProfile().read.includes('signos'));
  const count=storage.getProfiles().length;
  storage.importData(JSON.stringify({version:1,profiles:[{name:'Anterior',read:['signos'],mastered:['signos'],
    attempts:getLesson('signos').questions.map(q=>({version:2,questionId:q.id,lessonId:'signos',
      category:q.category,correct:true,date:'2026-12-01T10:00:00Z',mode:'ejercicios'})),
    activity:{'2026-12-01':2},workshops:[],unknown:'ignored'}]}));
  assert.equal(storage.getProfiles().length,count+1);
  assert.deepEqual(storage.getProfile().mastered,['signos']);
  assert.equal(storage.getProfile().unknown,undefined);
  assert.equal(progress.lessonStatus('signos').autonomous,true);
  assert.equal(progress.lessonStatus('signos').consolidated,false);
  const snapshot=JSON.stringify(storage.getProfiles());
  assert.throws(()=>storage.importData('{"version":1,"profiles":[{}]}'));
  assert.equal(JSON.stringify(storage.getProfiles()),snapshot);
});
test('quiz offers progressive hints and never forces a solution after two errors',()=>{
  storage.createProfile('Ayudas');quiz.clearQuiz();quiz.startQuiz('ejercicios','signos');
  quiz.submitAnswer('unlisted');
  assert.equal(storage.getProfile().attempts.length,0);
  quiz.quizAction('hint');quiz.quizAction('hint');
  assert.ok(quiz.quizView().includes('Ayudas progresivas'));
  answerCurrent();
  assert.equal(storage.getProfile().attempts[0].correct,false);
  assert.equal(storage.getProfile().attempts[0].solved,true);
  const numeric=quiz.currentQuestion();assert.equal(numeric.type,'numeric');
  quiz.submitAnswer('999');quiz.submitAnswer('998');
  assert.equal(storage.getProfile().attempts.length,1);
  assert.ok(quiz.quizView().includes('Ver solución completa'));
  quiz.quizAction('show-solution');
  assert.equal(storage.getProfile().attempts.length,2);
  assert.equal(storage.getProfile().attempts[1].solved,false);
  quiz.clearQuiz();
});
test('session resumes answers and hints without duplicating records',()=>{
  storage.createProfile('Persistencia');quiz.startQuiz('ejercicios','signos');
  answerCurrent();quiz.quizAction('hint');quiz.rememberInput('3/4');
  const before=storage.getProfile().attempts.length;
  quiz.clearQuiz();quiz.startQuiz('ejercicios','signos');
  assert.ok(quiz.quizView().includes('Retomaste tu sesión'));
  assert.ok(quiz.quizView().includes('Ayudas progresivas'));
  assert.equal(storage.getProfile().attempts.length,before);
  assert.ok(quiz.quizView().includes('3/4'));
  quiz.clearQuiz();
});
test('full lesson practice supplies initial mastery, never immediate consolidation',()=>{
  storage.createProfile('Autonomía');quiz.startQuiz('ejercicios','signos');
  for(let i=0;i<12;i++)answerCurrent();
  assert.equal(progress.lessonStatus('signos').state,'inicial');
  assert.equal(progress.overallProgress(),0);
  assert.ok(quiz.quizView().includes('Dominio inicial'));
  quiz.clearQuiz();
});
test('workshop scores, retries and old routes still work',()=>{
  storage.createProfile('Talleres');quiz.startQuiz('taller','aritmetica','a');
  for(const q of workshopQuestions('aritmetica','a')){
    quiz.submitAnswer(String(q.answer));quiz.quizAction('next-question');
  }
  assert.equal(progress.workshopSummary('aritmetica').bestTotal,8);
  assert.equal(storage.getProfile().workshops.length,1);
  quiz.retryQuiz();quiz.quizAction('hint');answerCurrent();
  for(let i=1;i<8;i++)answerCurrent();
  assert.equal(progress.workshopSummary('aritmetica').sets[0].best,8);
  assert.equal(progress.workshopSummary('aritmetica').sets[0].attempts,2);
  quiz.clearQuiz();
});
test('unknown quiz lessons do not throw or borrow unrelated questions',()=>{
  quiz.startQuiz('ejercicios','no-existe');
  assert.ok(quiz.quizView().includes('No encontramos'));
  quiz.clearQuiz();
});
test('phase-2 evidence and vacation preference survive additive import without losing old attempts',()=>{
  storage.createProfile('Revisión de objetivos');
  const l=getLesson('posicional');
  const attempts=l.questions.map(q=>({version:2,questionId:q.id,lessonId:l.id,correct:true,solved:true,
    category:q.category,type:q.type,date:'2026-12-03T10:00:00Z',mode:'ejercicios',hints:0}));
  attempts.unshift({version:2,questionId:'posicional:v2:n0',lessonId:l.id,correct:true,
    category:'procedimiento',date:'2026-12-01T10:00:00Z',mode:'ejercicios'});
  storage.updateProfile({attempts,studyRoute:'completa'});
  const before=progress.lessonStatus(l.id);
  const profile=JSON.parse(JSON.stringify(storage.getProfile()));
  storage.importData(JSON.stringify({version:1,profiles:[profile]}));
  const after=progress.lessonStatus(l.id);
  assert.equal(storage.getProfile().studyRoute,'completa');
  assert.equal(storage.getProfile().attempts.length,13);
  assert.equal(after.previousEvidence,1);
  assert.equal(after.autonomous,true);
  assert.deepEqual(after.coverage,before.coverage);
});
