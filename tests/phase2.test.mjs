import test from 'node:test';
import assert from 'node:assert/strict';
import { lessons, getLesson } from '../content/curriculum.js';
import { revisedLessons } from '../content/phase2/index.js';
import { masteryFor } from '../js/learning/mastery.js';
import { retrievalQuestions } from '../js/learning/exercise-engine.js';
import { essentialIds, essentialStages, recoveryIds, priorityOf } from '../content/study-paths.js';
import { validateQuestion } from '../js/learning/answer-validator.js';

test('42 revised lessons have individually authored examples and objective-aligned cognitive diversity',()=>{
  assert.equal(Object.keys(revisedLessons).length,42);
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
test('all 45 lessons expose paper tasks and all 504 revised questions are objective-aligned',()=>{
  assert.equal(lessons.length,45);
  assert.equal(lessons.filter(l=>l.editorialStatus).length,45);
  assert.equal(lessons.reduce((n,l)=>n+l.questions.length,0),540);
  assert.ok(lessons.every(l=>l.objectiveIds.length===4&&l.paper?.checks.length===3));
  assert.equal(lessons.filter(l=>l.examples.some(e=>e.tex)).length,10);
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
    'fracciones-base':{1:2,3:15,6:2/3,8:28,9:3,10:15},
    'comparar-fracciones':{1:1.5,4:1/12,6:.875,9:7},
    'fracciones-complejas':{1:2/3,3:4/3,4:.5,8:.5,9:1.5,10:.5},
    porcentajes:{0:30,2:60,3:100,5:192,6:80,7:20,9:99},
    lineales:{1:4,3:8,4:-2,9:6,10:5},
    'ecuaciones-fracciones':{1:10,3:6,4:7,6:-3,7:-1,9:24,10:21},
    cuadraticas:{1:2,3:3,5:-5,6:0,9:7,11:4},
    despejes:{0:6,3:3,4:-2,9:4,11:40},
    intervalos:{2:4,5:4,10:4},
    coordenadas:{1:20,3:4,4:5,6:12,8:5},
    funcion:{2:2,4:14,6:3,10:2},
    transformaciones:{0:4,3:5,6:12,9:2,10:3},
    tramos:{0:-2,1:1,4:4,6:2,9:5},
    inversas:{0:4,2:4,4:3,8:-3,10:10},
    exponenciales:{1:3,3:1,4:7,6:8,9:3,10:5},
    triangulos:{2:17,3:15,4:12,6:5/13,8:.75,9:9},
    radianes:{0:2,3:.5,4:60,6:-1,7:1,10:3},
    identidades:{1:.64,3:.8,4:-.8,6:.5,7:1,10:.75},
    'graficas-trig':{0:1,2:-1,3:3,4:1,9:12,10:1},
    limites:{1:5,3:10,4:1.5,10:26},
    laterales:{1:3,2:5,4:6,7:9,10:0},
    indeterminaciones:{1:1,2:0,3:6,6:1/6,10:8},
    derivadas:{0:6,3:4.1,6:10,7:25,11:6},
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
  const trig=getLesson('identidades');
  assert.ok(trig.examples.some(e=>e.steps.join(' ').includes('segundo cuadrante')));
  const calc=getLesson('derivadas');
  assert.ok(calc.examples.some(e=>e.expression.includes('f(3)')));
  assert.ok(lessons.every(l=>l.paper?.prompt&&l.paper.steps.length&&l.paper.checks.length));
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
  for(const {id} of lessons){
    const l=getLesson(id),questions=retrievalQuestions(id);
    assert.equal(questions.length,4);
    assert.equal(new Set(questions.map(q=>q.id)).size,4);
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
  assert.equal(priorityOf('logaritmos'),'Recomendado');
  assert.equal(priorityOf('signos'),'Fundamental');
  assert.equal(priorityOf('cientifica'),'Complementario');
  const weeks=essentialStages.filter(stage=>!stage.conditional);
  assert.equal(weeks.length,5);
  assert.deepEqual([0,1].map(i=>weeks.reduce((total,week)=>total+week.hours[i],0)),[40,55]);
});
