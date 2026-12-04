import { foundationLessons } from './fundamentos.js';
import { arithmeticLessons } from './aritmetica.js';
import { powerLessons } from './potencias.js';
import { algebraLessons } from './algebra.js';
import { functionLessons } from './funciones.js';
import { fractionLessons } from './fracciones.js';
import { equationLessons } from './ecuaciones.js';
import { remainingFunctionLessons } from './funciones-pendientes.js';
import { trigonometryLessons } from './trigonometria.js';
import { calculusLessons } from './calculo.js';
import { paperTasks } from '../paper-tasks.js';
const referenceGoals = {
  signos:[0,1,1,2,1,1,2,3,2,3,0,3],
  'operar-fracciones':[0,1,1,1,[0,3],1,3,1,[0,1],2,2,[1,3]],
  rectas:[1,1,2,0,1,[1,3],3,2,[0,3],1,3,[0,1]],
};
export const revisedLessons = { ...foundationLessons, ...arithmeticLessons, ...powerLessons,
  ...algebraLessons, ...functionLessons, ...fractionLessons, ...equationLessons,
  ...remainingFunctionLessons, ...trigonometryLessons, ...calculusLessons };
export function applyPhase2(lesson) {
  const revision=revisedLessons[lesson.id];
  if(!revision) {
    const map=referenceGoals[lesson.id];
    if(!map)return lesson;
    const objectiveIds=lesson.objectives.map((_,i)=>`${lesson.id}:objetivo:${i}`);
    return {...lesson,objectiveIds,evidenceRevision:'reference-1',paper:paperTasks[lesson.id],
      questions:lesson.questions.map((q,i)=>({...q,objectiveIds:[map[i]].flat().map(n=>objectiveIds[n])}))};
  }
  const objectiveIds=revision.objectives.map((_,i)=>`${lesson.id}:objetivo:${i}`);
  return { ...lesson, ...revision, goal:revision.objectives[0],
    example:revision.examples[0], editorialStatus:'phase2-reviewed', evidenceRevision:'p2',
    objectiveIds,paper:revision.paper||paperTasks[lesson.id],
    questions:revision.questions.map((question,i)=>({
      ...question, id:`${lesson.id}:p2:${i}`, lessonId:lesson.id, moduleId:lesson.module,
      objectiveIds:[objectiveIds[question.objective]],
      cognitiveDemand:question.skill,
      level:['procedimiento','interpretacion'].includes(question.skill)?'basico':
        ['contexto','transferencia'].includes(question.skill)?'integracion':'intermedio',
    })),
  };
}
