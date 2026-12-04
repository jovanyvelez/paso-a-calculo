import { modules, getModule, moduleLessons } from '../../content/curriculum.js';
import { workshops, getWorkshop, workshopExerciseTotal } from '../../content/workshops.js';
import { workshopSummary } from '../services/progress.js';
import { pageHeading, workshopCard, progressBar, backLink } from '../components/ui.js';
import { icon } from '../components/icons.js';

export function workshopsView() {
  const sessions = workshops.reduce((total, item) => total + item.sets.length, 0);
  return `<div class="page">${pageHeading('Talleres para practicar de verdad', `${workshops.length} talleres · ${sessions} sesiones · ${workshopExerciseTotal} ejercicios`)}
    <p class="page-intro">Cada módulo tiene tres sesiones de ocho ejercicios. Puedes repetirlas cuantas veces quieras: el objetivo no es acertar rápido, sino entender el procedimiento y reconocerlo con números distintos.</p>
    <div class="workshop-intro">
      <div class="workshop-intro-mark">${icon('layers', 25)}</div>
      <div><strong>Una práctica generosa, sin cronómetro</strong><p>Empieza por la sesión A. Si algo cuesta, usa la pista, revisa la explicación y vuelve a intentarlo otro día. Tu mejor resultado se guarda por sesión.</p></div>
      <span class="pill">${workshopExerciseTotal} ejercicios</span>
    </div>
    <div class="section-heading"><h2>Elige un módulo</h2><a class="text-link" href="#/practica">Otros tipos de práctica ${icon('arrow', 14)}</a></div>
    <div class="module-grid all-modules">${modules.filter(m=>getWorkshop(m.id)).map(module => workshopCard(module)).join('')}</div>
    <div class="notice">Los talleres están abiertos aunque no hayas leído el módulo. Si una pregunta te resulta desconocida, abre la lección enlazada en la explicación y vuelve después. Equivocarse aquí es parte del método, no una nota en contra.</div>
  </div>`;
}

export function workshopView(moduleId) {
  const module = getModule(moduleId);
  const workshop = getWorkshop(moduleId);
  if (!module || !workshop) return notFoundWorkshop();
  const summary = workshopSummary(moduleId);
  const lessons = moduleLessons(moduleId);
  const letters = ['A', 'B', 'C'];
  return `<div class="page">${backLink('#/talleres', 'Todos los talleres')}
    <div class="eyebrow muted" style="margin-bottom:12px">TALLER · ${module.short.toUpperCase()}</div>
    ${pageHeading(`Taller de ${module.title}`, `${summary.exerciseTotal} ejercicios repartidos en ${summary.totalSets} sesiones. Sin reloj, con pistas y explicaciones.`)}
    <section class="workshop-overview">
      <div class="workshop-overview-icon" style="--tint:${module.tint};--tone:${module.tone}">${module.symbol}</div>
      <div><div class="eyebrow">TU PRÁCTICA DEL MÓDULO</div><h2>${summary.totalSets} sesiones para afianzar ideas</h2><p>Cada sesión mezcla las lecciones del módulo. Los resultados no son una calificación: te ayudan a decidir qué repasar.</p></div>
      <div class="workshop-stat"><strong>${summary.bestTotal}<small>/${summary.exerciseTotal}</small></strong><span>mejor suma de tus 3 sesiones</span></div>
    </section>
    <div class="two-columns" style="margin-top:24px"><section>
      <div class="section-heading" style="margin-top:0"><h2>Las tres sesiones</h2><span class="muted" style="font-size:12px">${summary.completed} de ${summary.totalSets} completadas</span></div>
      <div class="session-list">${summary.sets.map((set, index) => {
        const best = set.best;
        const complete = best === set.questions.length;
        return `<article class="card session-card ${complete ? 'complete' : ''}">
          <div class="session-letter">${letters[index]}</div>
          <div class="session-body"><div class="eyebrow">SESIÓN ${letters[index]}</div><h3>${set.title}</h3><p>${set.questions.length} ejercicios · ${module.short}</p>
            <div class="session-dots" aria-hidden="true">${Array.from({ length: set.questions.length }, (_, i) => `<span class="${best !== null && i < best ? 'on' : ''}"></span>`).join('')}</div>
            <span class="session-result">${best === null ? 'Aún sin comenzar' : `Mejor resultado: ${best} de ${set.questions.length} · ${set.attempts} ${set.attempts === 1 ? 'intento' : 'intentos'}`}</span>
          </div>
          <a class="btn ${complete ? 'secondary' : ''} small" href="#/taller/${module.id}/${set.id}" aria-label="${best === null ? 'Empezar' : complete ? 'Repetir' : 'Mejorar'} sesión ${letters[index]}: ${set.title}">${best === null ? 'Empezar' : complete ? 'Repetir' : 'Mejorar'} ${icon('arrow', 14)}</a>
        </article>`;
      }).join('')}</div>
      <div class="notice">El marcador muestra las respuestas correctas al primer intento y sin pistas. Si necesitas ayuda, el ejercicio cuenta como práctica, pero no como dominio. Puedes repetir la sesión completa cuando quieras.</div>
    </section><aside class="stack">
      <section class="card"><h3>Progreso del taller</h3><p>${summary.completed} de ${summary.totalSets} sesiones completadas</p>${progressBar(summary.percent, 'Sesiones del taller completadas')}<p style="margin:14px 0 0">Mejor suma: ${summary.bestTotal} de ${summary.exerciseTotal} respuestas sin ayuda.</p></section>
      <section class="card"><h3>Cómo aprovechar cada sesión</h3><p>① Ten papel y lápiz.<br><br>② Intenta sin pista ni calculadora.<br><br>③ Si fallas, lee el procedimiento completo.<br><br>④ Repite la sesión otro día y explica por qué funciona.</p></section>
      <section class="card"><h3>Ideas que repasa</h3><div class="filters" style="margin:12px 0 0">${lessons.map(lesson => `<a class="btn secondary small" href="#/leccion/${lesson.id}">${lesson.title} ${icon('arrow', 12)}</a>`).join('')}</div></section>
    </aside></div>
  </div>`;
}

const notFoundWorkshop = () => `<div class="page"><div class="card empty"><h1>Este taller no está aquí</h1><p>Puede que el módulo haya cambiado de nombre. Los talleres disponibles siguen abiertos.</p><a class="btn" href="#/talleres">Ver todos los talleres</a></div></div>`;
