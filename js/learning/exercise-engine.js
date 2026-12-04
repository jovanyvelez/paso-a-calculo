import { curriculumQuestions, modules, getLesson } from '../../content/curriculum.js';
import { workshops, workshopQuestions } from '../../content/workshops.js';
import { assessmentTransfer } from '../../content/assessment-transfer.js';
export const shuffle = array => {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
export function diagnosticQuestions() {
  const all = curriculumQuestions();
  // Start with recovery, then sample prerequisite modules; never assume calculus.
  const foundation = ['posicional','sumar-restar','multiplicar-dividir'].map(id=>
    shuffle(all.filter(q=>q.lessonId===id&&q.type==='numeric'))[0]);
  foundation.push(shuffle(all.filter(q=>q.moduleId==='fundamentos'&&q.type==='choice'))[0]);
  return [...foundation,...modules.filter(m=>!['fundamentos','calculo','trigonometria'].includes(m.id))
    .flatMap(m=>shuffle(all.filter(q=>q.moduleId===m.id)).slice(0,2))];
}
const workshopBank = () => workshops.flatMap(workshop =>
  workshop.sets.flatMap(set => workshopQuestions(workshop.moduleId, set.id)));
export function reviewQuestions(profile, count = 8) {
  const all = [...curriculumQuestions(), ...workshopBank()];
  const latest = new Map();
  for(const a of profile.attempts) latest.set(a.questionId || a.lessonId,a);
  const weakIds = [...new Set([...latest.values()].filter(a=>!a.correct).map(a=>a.lessonId))];
  const seen=new Set(),chosen=[];
  const add = list => {for(const q of list)if(!seen.has(q.id)&&chosen.length<count){seen.add(q.id);chosen.push(q);}};
  add(shuffle(all.filter(q=>weakIds.includes(q.lessonId))).slice(0,3));
  const explored = new Set([...profile.read,...profile.attempts.map(a=>a.lessonId)]);
  // Interleave earlier modules instead of drilling only the last weak topic.
  for(const m of modules) add(shuffle(all.filter(q=>q.moduleId===m.id&&explored.has(q.lessonId))).slice(0,1));
  add(shuffle(all.filter(q=>explored.has(q.lessonId))));
  add(shuffle(all.filter(q=>q.moduleId==='fundamentos')));
  add(shuffle(all));
  return chosen;
}
export function practiceQuestions(id) {
  return getLesson(id)?.questions || [];
}
export function retrievalQuestions(id) {
  const l=getLesson(id);
  if(!l) return [];
  if(l.objectiveIds) {
    const selected=[];
    for(const objectiveId of l.objectiveIds) {
      const candidates=shuffle(l.questions.filter(q=>q.objectiveIds.includes(objectiveId)&&!selected.includes(q)));
      if(candidates.length) selected.push(candidates[0]);
    }
    return selected;
  }
  return [shuffle(l.questions.filter(q=>q.category==='concepto'))[0],
    shuffle(l.questions.filter(q=>q.category==='razonamiento'))[0],
    ...shuffle(l.questions.filter(q=>['procedimiento','aplicacion'].includes(q.category))).slice(0,2)].filter(Boolean);
}
export function guidedQuestions(id) { return practiceQuestions(id).slice(0,4); }
export function moduleAssessment(id) {
  const list=modules.find(m=>m.id===id);
  if(!list)return [];
  const moduleBank=curriculumQuestions().filter(q=>q.moduleId===id);
  const conceptual=shuffle(moduleBank.filter(q=>['concepto','razonamiento'].includes(q.category))).slice(0,3);
  const procedural=shuffle(moduleBank.filter(q=>q.category==='procedimiento')).slice(0,2);
  const previous=modules.slice(0,modules.indexOf(list)).map(m=>m.id);
  const earlier=shuffle(curriculumQuestions().filter(q=>previous.includes(q.moduleId))).slice(0,2);
  const selected=[...conceptual,...procedural,...earlier];
  const remainder=shuffle(moduleBank.filter(q=>!selected.includes(q)));
  const transfer=assessmentTransfer.find(q=>q.moduleId===id);
  return [...selected,...remainder.slice(0,7-selected.length),transfer];
}
export function examQuestions() {
  const all = curriculumQuestions();
  return modules.filter(m=>!m.optional).flatMap(m => [
    shuffle(all.filter(q=>q.moduleId===m.id&&['concepto','razonamiento'].includes(q.category)))[0],
    assessmentTransfer.find(q=>q.moduleId===m.id),
  ]);
}
export function generatedQuestions() {
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  return Array.from({ length: 8 }, (_, i) => {
    const a = rand(2, 12), b = rand(2, 10), x = rand(-5, 8);
    const linear = i % 2 === 1;
    const lessonId = linear ? 'lineales' : 'orden';
    return { id: `generated-${i}`, lessonId, moduleId: getLesson(lessonId).module,
      prompt: linear ? `Resuelve: ${a}x + ${b} = ${a * x + b}. ¿Cuánto vale x?` : `Calcula: ${a} + ${b} × ${Math.abs(x) + 1}.`,
      answer: linear ? x : a + b * (Math.abs(x) + 1),
      hint: linear ? `Resta ${b} en ambos lados y luego divide entre ${a}.` : 'Multiplica primero y suma después.',
      explanation: linear ? `${a}x = ${a * x}; al dividir entre ${a}, x = ${x}.` :
        `${b} × ${Math.abs(x) + 1} = ${b * (Math.abs(x) + 1)}; suma ${a} para obtener ${a + b * (Math.abs(x) + 1)}.` };
  });
}
