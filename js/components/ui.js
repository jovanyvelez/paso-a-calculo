import { icon } from './icons.js';
import { moduleLessons } from '../../content/curriculum.js';
import { moduleProgress } from '../services/progress.js';
export const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const progressBar = value => `<div class="progress-track" role="progressbar" aria-label="Lecciones dominadas" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}"><div class="progress-fill" style="--progress:${value}%"></div></div>`;
export function moduleCard(module, index) {
  const progress = moduleProgress(module.id);
  return `<a class="module-card" href="#/modulo/${module.id}" style="--tint:${module.tint};--tone:${module.tone}">
    <div class="module-top"><span class="module-icon">${module.symbol}</span><span class="tag ${progress === 100 ? 'done' : ''}">${progress === 100 ? 'Completado ✓' : `Módulo ${String(index + 1).padStart(2, '0')}`}</span></div>
    <h3>${module.title}</h3><p>${module.description}</p>
    <div class="module-meta"><span>${moduleLessons(module.id).length} lecciones · A tu ritmo</span><span>${progress}%</span></div>${progressBar(progress)}
  </a>`;
}
export const pageHeading = (title, subtitle = '', badge = '') => `<div class="page-heading"><div><h1>${title}</h1>${subtitle ? `<p>${subtitle}</p>` : ''}</div>${badge ? `<span class="pill">${icon('leaf', 14)} ${badge}</span>` : ''}</div>`;
export const backLink = (href, label) => `<a class="text-link" style="margin-bottom:20px" href="${href}">${icon('back', 15)} ${label}</a>`;
