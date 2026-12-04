import { modules, lessons, getModule, getLesson, moduleLessons } from '../../content/curriculum.js';
import { getWorkshop, workshopExerciseTotal } from '../../content/workshops.js';
import { getProfile } from '../services/storage.js';
import { moduleProgress, workshopSummary, lessonStatus } from '../services/progress.js';
import { pageHeading, moduleCard, progressBar, backLink, escapeHTML as e, mathExpression } from '../components/ui.js';
import { labView } from '../components/labs.js';
import { icon } from '../components/icons.js';
import { priorityOf } from '../../content/study-paths.js';
import { studyBridges, prerequisiteBridges } from '../../content/study-bridges.js';
export function catalog(filter='all') {
  const list=modules.filter(m=>filter==='pending'?moduleProgress(m.id)<100:filter==='done'?moduleProgress(m.id)===100:true);
  return `<div class="page">${pageHeading('Una base fuerte, paso a paso',`${modules.length} módulos · ${lessons.length} lecciones · ${lessons.reduce((n,l)=>n+l.questions.length,0)} preguntas de lección`)}
    <p class="page-intro">Primero comprender, después representar, luego formalizar, finalmente practicar y aplicar. El módulo 0 es recuperación opcional. No hay contenidos bloqueados.</p>
    <div class="filters" role="group" aria-label="Filtrar módulos">${[['all','Todos'],['pending','Por consolidar'],['done','Consolidados']].map(([id,label])=>`<button class="filter ${filter===id?'active':''}" data-action="filter" data-filter="${id}" aria-pressed="${filter===id}">${label}</button>`).join('')}</div>
    <div class="module-grid all-modules">${list.map(m=>moduleCard(m,modules.indexOf(m))).join('')}</div>${!list.length?'<div class="card empty">Todavía no hay módulos en esta vista. Tu aprendizaje no tiene fecha de caducidad.</div>':''}
    <div class="notice">Las lecciones separan lectura, práctica acompañada, autonomía y consolidación con repaso posterior. Los ${workshopExerciseTotal} ejercicios de talleres se conservan como práctica adicional. <a class="text-link" href="#/progreso">Consulta los criterios de evidencia</a>.</div></div>`;
}
export function moduleView(id) {
  const m=getModule(id);if(!m)return notFound();
  const p=getProfile(),list=moduleLessons(id),workshop=workshopSummary(id);
  return `<div class="page">${backLink('#/lecciones','Todas las lecciones')}<div class="eyebrow muted">${m.level}</div>${pageHeading(m.title,m.description)}
    <div class="two-columns"><section class="card"><h2>Tu recorrido en este módulo</h2>${list.map((l,i)=>`<div class="lesson-row"><span class="lesson-number">${lessonStatus(l.id).consolidated?icon('check',17):i+1}</span><div><h3>${l.title}</h3><p>${lessonStatus(l.id).label}${p.read.includes(l.id)?' · Leída':''} · ${l.questions.length} ejercicios</p></div><a class="btn secondary small" href="#/leccion/${l.id}">Explorar ${icon('arrow',14)}</a></div>`).join('')}</section>
    <aside class="stack"><section class="card"><h3>Consolidación del módulo</h3><p>${moduleProgress(id)} % con evidencia y repaso posterior</p>${progressBar(moduleProgress(id))}</section>
    <section class="card"><h3>Evaluación acumulativa</h3><p>8 preguntas: conceptos, procedimientos, un problema de transferencia y recuperación de etapas anteriores cuando las hay.</p><a class="btn small" href="#/evaluacion/${id}">Poner las ideas en relación</a></section>
    ${getWorkshop(id)?`<section class="card"><h3>Taller adicional</h3><p>${workshop.exerciseTotal} ejercicios en ${workshop.totalSets} sesiones. Complementan, no sustituyen, la comprobación conceptual de las lecciones nuevas.</p><a class="btn small" href="#/taller/${id}">Abrir taller</a></section>`:''}
    <div class="notice">Una lección puede ocupar varias sesiones. Si falta una base, sigue sus enlaces de «Qué necesitas recordar». No avances por cumplir un calendario.</div></aside></div></div>`;
}
export function lessonView(id) {
  const l=getLesson(id);if(!l)return notFound();
  const m=getModule(l.module),p=getProfile(),next=lessons[lessons.indexOf(l)+1],status=lessonStatus(id);
  const bridge=studyBridges[id], prior=prerequisiteBridges[id];
  return `<article class="page">${backLink(`#/modulo/${l.module}`,m.title)}<div class="eyebrow muted">${m.short} · COMPRENDER → REPRESENTAR → FORMALIZAR → APLICAR</div>
    ${pageHeading(l.title,l.goal)}
    <p class="muted">${priorityOf(id)}${l.editorialStatus==='phase2-reviewed'?' · Edición pedagógica revisada':''}</p>
    <span class="state-chip ${status.state}">${status.label}</span>
    <div class="two-columns"><div class="lesson-course">
      <section class="card lesson-section"><h2>¿Qué vas a aprender?</h2><ul>${(l.objectives||[l.goal,'Justificar un procedimiento, detectar un error y comprobar una respuesta.']).map(o=>`<li>${e(o)}</li>`).join('')}</ul>
      <h3>¿Qué necesitas recordar?</h3>${l.prerequisites.length?`<div class="filters">${l.prerequisites.map(prior=>`<a class="btn secondary small" href="#/leccion/${prior}">${getLesson(prior)?.title||prior}</a>`).join('')}</div><a class="text-link" href="#/recuperacion/${l.prerequisites[0]}">Antes de empezar: recupera una base sin mirar ${icon('arrow',14)}</a>`:'<p>Solo contar objetos y comparar cantidades. Si algo te resulta nuevo, puedes empezar aquí.</p>'}</section>
      ${prior?`<div class="notice"><strong>Recupera una idea antes de seguir.</strong> ${e(prior[1])} <a class="text-link" href="#/leccion/${prior[0]}">Volver a la base</a></div>`:''}
      <section class="card lesson-section"><div class="eyebrow">EMPECEMOS CON UNA IDEA</div><h2 style="margin-top:12px">${e(l.situation)}</h2><details class="prediction"><summary>Piensa una respuesta antes de continuar</summary><p>Haz un dibujo o una estimación. No se califica: contrasta tu predicción con la representación y la explicación que siguen.</p></details><h3>Comprendamos el concepto</h3>${l.segments?l.segments.map(([title,body],i)=>`<details class="concept-segment"${i===0?' open':''}><summary>${e(title)}</summary><p>${e(body)}</p></details>`).join(''):`<p>${e(l.intuition)}</p>`}</section>
      ${labView(l.lab)}
      <section class="card lesson-section"><h2>El lenguaje de las matemáticas</h2><p>${e(l.formal)}</p><details><summary>Otra explicación y las condiciones, por partes</summary>${l.concepts.map(c=>`<p>${e(c)}</p>`).join('')}</details></section>
      <section class="card lesson-section"><h2>Resolvamos juntos</h2><p>Empieza con el ejemplo completo. En los siguientes, intenta anticipar el paso antes de abrirlo.</p>${l.examples.map((example,i)=>`<div class="worked-example"><span class="tag">Ejemplo ${i+1} · ${i===0?'Modelo completo':i===1?'Reconoce el procedimiento':'Anticipa y comprueba'}</span>${example.tex?mathExpression(example.tex,example.expression):`<h3 class="math-expression">${e(example.expression)}</h3>`}<p><strong>Estrategia:</strong> ${e(example.strategy||(i===0?'Identifica las cantidades y la transformación que conserva su significado.':l.intuition))}</p>
      ${i===0?`<ol class="steps">${example.steps.map(step=>`<li>${e(step)}</li>`).join('')}</ol>`:example.steps.map((step,j)=>`<details class="worked-step"><summary>Paso ${j+1} · piensa antes de revelar</summary><p>${e(step)}</p></details>`).join('')}${example.verification?`<p><strong>Comprobación:</strong> ${e(example.verification)}</p>`:''}</div>`).join('')}</section>
      <section class="card lesson-section"><h2>Ahora inténtalo tú</h2>${bridge?`<h3>Completa el razonamiento en papel</h3><p>${e(bridge[0])}</p><details class="worked-step"><summary>Comprobar los pasos que faltan</summary><p>${e(bridge[1])}</p></details>`:''}<p>En la práctica acompañada, intenta un primer paso en papel. Si no puedes justificarlo, pide una pista y vuelve a intentar antes de abrir otra. Esta fase no acredita dominio.</p><a class="btn secondary" href="#/guiada/${id}">Abrir práctica acompañada ${icon('arrow',15)}</a></section>
      ${l.paper?`<section class="card lesson-section paper-task"><h2>Desarrollo en papel</h2><p><strong>Tarea:</strong> ${e(l.paper.prompt)}</p><p>Resuelve sin mirar los pasos. Después compáralos y evalúa cada criterio.</p><div class="paper-lines" aria-hidden="true"></div><details class="worked-step"><summary>Ver desarrollo orientador</summary><ol>${l.paper.steps.map(step=>`<li>${e(step)}</li>`).join('')}</ol></details><h3>Criterios de autocomprobación</h3><ul class="paper-checks">${l.paper.checks.map(check=>`<li>${e(check)}</li>`).join('')}</ul><p class="muted">Marcar estos criterios no sustituye la revisión: te ayuda a detectar dónde justificar o comprobar mejor.</p></section>`:''}
      <section class="card lesson-section"><h2>Aprendamos del error</h2><div class="notice warm"><strong>Procedimiento a revisar:</strong> <span class="math-error">${e(l.error[0])}</span></div><p><strong>Por qué no funciona:</strong> ${e(l.error[2])}</p><p><strong>Corrección:</strong> ${e(l.error[1])}</p><p><strong>Para evitarlo:</strong> vuelve al significado, revisa las condiciones y comprueba con un ejemplo o una operación inversa. Un resultado incorrecto por sí solo no revela cómo pensaste.</p></section>
      <section class="card lesson-section"><h2>¿Para qué sirve esto en cálculo?</h2><p>${e(l.connection)}</p><h3>Resumen y conexiones</h3><p>${e(l.intuition)}</p><details><summary>Recuerda las condiciones antes de aplicar</summary><p>${e(l.formal)}</p></details></section>
      <section class="card lesson-section"><h2>Comprueba lo aprendido</h2><p>${l.questions.length} preguntas: concepto, procedimiento, aplicación, identificación de errores y organización de pasos. Puedes pedir pistas en cualquier momento: el resultado se registrará como acompañado, y podrás volver a demostrar autonomía después.</p>
      <div class="settings-actions"><a class="btn" href="#/ejercicios/${id}">Comprobación autónoma</a><a class="btn secondary" href="#/recuperacion/${id}">Repaso posterior</a></div>
      <hr><button class="btn outline" data-action="read" data-id="${id}">${p.read.includes(id)?'Lección leída ✓':'Marcar como leída'}</button></section>
    </div><aside class="stack lesson-aside"><section class="card"><h3>Tu evidencia de aprendizaje</h3><p><strong>${status.label}</strong></p><p>${status.distinct}/8 preguntas distintas sin ayuda · ${status.conceptual}/2 conceptuales o de razonamiento · ${status.procedural}/2 de procedimiento o aplicación.</p>
    ${status.coverage.length?`<p>Además, dos evidencias por objetivo:</p><ol class="coverage-list">${status.coverage.map((item,i)=>`<li>${e(l.objectives[i])}<br><strong>${item.count}/2 evidencias sin ayuda</strong></li>`).join('')}</ol>`:''}
    ${status.previousEvidence?`<p>Conservamos ${status.previousEvidence} intentos de la edición anterior. Los nuevos objetivos necesitan evidencia del banco revisado; el historial no se ha borrado.</p>`:''}
    <a class="text-link" href="#/progreso">Qué significa consolidar</a></section>
    <section class="card"><h3>Una sesión manejable</h3><p>No leas todo de una vez. Explora una idea, resuelve un ejemplo, practica y deja una pregunta escrita para retomar mañana.</p><button class="btn outline small" data-action="print">Imprimir lección</button></section>
    ${getWorkshop(l.module)?`<a class="btn secondary" href="#/taller/${l.module}">Más práctica en el taller</a>`:''}
    ${next?`<section class="card"><h3>Próxima conexión</h3><a class="text-link" href="#/leccion/${next.id}">${next.title} ${icon('arrow',14)}</a></section>`:''}</aside></div></article>`;
}
export const notFound=()=>`<div class="card empty"><h1>Este camino no está aquí</h1><a class="btn" href="#/inicio">Volver a mi espacio</a></div>`;
