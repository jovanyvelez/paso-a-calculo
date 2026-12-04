import { icon } from './icons.js';
import { moduleLessons } from '../../content/curriculum.js';
import { moduleProgress, workshopSummary } from '../services/progress.js';
export const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Teacher-authored TeX only. User content never passes through this renderer.
export function mathHTML(tex) {
  const source=String(tex);
  if(globalThis.katex?.renderToString){
    try {
      return globalThis.katex.renderToString(source,{throwOnError:false,displayMode:false,output:'htmlAndMathml',strict:'warn'});
    } catch { /* Fall through to readable source. */ }
  }
  return `<code class="math-fallback">${escapeHTML(source)}</code>`;
}
export const mathExpression = (tex,label='Expresión matemática') =>
  `<div class="math-rendered" role="math" aria-label="${escapeHTML(label)}">${mathHTML(tex)}</div>`;
export const progressBar = (value, label = 'Lecciones dominadas') => `<div class="progress-track" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}"><div class="progress-fill" style="--progress:${value}%"></div></div>`;
export function moduleCard(module, index) {
  const progress = moduleProgress(module.id);
  return `<a class="module-card" href="#/modulo/${module.id}" style="--tint:${module.tint};--tone:${module.tone}">
    <div class="module-top"><span class="module-icon">${module.symbol}</span><span class="tag ${progress === 100 ? 'done' : ''}">${progress === 100 ? 'Consolidado ✓' : module.optional?'Recuperación opcional':`Módulo ${String(index).padStart(2, '0')}`}</span></div>
    <h3>${module.title}</h3><p>${module.description}</p>
    <div class="module-meta"><span>${moduleLessons(module.id).length} lecciones · A tu ritmo</span><span>${progress}%</span></div>${progressBar(progress)}
  </a>`;
}
export function workshopCard(module) {
  const summary = workshopSummary(module.id);
  return `<a class="module-card workshop-card" href="#/taller/${module.id}" style="--tint:${module.tint};--tone:${module.tone}">
    <div class="module-top"><span class="module-icon">${module.symbol}</span><span class="tag">${summary.exerciseTotal} ejercicios</span></div>
    <h3>Taller: ${module.title}</h3><p>${summary.totalSets} sesiones de 8 ejercicios para practicar el módulo completo.</p>
    <div class="module-meta"><span>${summary.completed}/${summary.totalSets} sesiones completadas</span><span>Mejor: ${summary.bestTotal}/${summary.exerciseTotal}</span></div>${progressBar(summary.percent, 'Sesiones del taller completadas')}
  </a>`;
}
export const pageHeading = (title, subtitle = '', badge = '') => `<div class="page-heading"><div><h1>${title}</h1>${subtitle ? `<p>${subtitle}</p>` : ''}</div>${badge ? `<span class="pill">${icon('leaf', 14)} ${badge}</span>` : ''}</div>`;
export const backLink = (href, label) => `<a class="text-link" style="margin-bottom:20px" href="${href}">${icon('back', 15)} ${label}</a>`;
