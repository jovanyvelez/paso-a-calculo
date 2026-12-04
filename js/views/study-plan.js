import { modules, lessons, getLesson, moduleLessons } from '../../content/curriculum.js';
import { getProfile } from '../services/storage.js';
import { nextLesson, lessonStatus } from '../services/progress.js';
import { pageHeading } from '../components/ui.js';
import { essentialStages, priorityOf } from '../../content/study-paths.js';
export function studyPlan() {
  const p=getProfile(),next=nextLesson();
  const full=p.studyRoute==='completa';
  const recovery=p.diagnostic?.results.some(r=>r.moduleId==='fundamentos'&&!r.correct);
  return `<div class="page">${pageHeading('Tu ruta, no una carrera','El ritmo se decide por comprensión, no por una fecha fija.')}
    <div class="notice"><strong>Cinco semanas · 40–55 horas de estudio.</strong> El presupuesto es de 8–11 horas semanales, incluido el diagnóstico, el trabajo en papel y el repaso. Por ejemplo, reparte 8–10 horas en cinco días con dos bloques de 48–60 minutos, separados por una pausa. Usa la hora adicional si necesitas consolidar un tema.</div>
    <div class="filters" role="group" aria-label="Elegir ruta"><button class="filter ${!full?'active':''}" data-action="study-route" data-route="esencial" aria-pressed="${!full}">Esencial de vacaciones</button><button class="filter ${full?'active':''}" data-action="study-route" data-route="completa" aria-pressed="${full}">Curso completo</button></div>
    ${!full?`<div class="notice"><strong>Si necesitas más aritmética:</strong> puedes usar las dos primeras semanas para recuperar operaciones y trabajar fracciones, la tercera para potencias y álgebra, y las dos últimas para ecuaciones y gráficas. Reserva tiempo para volver a resolver sin apuntes. Deja composición y límites para después si todavía necesitas apoyo con esos fundamentos.</div>`:''}
    ${recovery?'<div class="notice warm">Tu diagnóstico sugiere empezar por recuperación aritmética. Es una orientación basada en pocas preguntas, no una etiqueta ni un bloqueo.</div>':''}
    <div class="daily-card"><div><div class="eyebrow">SIGUIENTE PASO SUGERIDO</div><h3>${next.title}</h3><p>La recomendación tiene en cuenta dificultades y prerrequisitos. Puedes abrir cualquier otro tema.</p></div><a class="btn" href="#/leccion/${next.id}">Explorar</a></div>
    <div class="schedule" style="margin-top:24px">${full?modules.map((m,i)=>`<section class="card"><div class="eyebrow">${m.optional?'RECUPERACIÓN OPCIONAL':`ETAPA ${i}`}</div><h2 style="margin-top:10px">${m.title}</h2><p>${m.description}</p><div class="schedule-days">${moduleLessons(m.id).map(l=>`<a class="schedule-day" href="#/leccion/${l.id}"><h3>${l.title}</h3><p>${priorityOf(l.id)} · ${lessonStatus(l.id).label}</p></a>`).join('')}</div></section>`).join(''):
    essentialStages.map(stage=>`<section class="card"><h2>${stage.title}</h2><p>${stage.hours?`<strong>${stage.hours.join('–')} h.</strong> `:''}${stage.note}</p><div class="schedule-days">${stage.ids.map(id=>{
      const l=getLesson(id);
      return `<a class="schedule-day" href="#/leccion/${id}"><h3>${l.title}</h3><p>${lessonStatus(id).label}</p></a>`;
    }).join('')}</div></section>`).join('')}</div>
    ${!full?`<section class="card" style="margin-top:24px"><h2>Recomendados si tienes tiempo</h2><p>Estudia exponenciales antes de logaritmos y recupera la idea de inversa. Si tu programa empieza con trigonometría, prioriza triángulos y radianes. Elige según tu punto de partida y el programa de tu carrera.</p><ul>${lessons.filter(l=>priorityOf(l.id)==='Recomendado').map(l=>`<li><a class="text-link" href="#/leccion/${l.id}">${l.title}</a></li>`).join('')}</ul><h3>Complementarios</h3><ul>${lessons.filter(l=>priorityOf(l.id)==='Complementario').map(l=>`<li><a class="text-link" href="#/leccion/${l.id}">${l.title}</a></li>`).join('')}</ul></section>`:''}
    <section class="card" style="margin-top:24px"><h2>Cómo organizar una sesión</h2><p>Empieza con cinco minutos de recuperación sin mirar. Después trabaja un concepto y resuelve en papel: anota cada cambio y por qué es válido. Si te atascas, escribe qué intentaste antes de abrir una pista. Al cerrar, anota el primer paso que corregirías. Al día siguiente intenta un ejercicio sin apuntes, y vuelve a él varios días después.</p></section></div>`;
}
