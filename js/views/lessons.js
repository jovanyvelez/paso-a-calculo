import { modules, lessons, getModule, getLesson, moduleLessons } from '../../content/curriculum.js';
import { getProfile } from '../services/storage.js';
import { moduleProgress } from '../services/progress.js';
import { pageHeading, moduleCard, progressBar, backLink } from '../components/ui.js';
import { icon } from '../components/icons.js';

export function catalog(filter = 'all') {
  const list = filter === 'pending' ? modules.filter(m => moduleProgress(m.id) < 100) :
    filter === 'done' ? modules.filter(m => moduleProgress(m.id) === 100) : modules;
  return `<div class="page">${pageHeading('Una base fuerte, paso a paso', '8 módulos · 24 lecciones · Todo abierto, sin bloqueos')}
    <p class="page-intro">Puedes seguir el orden recomendado o volver a cualquier tema. Cada lección tiene una explicación, un ejemplo resuelto y práctica con pistas.</p>
    <div class="filters" role="group" aria-label="Filtrar módulos">${[['all', 'Todos los módulos'], ['pending', 'Por explorar'], ['done', 'Completados']].map(([id, name]) => `<button class="filter ${filter === id ? 'active' : ''}" data-action="filter" data-filter="${id}" aria-pressed="${filter === id}">${name}</button>`).join('')}</div>
    <div class="module-grid all-modules">${list.map(m => moduleCard(m, modules.indexOf(m))).join('')}</div>
    ${!list.length ? '<div class="card empty">Todavía no hay módulos en esta vista. Sigue a tu ritmo: aquí no hay prisa.</div>' : ''}
    <div class="notice">Leer es el primer paso. Una lección se marca como dominada cuando resuelves sus dos ejercicios al primer intento y sin pistas. Puedes repetirlos cuantas veces quieras; intenta explicar también el procedimiento en papel.</div>
  </div>`;
}
export function moduleView(id) {
  const m = getModule(id);
  if (!m) return notFound();
  const p = getProfile(), list = moduleLessons(id);
  return `<div class="page">${backLink('#/lecciones', 'Todas las lecciones')}
    <div class="eyebrow muted" style="margin-bottom:12px">${m.level}</div>
    ${pageHeading(m.title, m.description)}
    <div class="two-columns"><section class="card"><h2>Tu recorrido en este módulo</h2>
      ${list.map((l, i) => `<div class="lesson-row"><span class="lesson-number">${p.mastered.includes(l.id) ? icon('check', 17) : String(i + 1).padStart(2, '0')}</span><div><h3>${l.title}</h3><p>${l.minutes} min de lectura · ${p.mastered.includes(l.id) ? 'Dominada' : p.read.includes(l.id) ? 'Leída · te falta practicar' : 'Por descubrir'}</p></div><a class="btn secondary small" href="#/leccion/${l.id}">${p.read.includes(l.id) ? 'Repasar' : 'Explorar'} ${icon('arrow', 14)}</a></div>`).join('')}
    </section><aside class="stack"><div class="card"><h3>Tu avance</h3><p>${moduleProgress(id)} % de las lecciones dominadas</p>${progressBar(moduleProgress(id))}</div><div class="notice" style="margin:0">Ten a mano papel y lápiz. Intenta cada ejemplo antes de leer los pasos. Si te atascas, vuelve a la idea anterior: eso también es aprender.</div></aside></div></div>`;
}
export function lessonView(id) {
  const l = getLesson(id);
  if (!l) return notFound();
  const m = getModule(l.module), p = getProfile(), index = lessons.indexOf(l), next = lessons[index + 1];
  return `<article class="page">${backLink(`#/modulo/${l.module}`, m.title)}
    <div class="eyebrow muted" style="margin-bottom:12px">${m.short} · ${l.minutes} MIN DE LECTURA ORIENTATIVA</div>
    ${pageHeading(l.title, l.goal)}
    <div class="two-columns"><div class="card reading">
      <section class="lesson-section"><h2>Primero, la idea</h2>${l.concepts.map(c => `<p>${c}</p>`).join('')}</section>
      <section class="example"><h3>${icon('pencil', 17)} Veámoslo paso a paso</h3><div class="math-expression">${l.example.expression}</div><ol class="steps">${l.example.steps.map(s => `<li>${s}</li>`).join('')}</ol></section>
      <section class="notice warm"><strong>Un tropiezo común</strong><p style="margin:6px 0 0">${l.mistake}</p></section>
      <section class="lesson-section"><h2>Hazlo tuyo</h2><p>Antes de practicar, tapa el ejemplo e intenta repetirlo. Después explica en voz alta por qué funciona cada paso. Si estudias con amigas, cada una puede resolverlo por su cuenta y comparar los procedimientos.</p></section>
      <div class="lesson-nav"><button class="btn secondary" data-action="read" data-id="${l.id}">${icon('check', 16)} ${p.read.includes(l.id) ? 'Lección leída' : 'Marcar como leída'}</button><a class="btn" href="#/ejercicios/${l.id}">Practicar esta lección ${icon('arrow', 16)}</a></div>
    </div><aside class="stack"><section class="card"><h3>Tu pequeño plan</h3><p>① Lee sin prisa.<br><br>② Resuelve el ejemplo en papel.<br><br>③ Prueba los 2 ejercicios.<br><br>④ Vuelve mañana y explícalo sin mirar.</p><button class="text-link icon-btn" data-action="print">${icon('download', 14)} Imprimir esta lección</button></section>
    ${next ? `<section class="card"><div class="eyebrow muted">DESPUÉS DE PRACTICAR</div><h3 style="margin-top:12px">${next.title}</h3><a class="text-link" href="#/leccion/${next.id}">Siguiente lección ${icon('arrow', 14)}</a></section>` : '<div class="notice">¡Llegaste al final de la ruta! Vuelve a practicar y consulta el temario de tu universidad para preparar lo que sigue.</div>'}
    </aside></div></article>`;
}
export const notFound = () => `<div class="card empty"><h1>Este camino no está aquí</h1><p>La página que buscas no existe. Tu ruta sigue disponible.</p><a class="btn" href="#/inicio">Volver a mi espacio</a></div>`;
