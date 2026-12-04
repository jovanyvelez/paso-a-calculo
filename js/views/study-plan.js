import { modules, moduleLessons } from '../../content/curriculum.js';
import { getProfile } from '../services/storage.js';
import { nextLesson, lessonStatus } from '../services/progress.js';
import { pageHeading } from '../components/ui.js';
export function studyPlan() {
  const p=getProfile(),next=nextLesson();
  const recovery=p.diagnostic?.results.some(r=>r.moduleId==='fundamentos'&&!r.correct);
  return `<div class="page">${pageHeading('Tu ruta, no una carrera','El ritmo se decide por comprensión, no por una fecha fija.')}
    <div class="notice">Propuesta de vacaciones: sesiones de 30–45 minutos con pausa. Una lección puede requerir varias sesiones. No prometemos completar la nivelación en cuatro semanas si necesitas reconstruir bases.</div>
    ${recovery?'<div class="notice warm">Tu diagnóstico sugiere empezar por recuperación aritmética. Es una orientación basada en pocas preguntas, no una etiqueta ni un bloqueo.</div>':''}
    <div class="daily-card"><div><div class="eyebrow">SIGUIENTE PASO SUGERIDO</div><h3>${next.title}</h3><p>La recomendación tiene en cuenta dificultades y prerrequisitos. Puedes abrir cualquier otro tema.</p></div><a class="btn" href="#/leccion/${next.id}">Explorar</a></div>
    <div class="schedule" style="margin-top:24px">${modules.map((m,i)=>`<section class="card"><div class="eyebrow">${m.optional?'RECUPERACIÓN OPCIONAL':`ETAPA ${i}`}</div><h2 style="margin-top:10px">${m.title}</h2><p>${m.description}</p><div class="schedule-days">${moduleLessons(m.id).map(l=>`<a class="schedule-day" href="#/leccion/${l.id}"><h3>${l.title}</h3><p>${lessonStatus(l.id).label}</p><span class="text-link">Comprender → explorar → practicar</span></a>`).join('')}</div></section>`).join('')}</div>
    <section class="card" style="margin-top:24px"><h2>Cómo organizar una sesión</h2><p>5 minutos: intenta recordar sin mirar. 10–15: explora un concepto y un ejemplo. 10–15: practica. 5: explica un error que ahora evitarías. Al día siguiente, recupera lo aprendido con otras preguntas. Si persiste una dificultad, vuelve a una base concreta o consulta a un docente.</p></section></div>`;
}
