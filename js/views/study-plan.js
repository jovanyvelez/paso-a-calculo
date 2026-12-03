import { modules, moduleLessons } from '../../content/curriculum.js';
import { getProfile } from '../services/storage.js';
import { nextLesson } from '../services/progress.js';
import { pageHeading } from '../components/ui.js';
import { icon } from '../components/icons.js';
export function studyPlan() {
  const p = getProfile(), next = nextLesson();
  return `<div class="page">${pageHeading('Tu ruta, no una carrera', 'Un plan flexible de cuatro semanas para construir confianza.')}
    <div class="notice">Propuesta: 45–60 minutos por sesión, con pausas. Cada semana tiene 6 lecciones que puedes repartir según tu disponibilidad. Si algo necesita más tiempo, alarga la ruta: comprender importa más que cumplir una fecha.</div>
    <div class="daily-card" style="margin:0 0 24px"><div><div class="eyebrow">TU SIGUIENTE PASO RECOMENDADO</div><h3>${next.title}</h3><p>${p.diagnostic ? 'Tomamos en cuenta los temas por reforzar de tu último diagnóstico.' : 'Empieza por las bases o haz el diagnóstico para orientarte.'}</p></div><a class="btn" href="#/leccion/${next.id}">Empezar ${icon('arrow', 15)}</a></div>
    <div class="schedule">${Array.from({ length: 4 }, (_, i) => {
      const pair = modules.slice(i * 2, i * 2 + 2);
      return `<section class="card"><div class="week-title"><span class="module-icon" style="--tint:${pair[0].tint}">${String(i + 1).padStart(2, '0')}</span><div><h2>Semana ${i + 1} · ${['Reconcíliate con los números', 'Descubre el lenguaje del álgebra', 'Relaciona y representa', 'Prepárate para el cambio'][i]}</h2><p>${pair.map(m => m.short).join(' + ')}</p></div></div><div class="schedule-days">${pair.flatMap(m => moduleLessons(m.id)).map((l, j) => `<a class="schedule-day" href="#/leccion/${l.id}"><span class="eyebrow muted">SESIÓN ${j + 1} ${p.mastered.includes(l.id) ? '✓' : ''}</span><h3>${l.title}</h3><p>Explicación + ejemplo + práctica</p><span class="text-link">Abrir lección ${icon('arrow', 13)}</span></a>`).join('')}</div></section>`;
    }).join('')}</div>
    <section class="card" style="margin-top:22px"><h2>Una sesión que sí se puede sostener</h2><p>5 min: recuerda sin mirar lo de ayer. · 15 min: lee y reproduce un ejemplo. · 20 min: resuelve y revisa ejercicios. · 5 min: escribe qué entendiste y qué preguntarías.</p><p>Entre sesiones, elige un día de repaso y otro de descanso. No hace falta recuperar todo en una sola tarde. Si una explicación sigue sin encajar, busca otra en la caja de herramientas o pide ayuda a un docente.</p></section>
  </div>`;
}
