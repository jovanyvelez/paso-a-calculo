import { getProfile, updateProfile } from './storage.js';
import { lessons, moduleLessons } from '../../content/curriculum.js';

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
export function recordAttempt(question, correct) {
  const p = getProfile();
  updateProfile({ attempts: [...p.attempts, { lessonId: question.lessonId, correct, date: new Date().toISOString() }].slice(-2000) });
  markActivity();
}
export function completePractice(lessonId, results) {
  const p = getProfile();
  // Mastery requires every question correct on the first attempt without hints.
  if (results.length && results.every(r => r.correct) && !p.mastered.includes(lessonId)) {
    updateProfile({ mastered: [...p.mastered, lessonId] });
  }
}
export const moduleProgress = id => {
  const list = moduleLessons(id);
  return Math.round(100 * list.filter(l => getProfile().mastered.includes(l.id)).length / list.length);
};
export const overallProgress = () => Math.round(100 * lessons.filter(l => getProfile().mastered.includes(l.id)).length / lessons.length);
export function nextLesson() {
  const p = getProfile();
  const needs = p.diagnostic?.results?.filter(r => !r.correct).map(r => r.lessonId) || [];
  return lessons.find(l => needs.includes(l.id) && !p.mastered.includes(l.id)) ||
    lessons.find(l => !p.mastered.includes(l.id)) || lessons[0];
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
  return { mastered: lessons.filter(l => p.mastered.includes(l.id)).length,
    answered: p.attempts.length, days: Object.keys(p.activity).length,
    week: weekDays().filter(d => d.studied).length };
}
