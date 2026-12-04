import { foundationLessons } from './fundamentos.js';
import { arithmeticLessons } from './aritmetica.js';
import { powerLessons } from './potencias.js';
import { algebraLessons } from './algebra.js';
import { functionLessons } from './funciones.js';
export const revisedLessons = { ...foundationLessons, ...arithmeticLessons, ...powerLessons, ...algebraLessons, ...functionLessons };
export function applyPhase2(lesson) {
  const revision=revisedLessons[lesson.id];
  if(!revision)return lesson;
  const objectiveIds=revision.objectives.map((_,i)=>`${lesson.id}:objetivo:${i}`);
  return { ...lesson, ...revision, goal:revision.objectives[0],
    example:revision.examples[0], editorialStatus:'phase2-reviewed', evidenceRevision:'p2',
    objectiveIds,
    questions:revision.questions.map((question,i)=>({
      ...question, id:`${lesson.id}:p2:${i}`, lessonId:lesson.id, moduleId:lesson.module,
      objectiveIds:[objectiveIds[question.objective]],
      cognitiveDemand:question.skill,
      level:['procedimiento','interpretacion'].includes(question.skill)?'basico':
        ['contexto','transferencia'].includes(question.skill)?'integracion':'intermedio',
    })),
  };
}
