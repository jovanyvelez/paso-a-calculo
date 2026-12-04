import { currentRoute, quizRoutes, isWorkshopQuiz } from './router.js';
import { shell, footer } from './components/shell.js';
import { icon } from './components/icons.js';
import { escapeHTML } from './components/ui.js';
import { dashboard } from './views/dashboard.js';
import { catalog, moduleView, lessonView, notFound } from './views/lessons.js';
import { studyPlan } from './views/study-plan.js';
import { practiceHub } from './views/practice.js';
import { workshopsView, workshopView } from './views/workshop.js';
import { progressView } from './views/progress.js';
import { resourcesView } from './views/resources.js';
import { labView, labIds, mountLabs } from './components/labs.js';
import { lessons } from '../content/curriculum.js';
import { startQuiz, quizView, clearQuiz, submitAnswer, quizAction, retryQuiz, rememberInput } from './views/quiz.js';
import { getProfile, getProfiles, createProfile, switchProfile, updateProfile, exportData, importData, isPersistent } from './services/storage.js';
import { markRead } from './services/progress.js';
import { applyTheme, setTheme, getThemePreference, refreshSystemTheme } from './services/theme.js';
const app = document.getElementById('app');
const dialog = document.getElementById('profile-dialog');
let lastRoute = '';
let filter = 'all';
function announce(message) { document.getElementById('announcer').textContent = message; }
function render({ focus = false, scroll = false } = {}) {
  const route = currentRoute(), key = `${route.name}/${route.id || ''}/${route.sub || ''}`;
  if (key !== lastRoute) {
    clearQuiz();
    lastRoute = key;
  }
  app.innerHTML = shell(route.name);
  let view;
  if (quizRoutes.has(route.name) || isWorkshopQuiz(route)) {
    startQuiz(route.name, route.id, route.sub);
    view = quizView();
  } else {
    const views = { inicio: dashboard, ruta: studyPlan, lecciones: () => catalog(filter),
      modulo: () => moduleView(route.id), leccion: () => lessonView(route.id),
      talleres: workshopsView, taller: () => workshopView(route.id),
      laboratorios: () => `<div class="page"><h1>Laboratorios para comprender</h1><p class="page-intro">Predice, manipula, contrasta y explica. Cada exploración también aparece dentro de las lecciones relacionadas.</p>${labIds.map(id=>`<details class="card lab-gallery"><summary>${lessons.find(l=>l.lab===id)?.title||id}</summary>${labView(id)}</details>`).join('')}</div>`,
      practica: practiceHub, progreso: progressView, recursos: resourcesView };
    view = (views[route.name] || notFound)();
  }
  const main = document.getElementById('main');
  main.innerHTML = view + footer;
  mountLabs(main);
  document.title = `${main.querySelector('h1')?.textContent || 'Tu aprendizaje'} · Paso a Cálculo`;
  if (focus) main.focus({ preventScroll: true });
  if (scroll) window.scrollTo({ top: 0, behavior: 'instant' });
}
function profiles() {
  const current = getProfile();
  dialog.innerHTML = `<div class="dialog-heading"><div><h2 id="profile-title">Cada una, su propio camino</h2><p class="muted" style="font-size:13px">Usa un apodo. No necesitamos tus datos personales.</p></div><button class="icon-btn" data-action="close-dialog" aria-label="Cerrar">${icon('close')}</button></div>
    <div class="profile-list">${getProfiles().map(p => `<button class="profile-choice ${p.id === current.id ? 'selected' : ''}" data-action="switch-profile" data-id="${escapeHTML(p.id)}"><span class="avatar">${escapeHTML(p.name.charAt(0).toUpperCase())}</span>${escapeHTML(p.name)}${p.id === current.id ? '<small>Tu perfil actual ✓</small>' : ''}</button>`).join('')}</div>
    <form id="profile-form"><label for="nickname">Crear otro perfil local</label><div class="answer-form"><input id="nickname" name="nickname" placeholder="Tu apodo" maxlength="32" required /><button class="btn" type="submit">Crear perfil</button></div></form>
    <form id="rename-form"><label for="rename">Cambiar el nombre de tu perfil</label><div class="answer-form"><input id="rename" name="rename" value="${escapeHTML(current.name)}" maxlength="32" required /><button class="btn secondary" type="submit">Guardar</button></div></form>
    <small class="muted">Los perfiles son visibles para quien use este navegador; no tienen contraseña. No se comparten ni sincronizan por internet.</small>`;
  if (!dialog.open) dialog.showModal();
}
document.addEventListener('click', event => {
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'menu') {
    document.getElementById('sidebar').classList.add('open');
    el.setAttribute('aria-expanded', 'true');
    document.querySelector('.mobile-close').focus();
  }
  if (action === 'close-menu') {
    document.getElementById('sidebar').classList.remove('open');
    const menu = document.querySelector('.mobile-menu');
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
  if (action === 'theme-menu') {
    const menu=el.nextElementSibling;
    const open=menu.hasAttribute('hidden');
    menu.toggleAttribute('hidden',!open);
    el.setAttribute('aria-expanded',String(open));
    if(open)menu.querySelector('[aria-pressed="true"]')?.focus();
  }
  if (action === 'set-theme' && setTheme(el.dataset.themeChoice)) {
    const control=document.querySelector('.theme-control');
    control.querySelector('.theme-menu').hidden=true;
    control.querySelector('.theme-toggle').setAttribute('aria-expanded','false');
    applyTheme();
    control.querySelector('.theme-toggle').innerHTML=icon(getThemePreference()==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'moon':'sun'):getThemePreference()==='dark'?'moon':'sun',18);
    control.querySelector('.theme-toggle').focus();
    announce(`Tema ${el.textContent.trim().toLowerCase()} activado.`);
  }
  if (action === 'profiles') profiles();
  if (action === 'close-dialog') dialog.close();
  if (action === 'switch-profile') {
    switchProfile(el.dataset.id); clearQuiz(); dialog.close(); render({ focus: true });
    announce('Perfil cambiado. Este es tu propio progreso.');
  }
  if (action === 'filter') { filter = el.dataset.filter; render(); document.querySelector(`[data-filter="${filter}"]`)?.focus(); }
  if(action==='study-route'&&['esencial','completa'].includes(el.dataset.route)) {
    updateProfile({studyRoute:el.dataset.route});render();
    document.querySelector(`[data-route="${el.dataset.route}"]`)?.focus();
    announce('Ruta guardada. Los demás contenidos siguen disponibles.');
  }
  if (action === 'read') { markRead(el.dataset.id); render(); document.querySelector('[data-action="read"]')?.focus(); announce('Lección marcada como leída. Ahora puedes practicar.'); }
  if (action === 'print') window.print();
  if (action === 'export') { exportData(); announce('Copia de progreso descargada.'); }
  if (action === 'import') document.getElementById('import-file').click();
  if (['hint', 'skip', 'show-solution', 'next-question'].includes(action)) {
    rememberInput(new FormData(document.getElementById('answer-form')).get('answer') || '');
    quizAction(action); render();
    if (action === 'next-question') {
      (document.querySelector('#answer-form input') || document.querySelector('main')).focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      (document.querySelector('[data-action="next-question"]') || document.querySelector('#answer-form input'))?.focus({ preventScroll: true });
    }
    announce(action === 'hint' ? 'Pista disponible debajo del campo de respuesta.' : 'Contenido del ejercicio actualizado.');
  }
  if (action === 'retry-quiz') { retryQuiz(); render({ focus: true, scroll: true }); }
});
document.addEventListener('submit', event => {
  const form = event.target;
  if (!['answer-form', 'profile-form', 'rename-form', 'goal-form'].includes(form.id)) return;
  event.preventDefault();
  const values = new FormData(form);
  if (form.id === 'answer-form') {
    submitAnswer(values.get('answer')); render();
    const feedback = document.getElementById('quiz-feedback');
    announce(feedback?.textContent || '');
    (document.querySelector('[data-action="next-question"]') || document.querySelector('#answer-form input'))?.focus({ preventScroll: true });
  }
  if (form.id === 'profile-form') {
    if (createProfile(values.get('nickname'))) { clearQuiz(); dialog.close(); render({ focus: true }); announce('Tu nuevo perfil está listo.'); }
  }
  if (form.id === 'rename-form') {
    const name = values.get('rename').trim();
    if (name) { updateProfile({ name: name.slice(0, 32) }); dialog.close(); render({ focus: true }); announce('Nombre actualizado.'); }
  }
  if (form.id === 'goal-form') {
    const goal = Number(values.get('goal'));
    if ([2, 3, 4, 5, 6, 7].includes(goal)) {
      updateProfile({ goal }); render(); document.getElementById('goal').focus(); announce('Meta semanal guardada.');
    }
  }
});
document.addEventListener('change', async event => {
  if(event.target.closest('#answer-form')) {
    rememberInput(new FormData(document.getElementById('answer-form')).get('answer')||'');
  }
  if (event.target.id !== 'import-file') return;
  const file = event.target.files?.[0];
  if (!file) return;
  if (file.size > 2_000_000) { announce('El archivo supera el límite de 2 MB.'); return; }
  try {
    const count = importData(await file.text());
    clearQuiz(); render({ focus: true });
    announce(`${count} perfiles importados. Los anteriores se conservaron.`);
  } catch (error) {
    announce(`No se pudo importar: ${error.message}`);
    const notice = document.createElement('div');
    notice.className = 'notice warm';
    notice.setAttribute('role', 'alert');
    notice.textContent = 'No se pudo importar. Selecciona una copia JSON válida de Paso a Cálculo. Tus datos actuales no se modificaron.';
    document.getElementById('main').prepend(notice);
  }
});
matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{
  if(getThemePreference()==='system')refreshSystemTheme();
});
window.addEventListener('pagehide',()=>{
  const form=document.getElementById('answer-form');
  if(form)rememberInput(new FormData(form).get('answer')||'');
});
let printDetails=[];
window.addEventListener('beforeprint',()=>{
  printDetails=[...document.querySelectorAll('main details:not([open])')];
  printDetails.forEach(detail=>{detail.open=true;});
});
window.addEventListener('afterprint',()=>{
  printDetails.forEach(detail=>{detail.open=false;});
  printDetails=[];
});
document.addEventListener('click', event => {
  if (!event.target.closest('.theme-control')) {
    const menu=document.querySelector('.theme-menu');
    if(menu&&!menu.hidden){menu.hidden=true;document.querySelector('.theme-toggle')?.setAttribute('aria-expanded','false');}
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    document.getElementById('sidebar')?.classList.remove('open');
    document.querySelector('.mobile-menu')?.setAttribute('aria-expanded', 'false');
    const menu=document.querySelector('.theme-menu');
    if(menu&&!menu.hidden){menu.hidden=true;document.querySelector('.theme-toggle')?.setAttribute('aria-expanded','false');}
  }
});
window.addEventListener('hashchange', () => {
  document.getElementById('sidebar')?.classList.remove('open');
  document.querySelector('.mobile-menu')?.setAttribute('aria-expanded', 'false');
  render({ focus: true, scroll: true });
});
window.addEventListener('storage', event => {
  if (event.key === 'paso-a-calculo:v1') announce('El progreso cambió en otra pestaña. Recarga antes de seguir para evitar sobrescribirlo.');
});
render();
if (!isPersistent()) announce('No es posible guardar en este navegador. Exporta tu progreso antes de cerrar.');
