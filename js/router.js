const allowed = new Set(['inicio', 'ruta', 'lecciones', 'modulo', 'leccion', 'practica', 'progreso', 'recursos', 'diagnostico', 'repaso', 'ejercicios', 'integrador', 'agilidad']);
export function currentRoute() {
  const [raw = 'inicio', id] = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  return { name: allowed.has(raw) ? raw : '404', id };
}
export const quizRoutes = new Set(['diagnostico', 'repaso', 'ejercicios', 'integrador', 'agilidad']);
