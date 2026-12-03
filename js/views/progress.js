import { modules, lessons } from '../../content/curriculum.js';
import { getProfile } from '../services/storage.js';
import { stats, overallProgress, moduleProgress } from '../services/progress.js';
import { pageHeading, progressBar } from '../components/ui.js';
import { icon } from '../components/icons.js';
export function progressView() {
  const p = getProfile(), s = stats();
  return `<div class="page">${pageHeading('Mira todo lo que vas construyendo', 'Tu progreso es personal. No hay clasificaciones ni comparaciones.')}
    <div class="stats-row" style="margin-bottom:24px"><div class="stat"><span class="stat-icon">${icon('book')}</span><div><strong>${s.mastered} / ${lessons.length}</strong><p>Lecciones dominadas · ${overallProgress()} %</p></div></div><div class="stat"><span class="stat-icon">${icon('pencil')}</span><div><strong>${s.answered}</strong><p>Respuestas registradas</p></div></div><div class="stat"><span class="stat-icon">${icon('calendar')}</span><div><strong>${s.days}</strong><p>Días con actividad</p></div></div></div>
    <div class="two-columns"><section class="card"><h2>Tu ruta, por módulos</h2>${modules.map(m => {
      const list = lessons.filter(l => l.module === m.id), mastered = list.filter(l => p.mastered.includes(l.id)).length;
      return `<div style="padding:17px 0"><div class="module-meta" style="font-size:13px"><a class="text-link" href="#/modulo/${m.id}">${m.short} ${icon('arrow', 13)}</a><span>${mastered}/${list.length}</span></div>${progressBar(moduleProgress(m.id))}</div>`;
    }).join('')}<p>Leídas: ${lessons.filter(l => p.read.includes(l.id)).length}. Dominadas: ${s.mastered}. Una lección se domina con sus dos respuestas correctas al primer intento y sin pistas.</p></section>
    <aside class="stack"><section class="card"><h3>Una meta que se adapta a ti</h3><form id="goal-form"><label for="goal">Días de estudio por semana</label><div class="goal-row"><select id="goal" name="goal">${[2, 3, 4, 5, 6, 7].map(n => `<option value="${n}" ${p.goal === n ? 'selected' : ''}>${n} días</option>`).join('')}</select><button class="btn small" type="submit">Guardar meta</button></div></form><p style="margin:14px 0 0">${s.week} días con actividad esta semana. Descansar también ayuda a aprender.</p></section>
    <section class="card"><h3>Tu último diagnóstico</h3>${p.diagnostic ? `<p>${p.diagnostic.score} de ${p.diagnostic.total} al primer intento y sin ayuda.</p><p>${new Date(p.diagnostic.date).toLocaleDateString('es')}</p>` : '<p>Aún no has hecho uno. Es una orientación, no una nota.</p>'}<a class="text-link" href="#/diagnostico">${p.diagnostic ? 'Volver a explorar' : 'Descubrir mi punto de partida'} ${icon('arrow', 14)}</a></section>
    <section class="card"><h3>Tu avance te pertenece</h3><p>Se guarda solo en este navegador. Exporta una copia para no perderlo al borrar los datos o cambiar de dispositivo. Los perfiles locales no están protegidos por contraseña.</p><div class="settings-actions"><button class="btn secondary small" data-action="export">${icon('download', 14)} Exportar copia</button><button class="btn outline small" data-action="import">Importar copia</button></div><input class="sr-only" type="file" id="import-file" accept=".json,application/json" aria-label="Importar archivo de progreso" /></section></aside></div>
  </div>`;
}
