import { modules, lessons, getModule } from '../../content/curriculum.js';
import { getProfile } from '../services/storage.js';
import { stats, overallProgress, nextLesson, weekDays, reviewRecommendations } from '../services/progress.js';
import { icon, heroArt } from '../components/icons.js';
import { escapeHTML, moduleCard, pageHeading } from '../components/ui.js';

export function dashboard() {
  const p = getProfile(), s = stats(), progress = overallProgress(), next = nextLesson();
  const name = p.name === 'Estudiante' ? '¡Hola, qué bueno verte!' : `¡Hola, ${escapeHTML(p.name)}!`;
  const hasStarted = p.read.length || p.attempts.length;
  const startIndex = Math.max(0, modules.findIndex(m => m.id === next.module));
  const visible = modules.slice(Math.min(startIndex, modules.length-4), Math.min(startIndex, modules.length-4) + 4);
  return `<div class="page">${pageHeading(name, 'Este es tu espacio. Respira, confía y da el siguiente paso.', 'A tu ritmo, sin comparaciones')}
  <section class="dedication" aria-label="Dedicatoria">
    <div class="dedication-flower" aria-hidden="true">✦</div>
    <p class="dedication-kicker">CON TODO MI AMOR</p>
    <p class="dedication-text">Para <strong>Mariana</strong>, mi querida hija.</p>
    <p class="dedication-note">Que cada paso que des aquí te recuerde que puedes aprender, equivocarte y volver a intentarlo. Este espacio lo hice pensando en ti.</p>
    <span class="dedication-sign">Con amor, tu papá</span>
  </section>
  <div class="dashboard-grid"><div>
    <section class="hero"><div class="hero-content"><div class="eyebrow">${icon('spark', 13)} TU CAMINO HACIA CÁLCULO</div>
      <h2>Las matemáticas<br>también son <em class="serif">para ti.</em></h2>
      <p>No necesitas saberlo todo hoy. Construyamos juntas unas bases fuertes, un paso a la vez.</p>
      <a class="btn light" href="${hasStarted || p.diagnostic ? `#/leccion/${next.id}` : '#/diagnostico'}">${hasStarted ? 'Continuar mi camino' : p.diagnostic ? 'Empezar mi camino' : 'Descubrir mi punto de partida'} ${icon('arrow', 16)}</a>
    </div>${heroArt}</section>
    <div class="stats-row">
      <div class="stat"><span class="stat-icon">${icon('book', 18)}</span><div><strong>${s.mastered} <small>/ ${lessons.length}</small></strong><p>Lecciones dominadas</p></div></div>
      <div class="stat"><span class="stat-icon">${icon('pencil', 18)}</span><div><strong>${s.answered}</strong><p>Ejercicios intentados</p></div></div>
      <div class="stat"><span class="stat-icon">${icon('calendar', 18)}</span><div><strong>${s.days} <small>${s.days === 1 ? 'día' : 'días'}</small></strong><p>Aprendiendo a tu ritmo</p></div></div>
    </div>
    <section><div class="section-heading"><h2>Tu próximo gran pequeño paso</h2><a class="text-link" href="#/lecciones">Ver toda la ruta ${icon('arrow', 14)}</a></div>
      <div class="module-grid">${visible.map(m => moduleCard(m, modules.indexOf(m))).join('')}</div>
    </section>
    <section class="daily-card"><div><div class="eyebrow">UN POQUITO CADA DÍA</div><h3>${hasStarted ? `Continúa con ${getModule(next.module).short.toLowerCase()}` : '¿Y si hoy empiezas por conocerte mejor?'}</h3><p>${hasStarted ? `${next.title} · Una idea por sesión` : 'Un diagnóstico de 16 preguntas, incluidas bases aritméticas.'}</p></div>
      <div class="settings-actions"><a class="btn outline small" href="${hasStarted ? `#/leccion/${next.id}` : '#/diagnostico'}">${hasStarted ? 'Vamos allá' : 'Hacer diagnóstico'} ${icon('arrow', 14)}</a><a class="btn secondary small" href="#/talleres">Talleres ${icon('layers', 14)}</a></div></section>
  </div><aside class="right-rail" aria-label="Tu avance">
    <section class="card progress-card"><h3>Así va tu camino <span style="float:right;color:#89987b">${icon('leaf', 17)}</span></h3>
      <div class="progress-ring" style="--progress:${progress}%"><div class="progress-ring-inner"><strong>${progress}%</strong><span>de tu ruta completada</span></div></div>
      <strong>${progress ? 'Mira todo lo que has construido' : 'Todo empieza con un primer paso'}</strong><p>${s.mastered} de ${lessons.length} lecciones dominadas.<br>Lo importante es comprender, no correr.</p>
      <a class="divider-link" href="#/progreso">Ver mi progreso ${icon('arrow', 13)}</a>
    </section>
    <section class="card week-card"><h3>Tu semana, a tu ritmo</h3><p>Meta flexible: estudiar ${p.goal} días</p>
      <div class="weekdays">${weekDays().map(d => `<div class="day"><span>${d.label}</span><span class="day-circle ${d.studied ? 'studied' : ''} ${d.today ? 'today' : ''}" aria-label="${d.date.toLocaleDateString('es')}${d.studied ? ': estudiaste' : ''}${d.today ? ': hoy' : ''}">${d.studied ? icon('check', 13) : d.date.getDate()}</span></div>`).join('')}</div>
      <div class="week-foot">${icon('spark', 13)} ${s.week ? `${s.week} ${s.week === 1 ? 'día de práctica esta semana' : 'días de práctica esta semana'}` : 'Hoy puede ser un buen comienzo'}</div>
    </section>
    <section class="card"><h3>Recuerda antes de avanzar</h3><p>Recuperar sin mirar fortalece las conexiones anteriores.</p>${reviewRecommendations().slice(0,2).map(l=>`<p><a class="text-link" href="#/recuperacion/${l.id}">${l.title}</a></p>`).join('')}<a class="btn secondary small" href="#/repaso">Repaso intercalado</a></section>
    <section class="quote-card"><div class="quote-mark">“</div><blockquote>No se trata de ser buena en matemáticas.<br>Se trata de darte la oportunidad de aprender.</blockquote><p>UN RECORDATORIO PARA TI ♡</p></section>
  </aside></div></div>`;
}
