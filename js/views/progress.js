import { modules, lessons } from '../../content/curriculum.js';
import { getProfile } from '../services/storage.js';
import { stats, overallProgress, moduleProgress, lessonStatus, reviewRecommendations } from '../services/progress.js';
import { MASTERY_RULE } from '../learning/mastery.js';
import { pageHeading, progressBar } from '../components/ui.js';
import { icon } from '../components/icons.js';
export function progressView() {
  const p = getProfile(), s = stats();
  return `<div class="page">${pageHeading('Mira todo lo que vas construyendo', 'Tu progreso es personal. No hay clasificaciones ni comparaciones.')}
    <section class="card mastery-guide"><h2>Qué significa cada estado</h2><div class="state-legend">${[
      ['sin-iniciar','Sin iniciar','Aún sin lectura ni evidencias.'],['aprendizaje','En aprendizaje','Lectura o práctica acompañada.'],
      ['practica','En práctica','Ya hay respuestas; aún falta variedad o autonomía.'],['inicial','Dominio inicial','Cantidad, diversidad y precisión suficientes sin ayudas.'],
      ['consolidado','Dominio consolidado','Además recuperaste ideas en un repaso posterior.'],['repaso','Requiere repaso','Varias dificultades recientes sugieren reforzar; los logros previos no se borran.'],
    ].map(([state,label,note])=>`<div><span class="state-chip ${state}">${label}</span><p>${note}</p></div>`).join('')}</div><p>${MASTERY_RULE}</p><p>Un error aislado no elimina un logro. Se recomienda repaso si, tras lograr autonomía, hay al menos 3 dificultades entre las últimas evidencias de 5 o más preguntas distintas y la precisión baja del 70 %. Las ayudas solo distinguen la evidencia de ese intento: puedes volver a acreditar la misma pregunta sin ayuda.</p></section>
    <div class="stats-row" style="margin-bottom:24px"><div class="stat"><span class="stat-icon">${icon('book')}</span><div><strong>${s.mastered} / ${lessons.length}</strong><p>Lecciones dominadas · ${overallProgress()} %</p></div></div><div class="stat"><span class="stat-icon">${icon('pencil')}</span><div><strong>${s.answered}</strong><p>Respuestas registradas</p></div></div><div class="stat"><span class="stat-icon">${icon('calendar')}</span><div><strong>${s.days}</strong><p>Días con actividad</p></div></div></div>
    <div class="two-columns"><section class="card"><h2>Tu ruta, por módulos</h2>${modules.map(m => {
      const list = lessons.filter(l => l.module === m.id), mastered = list.filter(l => lessonStatus(l.id).consolidated).length;
      return `<details style="padding:17px 0"><summary class="module-meta" style="font-size:14px"><span>${m.short}</span><span>${mastered}/${list.length} consolidadas</span></summary>${progressBar(moduleProgress(m.id))}
      <div class="progress-lessons">${list.map(l=>`<a href="#/leccion/${l.id}"><span>${l.title}</span><span class="state-chip ${lessonStatus(l.id).state}">${lessonStatus(l.id).label}</span></a>`).join('')}</div></details>`;
    }).join('')}<p>Leídas: ${lessons.filter(l => p.read.includes(l.id)).length}. Con dominio inicial: ${s.autonomous}. Consolidadas: ${s.mastered}.</p>
    ${p.mastered.length?`<div class="notice">Se conservan ${p.mastered.length} logros de la versión anterior y todo tu historial. Como antes bastaban dos preguntas, esos logros no se presentan como consolidación con el criterio nuevo.</div>`:''}
    </section>
    <aside class="stack"><section class="card"><h3>Una meta que se adapta a ti</h3><form id="goal-form"><label for="goal">Días de estudio por semana</label><div class="goal-row"><select id="goal" name="goal">${[2, 3, 4, 5, 6, 7].map(n => `<option value="${n}" ${p.goal === n ? 'selected' : ''}>${n} días</option>`).join('')}</select><button class="btn small" type="submit">Guardar meta</button></div></form><p style="margin:14px 0 0">${s.week} días con actividad esta semana. Descansar también ayuda a aprender.</p></section>
    <section class="card"><h3>Recuperación y práctica espaciada</h3><p>Al comenzar otra sesión, intenta recordar sin mirar. Para consolidar, vuelve después de al menos 20 horas; no necesitas esperar para practicar con ayuda.</p><div class="stack">${reviewRecommendations().slice(0,5).map(l=>`<a class="text-link" href="#/recuperacion/${l.id}">${l.title} ${icon('arrow',13)}</a>`).join('')||'<p>Aún no hay repasos espaciados recomendados. Puedes abrir el repaso acumulativo cuando quieras.</p>'}</div><a class="btn secondary small" href="#/repaso">Repaso acumulativo</a></section>
    <section class="card"><h3>Tu último diagnóstico</h3>${p.diagnostic ? `<p>${p.diagnostic.score} de ${p.diagnostic.total} al primer intento y sin ayuda.</p><p>${new Date(p.diagnostic.date).toLocaleDateString('es')}</p>` : '<p>Aún no has hecho uno. Es una orientación, no una nota.</p>'}<a class="text-link" href="#/diagnostico">${p.diagnostic ? 'Volver a explorar' : 'Descubrir mi punto de partida'} ${icon('arrow', 14)}</a></section>
    <section class="card"><h3>Tu avance te pertenece</h3><p>Se guarda solo en este navegador. Exporta una copia para no perderlo al borrar los datos o cambiar de dispositivo. Los perfiles locales no están protegidos por contraseña.</p><div class="settings-actions"><button class="btn secondary small" data-action="export">${icon('download', 14)} Exportar copia</button><button class="btn outline small" data-action="import">Importar copia</button></div><input class="sr-only" type="file" id="import-file" accept=".json,application/json" aria-label="Importar archivo de progreso" /></section></aside></div>
  </div>`;
}
