import { getLesson, getModule } from '../../content/curriculum.js';
import { getProfile, updateProfile } from '../services/storage.js';
import { recordAttempt, completePractice } from '../services/progress.js';
import { validateAnswer } from '../learning/answer-validator.js';
import { diagnosticQuestions, reviewQuestions, practiceQuestions, examQuestions, generatedQuestions } from '../learning/exercise-engine.js';
import { escapeHTML, pageHeading, progressBar, backLink } from '../components/ui.js';
import { icon } from '../components/icons.js';
let session = null;
const titles = { diagnostico: 'Tu punto de partida', repaso: 'Un repaso para ti', ejercicios: 'Practicar para comprender', integrador: 'Una mirada a todo el camino', agilidad: 'Mismas ideas, nuevos números' };
export function startQuiz(type, id) {
  const key = `${getProfile().id}:${type}:${id || ''}`;
  if (session?.key === key) return;
  const questions = type === 'diagnostico' ? diagnosticQuestions() : type === 'ejercicios' ? practiceQuestions(id) :
    type === 'integrador' ? examQuestions() : type === 'agilidad' ? generatedQuestions() : reviewQuestions(getProfile());
  session = { key, type, lessonId: id, questions, index: 0, tries: 0, hint: false, revealed: false,
    feedback: '', input: '', results: [], answered: false, done: false, recorded: false };
}
export const clearQuiz = () => { session = null; };
export function quizView() {
  if (!session || !session.questions.length) return `<div class="card empty"><h2>No encontramos estos ejercicios</h2><a class="btn" href="#/practica">Volver a práctica</a></div>`;
  if (session.done) return resultsView();
  const s = session, q = s.questions[s.index], isDiagnostic = s.type === 'diagnostico';
  return `<div class="page quiz">${backLink('#/practica', 'Zona de práctica')}${pageHeading(titles[s.type], isDiagnostic ? 'Esto no es una nota. Nos ayuda a sugerirte por dónde empezar.' : 'Papel, lápiz y un poquito de curiosidad. Tú puedes.')}
    <div class="quiz-header"><span>Pregunta ${s.index + 1} de ${s.questions.length}</span><span>Sin reloj, sin prisa</span></div>${progressBar(Math.round(100 * s.index / s.questions.length))}
    <section class="card question-card"><span class="tag">${getModule(q.moduleId).short}</span><h2 id="question-title">${q.prompt}</h2>
      <form class="answer-form" id="answer-form"><label class="sr-only" for="answer">Tu respuesta numérica</label>
        <input id="answer" name="answer" type="text" inputmode="text" placeholder="Tu respuesta, por ejemplo: 3/4" autocomplete="off" maxlength="100" value="${escapeHTML(s.input)}" ${s.answered ? 'disabled' : ''} aria-describedby="answer-help" required />
        <button class="btn" type="submit" ${s.answered ? 'disabled' : ''}>Comprobar ${icon('check', 16)}</button></form>
      <p id="answer-help" class="muted" style="font-size:11px">Acepta fracciones y decimales con coma o punto. Sin separadores de miles. Si redondeas, usa al menos 4 decimales.</p>
      <div id="quiz-feedback" aria-live="polite">${s.feedback}</div>
      ${s.hint && !s.answered ? `<div class="notice"><strong>Una pista</strong><br>${q.hint}</div>` : ''}
      <div class="quiz-tools">${!s.answered ? `<button class="btn secondary small" data-action="hint">${icon('spark', 14)} ${s.hint ? 'Pista visible' : 'Dame una pista'}</button><button class="text-link icon-btn" data-action="skip">Todavía no lo sé ${icon('arrow', 14)}</button>` : `<button class="btn" data-action="next-question">${s.index + 1 === s.questions.length ? 'Ver mi resumen' : 'Siguiente pregunta'} ${icon('arrow', 15)}</button>`}</div>
    </section>
    <p class="muted" style="font-size:11px;text-align:center;margin-top:20px">Salir de esta sesión descarta el cuestionario en curso, pero conserva tus intentos ya respondidos.</p>
  </div>`;
}
function finishAnswer(correct) {
  const s = session, q = s.questions[s.index];
  const independent = correct && s.tries === 1 && !s.hint && !s.revealed;
  s.results.push({ ...q, correct: independent, solved: correct, usedHint: s.hint, tries: s.tries });
  recordAttempt(q, independent);
  s.answered = true;
}
export function submitAnswer(raw) {
  if (!session || session.answered || session.done) return;
  const s = session, q = s.questions[s.index], result = validateAnswer(raw, q.answer);
  s.input = raw;
  if (!result.valid) {
    s.feedback = '<div class="feedback retry">Escribe un número o una fracción válida, como −2, 0,75 o 3/4. El denominador no puede ser cero.</div>';
    return;
  }
  s.tries++;
  if (result.correct) {
    finishAnswer(true);
    s.feedback = `<div class="feedback success"><strong>${s.tries === 1 && !s.hint ? '¡Eso es! Lo resolviste.' : '¡Bien! Lo importante es entender el camino.'}</strong><p>${q.explanation}</p></div>`;
  } else if (s.tries >= 2) {
    s.revealed = true;
    finishAnswer(false);
    s.feedback = `<div class="feedback retry"><strong>Veámoslo juntas, paso a paso.</strong><p>${q.explanation}</p><p>Respuesta: <strong>${formatAnswer(q.answer)}</strong>. Podrás volver a intentarlo en otra sesión.</p></div>`;
  } else {
    s.feedback = '<div class="feedback retry"><strong>Todavía no coincide, y está bien.</strong><p>Revisa signos y operaciones. Puedes usar una pista o intentarlo una vez más.</p></div>';
  }
}
export function quizAction(action) {
  if (!session || session.done) return;
  const s = session;
  if (action === 'hint' && !s.answered) s.hint = true;
  if (action === 'skip' && !s.answered) {
    const q = s.questions[s.index];
    s.revealed = true;
    finishAnswer(false);
    s.feedback = `<div class="feedback retry"><strong>Ahora tienes un punto desde donde aprender.</strong><p>${q.explanation}</p><p>Respuesta: <strong>${formatAnswer(q.answer)}</strong>.</p><a class="text-link" href="#/leccion/${q.lessonId}">Explorar esta lección ${icon('arrow', 14)}</a></div>`;
  }
  if (action === 'next-question' && s.answered) {
    if (s.index === s.questions.length - 1) {
      s.done = true;
      if (!s.recorded) {
        if (s.type === 'diagnostico') updateProfile({ diagnostic: { date: new Date().toISOString(), score: s.results.filter(r => r.correct).length,
          total: s.results.length, results: s.results.map(r => ({ moduleId: r.moduleId, lessonId: r.lessonId, correct: r.correct })) } });
        if (s.type === 'ejercicios') completePractice(s.lessonId, s.results);
        s.recorded = true;
      }
    } else {
      s.index++; s.tries = 0; s.hint = false; s.revealed = false; s.feedback = ''; s.input = ''; s.answered = false;
    }
  }
}
const formatAnswer = n => Number.isInteger(n) ? String(n) : new Intl.NumberFormat('es', { maximumFractionDigits: 6 }).format(n);
function resultsView() {
  const s = session, correct = s.results.filter(r => r.correct).length;
  const weak = [...new Set(s.results.filter(r => !r.correct).map(r => r.lessonId))];
  return `<div class="page quiz">${pageHeading('Cada intento te enseña algo', 'Quédate con lo que aprendiste, no solo con un número.')}
    <section class="card"><span class="eyebrow muted">TU RESUMEN · ${titles[s.type]}</span><div class="result-score">${correct}<small> / ${s.questions.length}</small></div>
      <p>Preguntas resueltas al primer intento, sin pistas. Las que resolviste con ayuda también son aprendizaje.</p>
      ${s.type === 'ejercicios' ? `<div class="notice">${correct === s.questions.length ? '¡Lección dominada! Tu progreso ya se actualizó.' : 'Practica otra vez cuando puedas explicar el procedimiento sin mirar. No pierdes el progreso anterior.'}</div>` : ''}
      <h3>${weak.length ? 'Tus próximos pequeños pasos' : '¡Buenas bases! Sigue conectando ideas'}</h3>
      ${weak.length ? `<p>Refuerza estas lecciones en el orden de la ruta:</p><div class="filters">${weak.map(id => `<a class="btn secondary small" href="#/leccion/${id}">${getLesson(id).title} ${icon('arrow', 13)}</a>`).join('')}</div>` : '<p>Explora el siguiente módulo o comprueba si puedes explicar estas ideas con tus propias palabras.</p>'}
      <div class="settings-actions"><a class="btn" href="#/ruta">Ver mi ruta ${icon('arrow', 15)}</a><button class="btn outline" data-action="retry-quiz">Volver a practicar</button><a class="btn secondary" href="#/inicio">Mi espacio</a></div>
    </section><div class="section-heading"><h2>Lo que vimos, paso a paso</h2></div>
    <div class="result-list">${s.results.map(r => `<details class="result-item"><summary>${r.correct ? '✓' : '↻'} ${r.prompt}</summary><p>${r.explanation}</p><a class="text-link" href="#/leccion/${r.lessonId}">Repasar la idea ${icon('arrow', 13)}</a></details>`).join('')}</div>
  </div>`;
}
export function retryQuiz() {
  if (!session) return;
  const { type, lessonId } = session;
  session = null;
  startQuiz(type, lessonId);
}
export function rememberInput(value) { if (session && !session.answered) session.input = value; }
