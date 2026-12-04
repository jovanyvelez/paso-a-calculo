const allowed = new Set(['inicio', 'ruta', 'lecciones', 'modulo', 'leccion', 'laboratorios', 'evaluacion', 'talleres', 'taller', 'practica', 'progreso', 'recursos', 'diagnostico', 'repaso', 'ejercicios', 'guiada', 'recuperacion', 'integrador', 'agilidad']);
export function currentRoute() {
  const [raw = 'inicio', id, sub] = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  return { name: allowed.has(raw) ? raw : '404', id, sub };
}
export const quizRoutes = new Set(['diagnostico', 'repaso', 'ejercicios', 'guiada', 'recuperacion', 'evaluacion', 'integrador', 'agilidad']);
export const isWorkshopQuiz = route => route.name === 'taller' && ['a', 'b', 'c'].includes(route.sub);
