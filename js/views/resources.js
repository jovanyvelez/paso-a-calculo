import { resources, formulas } from '../../content/resources.js';
import { pageHeading } from '../components/ui.js';
import { icon } from '../components/icons.js';
export function resourcesView() {
  return `<div class="page">${pageHeading('Tu caja de herramientas', 'Otra forma de mirar una idea puede hacer toda la diferencia.')}
    <div class="notice">El contenido principal está aquí, en tus lecciones. Estos recursos externos son opcionales y necesitan conexión. No necesitas comprar cursos ni crear cuentas para seguir esta ruta.</div>
    <div class="resource-list">${resources.map(r => `<section class="card"><span class="module-icon">${r.symbol}</span><div class="eyebrow muted" style="margin-top:15px">${r.type}</div><h3>${r.name}</h3><p>${r.description}</p><a class="text-link" href="${r.url}" target="_blank" rel="noopener noreferrer">Explorar recurso ${icon('arrow', 14)}<span class="sr-only"> (abre en otra pestaña)</span></a></section>`).join('')}</div>
    <div class="section-heading"><h2>Un recordatorio a mano</h2><button class="btn outline small" data-action="print">${icon('download', 14)} Imprimir</button></div>
    <p class="page-intro">Una hoja de fórmulas ayuda a recordar, pero comprender cuándo y por qué se usan es lo importante.</p>
    <div class="formula-grid">${formulas.map(([name, expression, note]) => `<section class="card"><h3>${name}</h3><div class="math-expression" style="font-size:20px">${expression}</div><p>${note}</p></section>`).join('')}</div>
    <section class="card" style="margin-top:24px"><h2>Estudiar con amigas, de verdad</h2><p>Elijan la misma lección. Primero resuelvan por separado; después comparen los pasos, no solo el resultado. Túrnense para explicar un error frecuente y cierren con una pregunta nueva. No hace falta terminar a la misma velocidad.</p><p>Este sitio es una preparación general, no una garantía de resultados ni un reemplazo de tu docente. Al empezar clases, contrasta la ruta con el temario de tu universidad y pide ayuda en lo que aún cueste.</p></section>
  </div>`;
}
