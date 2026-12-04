import { modules, lessons } from '../../content/curriculum.js';
import { getProfile } from '../services/storage.js';
import { pageHeading, workshopCard } from '../components/ui.js';
import { icon } from '../components/icons.js';
import { getWorkshop } from '../../content/workshops.js';
export function practiceHub() {
  return `<div class="page">${pageHeading('Aquí se vale equivocarse', 'Practica para comprender. Las pistas están para acompañarte, no para juzgarte.')}
  <div class="resource-list">
    <section class="card"><span class="module-icon">◎</span><h3>Descubre tu punto de partida</h3><p>16 preguntas: recuperación aritmética y bases hasta funciones. Sin temporizador. Puedes decir “todavía no lo sé”. Te sugeriremos qué reforzar; no es una evaluación formal.</p><a class="btn" href="#/diagnostico">${getProfile().diagnostic ? 'Repetir diagnóstico' : 'Hacer diagnóstico'} ${icon('arrow', 15)}</a></section>
    <section class="card"><span class="module-icon" style="--tint:#f7e9df;--tone:#bd8b68">↻</span><h3>Un repaso hecho para ti</h3><p>8 preguntas del banco completo, priorizando las lecciones donde necesitaste ayuda y después las que has leído. Repetir con comprensión también es avanzar.</p><a class="btn" href="#/repaso">Comenzar repaso ${icon('arrow', 15)}</a></section>
    <section class="card"><span class="module-icon" style="--tint:#eee7f6;--tone:#9a81b5">±</span><h3>Números nuevos, mismas ideas</h3><p>8 ejercicios generados de operaciones y ecuaciones lineales. Cambian los números cada vez para practicar el procedimiento, no memorizar respuestas.</p><a class="btn" href="#/agilidad">Practicar con otros números ${icon('arrow', 15)}</a></section>
    <section class="card"><span class="module-icon" style="--tint:#e4edf3;--tone:#7294a9">↗</span><h3>Una mirada a todo el camino</h3><p>16 preguntas de conceptos y transferencia, dos por módulo del 1 al 8. Úsalo al final del curso completo; si hiciste solo la ruta de vacaciones, elige las evaluaciones de los módulos que estudiaste.</p><a class="btn" href="#/integrador">Hacer repaso integrador ${icon('arrow', 15)}</a></section>
  </div>
  <div class="section-heading"><h2>Talleres por módulo</h2><a class="text-link" href="#/talleres">Ver todos los talleres ${icon('arrow', 14)}</a></div>
  <p class="page-intro" style="margin-bottom:16px">Cada taller tiene 24 ejercicios en 3 sesiones de 8. Son la práctica más amplia del sitio y puedes repetirlos sin límite.</p>
  <div class="module-grid">${modules.filter(m=>getWorkshop(m.id)).map(m => workshopCard(m)).join('')}</div>
  <div class="daily-card"><div><h3>Ver, manipular y explicar</h3><p>Laboratorios de rectas, fracciones, áreas, funciones, ángulos y cambio.</p></div><a class="btn secondary" href="#/laboratorios">Explorar laboratorios</a></div>
  <div class="section-heading"><h2>O elige una lección concreta</h2></div><div class="card">${modules.map(m => `<details style="padding:14px 0;border-bottom:1px solid var(--line)"><summary style="cursor:pointer;font-weight:600">${m.short}</summary><div class="filters">${lessons.filter(l => l.module === m.id).map(l => `<a class="btn secondary small" href="#/ejercicios/${l.id}">${l.title}</a>`).join('')}</div></details>`).join('')}</div>
  <div class="notice">Las respuestas aceptan decimales con coma o punto y fracciones como 3/4. No uses separadores de miles. Para decimales periódicos, escribe al menos cuatro cifras decimales. No se admiten expresiones simbólicas como √2.</div></div>`;
}
