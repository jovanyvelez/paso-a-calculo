import test from 'node:test';
import assert from 'node:assert/strict';
import { parseAnswer, validateAnswer, validateQuestion } from '../js/learning/answer-validator.js';
import { modules, lessons, curriculumQuestions } from '../content/curriculum.js';
import { workshops, getWorkshop, getWorkshopSet, workshopQuestions, workshopExerciseTotal } from '../content/workshops.js';
import { diagnosticQuestions, reviewQuestions, examQuestions, generatedQuestions, practiceQuestions, moduleAssessment } from '../js/learning/exercise-engine.js';
import { units } from '../content/course-units.js';
import { labIds } from '../js/components/labs.js';

test('validates finite numbers, decimal comma, signs and fractions safely', () => {
  for (const [value, expected] of [['3/4', .75], [' 5 / 6 ', 5/6], ['−2', -2], ['0,125', .125], ['1e3', 1000], ['-.5', -.5]]) {
    assert.equal(parseAnswer(value), expected);
    assert.equal(validateAnswer(value, expected).correct, true);
  }
  for (const value of ['', '1/0', 'Infinity', 'NaN', '1/2/3', '2+2', 'alert(1)', '1.000,5', '1e999', '1 000']) {
    assert.equal(parseAnswer(value), null, value);
  }
  assert.equal(validateAnswer('0,8333', 5/6).correct, true);
  assert.equal(validateAnswer('0,83', 5/6).correct, false);
  assert.equal(validateAnswer('0', 5).correct, false);
  assert.equal(validateAnswer('599999', 600000).correct, false);
  assert.equal(validateAnswer('0,0079', .008).correct, false);
  assert.equal(validateAnswer('0,3/0,1', 3).correct, true);
});
test('curriculum has unique IDs, complete structured lessons and typed answers', () => {
  assert.equal(modules.length, 9);
  assert.equal(lessons.length, 45);
  assert.equal(new Set(lessons.map(l => l.id)).size, lessons.length);
  assert.equal(curriculumQuestions().length, 540);
  assert.equal(new Set(curriculumQuestions().map(q=>q.id)).size,540);
  for (const l of lessons) {
    assert.ok(modules.some(m => m.id === l.module));
    assert.ok(l.goal && l.concepts.length >= 3 && l.example.steps.length >= 3 && l.mistake);
    assert.ok(l.situation&&l.intuition&&l.formal&&l.error.length===3&&l.connection);
    assert.ok(l.examples.length>=3);
    assert.equal(l.questions.length, 12);
    assert.equal(practiceQuestions(l.id).length, 12);
    assert.ok(l.questions.some(q=>q.category==='concepto'));
    assert.ok(l.questions.some(q=>['aplicacion','procedimiento'].includes(q.category)));
    assert.ok(!l.lab||labIds.includes(l.lab));
    for (const q of l.questions) {
      if(q.type==='numeric') assert.ok(Number.isFinite(q.answer));
      assert.ok(q.hints.length===3 && q.explanation && q.prompt);
      assert.equal(validateQuestion(String(q.answer),q).correct,true);
    }
  }
});
test('diagnostic and integrator select distinct questions with balanced modules', () => {
  for (let i = 0; i < 20; i++) {
    const diagnostic = diagnosticQuestions(), exam = examQuestions();
    assert.equal(diagnostic.length, 16);
    assert.equal(exam.length, 16);
    assert.equal(new Set(diagnostic.map(q => q.id)).size, 16);
    assert.equal(new Set(exam.map(q => q.id)).size, 16);
    assert.equal(exam.filter(q=>q.reserved).length,8);
    assert.ok(diagnostic.every(q=>!q.reserved));
    assert.ok(diagnostic.every(q => !['calculo', 'trigonometria'].includes(q.moduleId)));
    assert.equal(diagnostic.filter(q=>q.moduleId==='fundamentos').length,4);
    for (const m of modules.filter(m=>!m.optional)) assert.equal(exam.filter(q => q.moduleId === m.id).length, 2);
  }
});
test('review prioritizes difficulties without duplicate questions', () => {
  const review = reviewQuestions({ read: ['orden'], attempts: [{ lessonId: 'signos', correct: false }] });
  assert.equal(review.length, 8);
  assert.equal(review[0].lessonId, 'signos');
  assert.equal(review[1].lessonId, 'signos');
  assert.equal(new Set(review.map(q => q.id)).size, review.length);
});
test('workshops offer 24 exercises per module with unique IDs and complete links', () => {
  assert.equal(workshops.length, 8);
  assert.equal(workshopExerciseTotal, 192);
  const ids = new Set();
  for (const module of modules.filter(m=>!m.optional)) {
    const workshop = getWorkshop(module.id);
    assert.ok(workshop, module.id);
    assert.equal(workshop.sets.length, 3);
    const moduleLessons = new Set(lessons.filter(l => l.module === module.id).map(l => l.id));
    const linkedLessons = new Set();
    for (const set of workshop.sets) {
      assert.equal(set.questions.length, 8);
      assert.ok(set.title);
      const questions = workshopQuestions(module.id, set.id);
      assert.equal(questions.length, 8);
      for (const question of questions) {
        assert.ok(!ids.has(question.id), `duplicate ID: ${question.id}`);
        ids.add(question.id);
        assert.equal(question.moduleId, module.id);
        assert.ok(moduleLessons.has(question.lessonId), `${question.id} links to ${question.lessonId}`);
        linkedLessons.add(question.lessonId);
        assert.ok(Number.isFinite(question.answer));
        assert.ok(question.prompt && question.hint && question.explanation);
        assert.equal(validateAnswer(String(question.answer), question.answer).correct, true);
      }
    }
    assert.ok([...linkedLessons].every(id=>moduleLessons.has(id)),`${module.id} workshop retains valid lesson links`);
  }
  assert.equal(ids.size, 192);
  assert.equal(getWorkshopSet('aritmetica', 'a').questions.length, 8);
  assert.equal(workshopQuestions('aritmetica', 'z').length, 0);
});
test('review interleaves without repeating question IDs', () => {
  const review = reviewQuestions({ read: [], attempts: [{ lessonId: 'limites', correct: false }] });
  assert.equal(review.length, 8);
  assert.equal(new Set(review.map(q => q.id)).size, 8);
  assert.ok(review.some(q => q.lessonId === 'limites'));
});
test('workshop keys match independently computed results in set order',()=>{
  const expected={
    aritmetica:[[-5,17,4,13,42,-30,15,10],[4,6,39,-15,8,6,0,16],[-24,20,400,-9,14,12,0,13]],
    fracciones:[[2/3,5/6,12,.6,.5,8,2,60],[.7,.5,30,.6,7/8,1/3,8,120],[.625,.3,30,.75,1.5,68,5/6,60]],
    potencias:[[16,9,-4,243,12,1,4,600000],[1/8,7,.03,64,7,100,18,4],[64,9,7200,8,1.25,-27,-3,-5]],
    algebra:[[14,10,3,13,6,3,11,5],[13,-8,3,-8,-4,4,15,-3],[19,10,7,2,7,4,20,4]],
    ecuaciones:[[5,4,6,4,7,-3,5,-1],[8,3,8,9,4,3,4,-4],[3,3,20,12,2,6,3,-9]],
    funciones:[[7,2,2,4,7,-4,13,7],[15,4,2,0,11,4,1,0],[.5,3,-4,5,3,9,4,3]],
    trigonometria:[[10,1/2,1,3/5,1,4/5,13,1/3],[.8,180,1,5/12,.25,12/13,15,1/6],[8,1.5,1,8,360,.75,.75,2/3]],
    calculo:[[5,4,12,1,6,4,1.5,2],[0,-6,6,.5,-1,7,3,8],[1,8,3,2,5,20,-2,-4]],
  };
  for(const {moduleId,sets} of workshops) {
    assert.deepEqual(sets.map(set=>workshopQuestions(moduleId,set.id).map(q=>q.answer)),expected[moduleId],moduleId);
  }
});
test('prerequisites form a valid acyclic graph',()=>{
  const visited=new Set(),visiting=new Set();
  function visit(id){
    assert.ok(!visiting.has(id),`cycle at ${id}`);
    if(visited.has(id))return;
    const l=lessons.find(l=>l.id===id);assert.ok(l,id);visiting.add(id);
    l.prerequisites.forEach(visit);visiting.delete(id);visited.add(id);
  }
  lessons.forEach(l=>visit(l.id));
});
test('independent numeric fixtures check one sample in every procedural family',()=>{
  const expected=[300,34,2,2,2,14,2,4,4,.1,1,1,16,2,2,2,1,.002,15,4,2,5,2,4,2,-2,3,4,5,2,2,4,4,7,2,12,2,10,1/3,.8,2,5,2,4,4];
  assert.equal(expected.length,units.length);
  units.forEach((u,i)=>assert.ok(Math.abs(u.task(2).answer-expected[i])<1e-10,u.id));
  for(const u of units)for(let n=2;n<=14;n++){
    const q=u.task(n);assert.ok(Number.isFinite(q.answer),`${u.id}:${n}`);
    assert.ok(q.steps.length>=3);
  }
});
test('reference lessons have four authored examples and independently checked numerical answers',()=>{
  const fixtures={
    signos:[null,5,11,24,null,-8,-6,-9,null,-24,12,6],
    'operar-fracciones':[null,5/7,.75,.5,null,7/12,1/12,.25,null,.5,3,19/15],
    rectas:[null,2,7,11,null,-2,0,1,null,2,null,-2],
  };
  for(const [id,answers]of Object.entries(fixtures)){
    const l=lessons.find(l=>l.id===id);
    assert.equal(l.examples.length,4);assert.equal(l.editorialStatus,'reference');
    answers.forEach((n,i)=>{if(n!==null)assert.equal(l.questions[i].answer,n);});
  }
});
test('typed validation rejects invalid choices and repeated ordering steps',()=>{
  const choice=lessons[0].questions.find(q=>q.type==='choice');
  assert.equal(validateQuestion('unlisted',choice).valid,false);
  const order={type:'order',items:[{id:'1'},{id:'2'},{id:'3'}],answer:'2,3,1'};
  assert.equal(validateQuestion('1,1,2',order).valid,false);
  assert.equal(validateQuestion('2,3,1',order).correct,true);
});
test('module assessments contain concept, procedure and earlier knowledge',()=>{
  for(const m of modules){
    const questions=moduleAssessment(m.id);
    assert.equal(questions.length,8);
    assert.equal(new Set(questions.map(q=>q.id)).size,8);
    assert.ok(questions.some(q=>q.category==='concepto'||q.category==='razonamiento'));
    assert.ok(questions.filter(q=>q.moduleId===m.id&&q.category==='procedimiento').length>=2);
    assert.deepEqual(questions.filter(q=>q.reserved).map(q=>q.moduleId),[m.id]);
    if(!m.optional)assert.equal(questions.filter(q=>q.moduleId!==m.id).length,2);
  }
  assert.deepEqual(moduleAssessment('invalid'),[]);
});
test('generated sessions always contain eight finite, explained questions', () => {
  for (let i = 0; i < 100; i++) {
    const questions = generatedQuestions();
    assert.equal(questions.length, 8);
    for (const q of questions) {
      assert.ok(Number.isFinite(q.answer));
      assert.ok(q.hint && q.explanation);
      assert.equal(validateAnswer(String(q.answer), q.answer).correct, true);
    }
  }
});
