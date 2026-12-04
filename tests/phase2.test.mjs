import test from 'node:test';
import assert from 'node:assert/strict';
import { lessons, getLesson } from '../content/curriculum.js';
import { revisedLessons } from '../content/phase2/index.js';
import { masteryFor } from '../js/learning/mastery.js';
import { retrievalQuestions } from '../js/learning/exercise-engine.js';
import { essentialIds, essentialStages, recoveryIds, priorityOf } from '../content/study-paths.js';
import { validateQuestion } from '../js/learning/answer-validator.js';

test('19 revised lessons have individually authored examples and objective-aligned cognitive diversity',()=>{
  assert.equal(Object.keys(revisedLessons).length,19);
  for(const id of Object.keys(revisedLessons)){
    const l=getLesson(id);
    assert.equal(l.editorialStatus,'phase2-reviewed');
    assert.equal(l.examples.length,4);
    assert.equal(new Set(l.examples.map(ex=>ex.expression)).size,4);
    assert.equal(l.questions.length,12);
    assert.equal(l.objectives.length,4);
    assert.ok(l.segments.length>=4);
    for(const ex of l.examples)assert.ok(ex.strategy&&ex.steps.length>=3&&ex.verification,id);
    assert.ok(new Set(l.questions.map(q=>q.skill)).size>=6,id);
    assert.ok(l.questions.filter(q=>q.type==='choice').length>=4,id);
    assert.ok(l.questions.filter(q=>q.category==='procedimiento'||q.category==='aplicacion').length>=2,id);
    for(const objectiveId of l.objectiveIds){
      assert.equal(l.questions.filter(q=>q.objectiveIds.includes(objectiveId)).length,3,`${id}:${objectiveId}`);
    }
    assert.equal(new Set(l.questions.map(q=>q.prompt)).size,12,id);
    for(const q of l.questions){
      assert.ok(q.hints.length===3&&q.hints.every(Boolean));
      assert.ok(['baja','moderada'].includes(q.arithmeticLoad));
      assert.equal(validateQuestion(String(q.answer),q).correct,true);
    }
  }
});
test('independent numeric fixtures cover every numeric question in the revised modules',()=>{
  // Key = question index; each value was checked against the stated problem,
  // separately from the content's stored answer or explanation.
  const fixtures={
    posicional:{0:.6,1:308.05,4:.05,6:35,8:2.35,9:6.3},
    'sumar-restar':{0:85,3:217,4:33,6:5.47,7:1.25,9:425,11:7.35},
    'multiplicar-dividir':{0:42,2:7,3:416,5:.72,6:5,8:87,9:8,11:2},
    conjuntos:{2:-5,4:5,6:9,7:18,9:.25,11:.5},
    orden:{1:21,3:12,4:9,6:5,7:5,10:4},
    estimar:{2:2,3:0,6:10,7:6,10:600},
    mcm:{0:12,2:15,3:24,6:18,8:3,10:2},
    exponentes:{0:27,1:-16,4:3,6:.04,8:8,9:63},
    raices:{0:9,2:11,3:4,4:5,6:6,8:-5,9:5,11:4},
    'exponentes-racionales':{1:5,3:4,4:125,6:.25,9:25},
    conjugadas:{0:6,1:6,5:2,6:3,9:1},
    cientifica:{0:-4,2:.008,3:600,4:4000,6:2500,8:2000,10:500},
    expresiones:{1:8,3:14,4:18,5:4,6:-2,8:10,10:2},
    distributiva:{1:133,3:2,5:5,6:-10,9:44,10:2496},
    factorizar:{0:2,4:4,6:3,9:3,11:7},
    'racionales-algebra':{1:8,4:5/6,7:2,9:5},
    dominio:{0:-4,2:3,5:2,7:4,10:3},
    composicion:{1:10,4:1,5:4,9:85},
    logaritmos:{0:3,1:-3,3:5,4:3,6:7,8:4,11:-2},
  };
  for(const [id,answers]of Object.entries(fixtures)){
    const l=getLesson(id);
    assert.equal(Object.keys(answers).length,l.questions.filter(q=>q.type==='numeric').length,id);
    for(const [i,expected]of Object.entries(answers))assert.equal(l.questions[i].answer,expected,`${id}:${i}`);
  }
});
test('critical conceptual restrictions and exceptions are explicit',()=>{
  const expectedText={
    conjugadas:['x=1','1/2','x≠1'],
    'racionales-algebra':['x≠−1','x≠2','divisor'],
    dominio:['intersección','dominio','rango'],
    composicion:['x=0','x≠0','interior'],
    logaritmos:['x>2','−2','b>0'],
  };
  for(const [id,terms]of Object.entries(expectedText)){
    const l=getLesson(id);
    const text=JSON.stringify(l);
    for(const term of terms)assert.ok(text.includes(term),`${id} missing ${term}`);
  }
});
test('easy arithmetic can require conceptual reasoning; arithmetic load is a separate annotation',()=>{
  const difficult=getLesson('conjugadas').questions[9];
  assert.equal(difficult.skill,'interpretacion');
  assert.equal(difficult.arithmeticLoad,'baja');
  const calculation=getLesson('multiplicar-dividir').questions[3];
  assert.equal(calculation.skill,'procedimiento');
  assert.equal(calculation.arithmeticLoad,'moderada');
});
test('objective coverage prevents credit for eight successes concentrated on earlier goals',()=>{
  const l=getLesson('posicional'),policy={questions:l.questions,objectiveIds:l.objectiveIds};
  const attempts=l.questions.slice(0,8).map(q=>({version:2,questionId:q.id,lessonId:l.id,correct:true,
    category:q.category,date:'2026-12-03T10:00:00Z',mode:'ejercicios'}));
  const status=masteryFor(l.id,attempts,true,policy);
  assert.equal(status.autonomous,false);
  assert.equal(status.coverage[3].count,0);
  const complete=l.questions.map(q=>({version:2,questionId:q.id,lessonId:l.id,correct:true,
    category:q.category,date:'2026-12-03T10:01:00Z',mode:'ejercicios'}));
  assert.equal(masteryFor(l.id,complete,true,policy).autonomous,true);
});
test('old-revision evidence stays historical and cannot stand in for new objectives',()=>{
  const l=getLesson('posicional');
  const old=Array.from({length:12},(_,i)=>({version:2,questionId:`posicional:v2:${i}`,lessonId:l.id,
    category:i<3?'concepto':'procedimiento',correct:true,date:'2026-12-01T10:00:00Z',mode:'ejercicios'}));
  const before=JSON.stringify(old);
  const status=masteryFor(l.id,old,true,{questions:l.questions,objectiveIds:l.objectiveIds});
  assert.equal(status.autonomous,false);
  assert.equal(status.previousEvidence,12);
  assert.equal(JSON.stringify(old),before);
});
test('retrieval samples all four objectives of revised lessons',()=>{
  for(const id of Object.keys(revisedLessons)){
    const l=getLesson(id),questions=retrievalQuestions(id);
    assert.equal(questions.length,4);
    assert.equal(new Set(questions.flatMap(q=>q.objectiveIds)).size,4);
    assert.ok(questions.every(q=>l.questions.some(item=>item.id===q.id)));
  }
});
test('essential vacation path is unique, explicit and prerequisite-complete',()=>{
  const ids=essentialStages.flatMap(stage=>stage.ids);
  assert.equal(new Set(ids).size,ids.length);
  const visited=new Set();
  for(const id of ids){
    const l=getLesson(id);assert.ok(l,id);
    for(const p of l.prerequisites)assert.ok(visited.has(p),`${id} needs ${p} before it`);
    visited.add(id);
  }
  assert.ok(essentialIds.length<lessons.length);
  assert.equal(recoveryIds.length,3);
  assert.equal(priorityOf('logaritmos'),'Complementario según tu programa');
  assert.equal(priorityOf('signos'),'Ruta esencial');
});
