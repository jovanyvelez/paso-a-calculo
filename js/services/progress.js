import { getProfile, updateProfile } from './storage.js';
import { lessons, moduleLessons } from '../../content/curriculum.js';
import { getWorkshop } from '../../content/workshops.js';
import { masteryFor } from '../learning/mastery.js';
import { essentialIds, recoveryIds } from '../../content/study-paths.js';

export function dateKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
export function markActivity() {
  const p = getProfile();
  const day = dateKey();
  updateProfile({ activity: { ...p.activity, [day]: (p.activity[day] || 0) + 1 } });
}
export function markRead(id) {
  const p = getProfile();
  if (!p.read.includes(id)) updateProfile({ read: [...p.read, id] });
  markActivity();
}
export function recordAttempt(question, correct, details = {}) {
  const p = getProfile();
  updateProfile({ attempts: [...p.attempts, { lessonId: question.lessonId, questionId: question.id,
    version: 2, category: question.category || 'procedimiento', type: question.type || 'numeric',
    correct, solved: details.solved ?? correct, mode: details.mode || 'ejercicios',
    hints: details.hints || 0, date: new Date().toISOString() }].slice(-10000) });
  markActivity();
}
export const lessonStatus = id => {
  const lesson=lessons.find(l=>l.id===id);
  return masteryFor(id,getProfile().attempts,getProfile().read.includes(id),
    lesson?.evidenceRevision?{questions:lesson.questions,objectiveIds:lesson.objectiveIds}:null);
};
export const completePractice = lessonId => lessonStatus(lessonId);
export const masteredLessonIds = () => lessons.filter(l=>lessonStatus(l.id).consolidated).map(l=>l.id);
export function completeWorkshop(moduleId, setId, results) {
  const p = getProfile();
  const record = { moduleId, set: setId, correct: results.filter(r => r.correct).length,
    total: results.length, date: new Date().toISOString() };
  updateProfile({ workshops: [...(p.workshops || []), record].slice(-500) });
}
export function workshopSummary(moduleId) {
  const workshop = getWorkshop(moduleId);
  const records = (getProfile().workshops || []).filter(r => r.moduleId === moduleId);
  const sets = (workshop?.sets || []).map(set => {
    const attempts = records.filter(r => r.set === set.id);
    return { ...set, attempts: attempts.length, latest: attempts.at(-1) || null,
      best: attempts.length ? Math.max(...attempts.map(r => r.correct)) : null };
  });
  const completed = sets.filter(set => set.attempts > 0).length;
  const exerciseTotal = sets.reduce((total, set) => total + set.questions.length, 0);
  return { sets, completed, totalSets: sets.length,
    bestTotal: sets.reduce((total, set) => total + (set.best ?? 0), 0),
    exerciseTotal, percent: sets.length ? Math.round(100 * completed / sets.length) : 0 };
}
export const moduleProgress = id => {
  const list = moduleLessons(id);
  return list.length ? Math.round(100 * list.filter(l => lessonStatus(l.id).consolidated).length / list.length) : 0;
};
export const overallProgress = () => Math.round(100 * masteredLessonIds().length / lessons.length);
export function nextLesson() {
  const p = getProfile();
  const needs = p.diagnostic?.results?.filter(r => !r.correct).map(r => r.lessonId) || [];
  const needsFoundation = p.diagnostic?.results?.some(r=>r.moduleId==='fundamentos'&&!r.correct);
  const order = p.studyRoute==='completa'?lessons.map(l=>l.id):[...recoveryIds,...essentialIds];
  const candidates = order.map(id=>lessons.find(l=>l.id===id)).filter(Boolean)
    .filter(l=>l.module!=='fundamentos'||needsFoundation||!p.diagnostic);
  const target = candidates.find(l=>needs.includes(l.id)&&!lessonStatus(l.id).autonomous) ||
    candidates.find(l=>!lessonStatus(l.id).autonomous) || candidates.find(l=>!lessonStatus(l.id).consolidated);
  // Walk to the earliest missing prerequisite, without blocking access to anything.
  function prerequisite(l, seen = new Set()) {
    if(!l||seen.has(l.id)) return l;
    seen.add(l.id);
    const prior = l.prerequisites.map(id=>lessons.find(item=>item.id===id)).find(item=>item&&!lessonStatus(item.id).autonomous&&
      (item.module!=='fundamentos'||needsFoundation||!p.diagnostic));
    return prior ? prerequisite(prior,seen) : l;
  }
  return prerequisite(target) || candidates[0] || lessons[0];
}
export function reviewRecommendations() {
  const now=Date.now();
  return lessons.filter(l=>{
    const state=lessonStatus(l.id);
    return state.requiresReview || state.autonomous&&!state.consolidated&&state.eligibleAt!==null&&now-state.eligibleAt>=20*60*60*1000;
  });
}
export function weekDays() {
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    return { label: ['L', 'M', 'X', 'J', 'V', 'S', 'D'][i], date, key: dateKey(date),
      today: dateKey(date) === dateKey(today), studied: !!getProfile().activity[dateKey(date)] };
  });
}
export function stats() {
  const p = getProfile();
  return { mastered: masteredLessonIds().length, autonomous: lessons.filter(l=>lessonStatus(l.id).autonomous).length,
    answered: p.attempts.length, days: Object.keys(p.activity).length,
    week: weekDays().filter(d => d.studied).length };
}
