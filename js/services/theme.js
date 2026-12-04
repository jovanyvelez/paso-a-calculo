const KEY = 'paso-a-calculo:theme';
const choices = new Set(['system', 'light', 'dark']);
// Re-query instead of caching MediaQueryList: browsers and tests can replace it.
const media = () => typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;
let preference = 'system';
try {
  const saved = localStorage.getItem(KEY);
  if (choices.has(saved)) preference = saved;
} catch { /* Storage is optional; the site still works. */ }

const resolved = () => preference === 'system' ? (media()?.matches ? 'dark' : 'light') : preference;
export function refreshSystemTheme(){ if(preference==='system') applyTheme(); }
export const getThemePreference = () => preference;
export const getResolvedTheme = resolved;
export function applyTheme() {
  const theme = resolved();
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#18251f' : '#234d40');
  document.querySelectorAll('[data-theme-choice]').forEach(button => {
    const selected = button.dataset.themeChoice === preference;
    button.setAttribute('aria-pressed', String(selected));
    button.classList.toggle('selected', selected);
  });
  return theme;
}
export function setTheme(next) {
  if (!choices.has(next)) return false;
  preference = next;
  try { localStorage.setItem(KEY, next); } catch { /* In-memory preference remains active. */ }
  applyTheme();
  return true;
}
// The change event is also bound in app.js when available; resolved() re-queries
// the media condition so tests and browser preference changes stay in sync.
applyTheme();
