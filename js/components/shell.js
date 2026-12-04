import { icon } from './icons.js';
import { escapeHTML } from './ui.js';
import { getProfile, isPersistent } from '../services/storage.js';
import { getThemePreference, getResolvedTheme } from '../services/theme.js';
const links = [
  ['inicio', 'home', 'Mi espacio'], ['ruta', 'route', 'Mi ruta de estudio'],
  ['lecciones', 'book', 'Todas las lecciones'], ['talleres', 'layers', 'Talleres'],
  ['practica', 'pencil', 'Zona de práctica'],
  ['progreso', 'chart', 'Mi progreso'], ['recursos', 'spark', 'Caja de herramientas'],
];
export function shell(route) {
  const p = getProfile();
  const active = ['modulo', 'leccion'].includes(route) ? 'lecciones' : route === 'taller' ? 'talleres' : ['guiada','recuperacion','ejercicios','repaso','integrador','diagnostico','agilidad','laboratorios'].includes(route)?'practica':route;
  const label = links.find(([id]) => id === active)?.[2] || 'Mi espacio';
  const date = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long' }).format(new Date());
  return `<aside class="sidebar" id="sidebar" aria-label="Menú principal">
    <button class="icon-btn mobile-close" data-action="close-menu" aria-label="Cerrar menú">${icon('close')}</button>
    <a href="#/inicio" class="brand" aria-label="Paso a Cálculo, inicio"><span class="brand-mark">${icon('stairs', 24)}</span><span class="brand-name">paso a cálculo<small>GRANDES IDEAS. PEQUEÑOS PASOS.</small></span></a>
    <div class="nav-label">TU ESPACIO DE APRENDIZAJE</div>
    <nav class="nav-list">${links.map(([id, glyph, name]) => `<a href="#/${id}" class="nav-item ${active === id ? 'active' : ''}" ${active === id ? 'aria-current="page"' : ''}>${icon(glyph, 18)}${name}</a>`).join('')}</nav>
    <div class="sidebar-bottom"><div class="sidebar-note">${icon('leaf', 24)}<br><strong>Aquí no hay prisa.</strong><p>Aprender no es una carrera.<br>Cada pequeño paso cuenta.</p></div>
    <button class="profile-button" data-action="profiles" aria-label="Cambiar perfil de estudiante"><span class="avatar">${escapeHTML(p.name.charAt(0).toUpperCase())}</span><span><span class="profile-name">${escapeHTML(p.name)}</span><small>Tu propio camino</small></span><span style="margin-left:auto">${icon('settings', 16)}</span></button></div>
  </aside>
  <div class="workspace"><header class="topbar">
    <button class="icon-btn mobile-menu" data-action="menu" aria-label="Abrir menú" aria-expanded="false" aria-controls="sidebar">${icon('menu')}</button>
    <div class="breadcrumb">Mi aprendizaje <span style="margin:0 10px;color:#aab0a1">/</span><span>${label}</span></div>
    <div class="topbar-right"><span class="date-label">${date}</span><span class="pill"><span class="status-dot"></span>${isPersistent() ? 'Guardado en este navegador' : 'Modo temporal: exporta tu avance'}</span>
      <div class="theme-control"><button class="theme-toggle icon-btn" data-action="theme-menu" aria-label="Cambiar tema de color" aria-haspopup="true" aria-expanded="false" title="Tema: ${getThemePreference()==='system'?'sistema':getThemePreference()==='dark'?'oscuro':'claro'}">${icon(getResolvedTheme()==='dark'?'moon':'sun',18)}</button><div class="theme-menu" role="group" aria-label="Tema de color" hidden>
        ${[['system','Sistema'],['light','Claro'],['dark','Oscuro']].map(([id,label])=>`<button class="theme-choice ${getThemePreference()===id?'selected':''}" data-theme-choice="${id}" data-action="set-theme" aria-pressed="${getThemePreference()===id}">${icon(id==='dark'?'moon':id==='light'?'sun':'settings',16)} ${label}</button>`).join('')}
      </div></div>
    </div>
  </header><main id="main" tabindex="-1"></main></div>`;
}
export const footer = `<footer class="footer"><span>Hecho para aprender con calma, curiosidad y confianza.</span><span>Un paso a la vez. Siempre hacia adelante. ↗</span></footer>`;
