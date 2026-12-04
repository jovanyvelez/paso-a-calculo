const KEY = 'paso-a-calculo:v1';
const newProfile = name => ({
  id: globalThis.crypto?.randomUUID?.() || `p-${Date.now()}-${Math.random().toString(36).slice(2)}`,
  name, createdAt: new Date().toISOString(), read: [], mastered: [],
  attempts: [], workshops: [], quizState: null, activity: {}, diagnostic: null, goal: 4, studyRoute: 'esencial',
});
let persistent = true;
let data;
try {
  const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (saved && saved.version === 1 && Array.isArray(saved.profiles) && saved.profiles.length &&
      saved.profiles.every(p => typeof p.id === 'string' && typeof p.name === 'string' &&
        Array.isArray(p.read) && Array.isArray(p.mastered) && Array.isArray(p.attempts) &&
        p.activity && typeof p.activity === 'object')) {
    data = saved;
    data.profiles.forEach(profile => {
      if (!Array.isArray(profile.workshops)) profile.workshops = [];
    });
    if (!data.profiles.some(p => p.id === data.active)) data.active = data.profiles[0].id;
  }
} catch { persistent = false; }
if (!data) {
  const profile = newProfile('Estudiante');
  data = { version: 1, active: profile.id, profiles: [profile] };
}
export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(data)); persistent = true; }
  catch { persistent = false; }
}
export const isPersistent = () => persistent;
export const getProfile = () => data.profiles.find(p => p.id === data.active);
export const getProfiles = () => data.profiles;
export function createProfile(name) {
  const profile = newProfile(name.trim().slice(0, 32));
  if (!profile.name) return false;
  data.profiles.push(profile);
  data.active = profile.id;
  save();
  return true;
}
export function switchProfile(id) {
  if (data.profiles.some(p => p.id === id)) { data.active = id; save(); }
}
export function updateProfile(changes) {
  Object.assign(getProfile(), changes);
  save();
}
export function exportData() {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'paso-a-calculo-progreso.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function importData(text) {
  const parsed = JSON.parse(text);
  if (parsed?.version !== 1 || !Array.isArray(parsed.profiles) || !parsed.profiles.length ||
      parsed.profiles.length > 50) throw new Error('El archivo no tiene el formato de Paso a Cálculo.');
  const cleaned = parsed.profiles.map(p => {
    if (!p || typeof p.name !== 'string' || !Array.isArray(p.read) || !Array.isArray(p.mastered) ||
        !Array.isArray(p.attempts)) throw new Error('El archivo contiene perfiles incompletos.');
    const profile = newProfile(p.name.trim().slice(0, 32) || 'Estudiante');
    profile.read = p.read.filter(id => typeof id === 'string');
    profile.mastered = p.mastered.filter(id => typeof id === 'string');
    profile.goal = [2, 3, 4, 5, 6, 7].includes(p.goal) ? p.goal : 4;
    profile.studyRoute = p.studyRoute==='completa'?'completa':'esencial';
    profile.activity = Object.fromEntries(Object.entries(p.activity || {}).filter(([date, n]) =>
      /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(n) && n >= 0));
    profile.attempts = p.attempts.filter(a => a && typeof a.lessonId === 'string' &&
      typeof a.correct === 'boolean' && typeof a.date === 'string').map(a =>
      ({ lessonId: a.lessonId, correct: a.correct, date: a.date,
        ...(a.version===2 && typeof a.questionId==='string' ? {
          version:2, questionId:a.questionId, solved:a.solved===true,
          category:['concepto','razonamiento','procedimiento','aplicacion'].includes(a.category)?a.category:'procedimiento',
          type:['numeric','choice','order'].includes(a.type)?a.type:'numeric',
          mode:['diagnostico','guiada','recuperacion','ejercicios','evaluacion','taller','repaso','integrador','agilidad'].includes(a.mode)?a.mode:'ejercicios',
          hints:Number.isInteger(a.hints)&&a.hints>=0&&a.hints<=3?a.hints:0,
        }:{}),
      })).slice(-10000);
    profile.workshops = (Array.isArray(p.workshops) ? p.workshops : []).filter(r =>
      r && typeof r.moduleId === 'string' && ['a', 'b', 'c'].includes(r.set) &&
      Number.isInteger(r.correct) && r.correct >= 0 && r.correct <= 8 &&
      r.total === 8 && typeof r.date === 'string').map(r =>
      ({ moduleId: r.moduleId, set: r.set, correct: r.correct, total: r.total, date: r.date })).slice(-500);
    if (p.diagnostic && Array.isArray(p.diagnostic.results)) {
      const results = p.diagnostic.results.filter(r => r && typeof r.moduleId === 'string' &&
        typeof r.lessonId === 'string' && typeof r.correct === 'boolean').map(r =>
        ({ moduleId: r.moduleId, lessonId: r.lessonId, correct: r.correct }));
      profile.diagnostic = { date: typeof p.diagnostic.date === 'string' ? p.diagnostic.date : '',
        score: results.filter(r => r.correct).length, total: results.length, results };
    }
    return profile;
  });
  // Merge rather than overwrite: importing never discards existing profiles.
  data.profiles.push(...cleaned);
  data.active = cleaned[0].id;
  save();
  return cleaned.length;
}
save();
