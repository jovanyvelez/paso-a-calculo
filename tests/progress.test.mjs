import test from 'node:test';
import assert from 'node:assert/strict';

const memory = new Map();
globalThis.localStorage = {
  getItem: key => memory.get(key) ?? null,
  setItem: (key, value) => memory.set(key, value),
};
const storage = await import('../js/services/storage.js');
const progress = await import('../js/services/progress.js');
const quiz = await import('../js/views/quiz.js');

test('profiles keep independent progress and mastery requires unassisted answers', () => {
  const firstId = storage.getProfile().id;
  progress.markRead('signos');
  progress.completePractice('signos', [{ correct: true }, { correct: false }]);
  assert.deepEqual(storage.getProfile().mastered, []);
  progress.completePractice('signos', [{ correct: true }, { correct: true }]);
  assert.deepEqual(storage.getProfile().mastered, ['signos']);
  assert.equal(progress.moduleProgress('aritmetica'), 33);
  assert.equal(progress.overallProgress(), 4);
  assert.ok(progress.stats().days >= 1);
  assert.equal(storage.createProfile('  Amiga  '), true);
  assert.equal(storage.getProfile().name, 'Amiga');
  assert.deepEqual(storage.getProfile().read, []);
  assert.deepEqual(storage.getProfile().mastered, []);
  assert.equal(storage.createProfile('   '), false);
  storage.switchProfile(firstId);
  assert.deepEqual(storage.getProfile().mastered, ['signos']);
});

test('import merges profiles without trusting unknown fields or losing current data', () => {
  const count = storage.getProfiles().length;
  const payload = {
    version: 1, profiles: [{
      name: 'Restaurada', read: ['orden', 123], mastered: [], attempts: [],
      activity: { '2026-12-03': 1, invalid: 'no' }, goal: 99, unknown: 'discard me',
    }],
  };
  assert.equal(storage.importData(JSON.stringify(payload)), 1);
  assert.equal(storage.getProfiles().length, count + 1);
  assert.deepEqual(storage.getProfile().read, ['orden']);
  assert.equal(storage.getProfile().goal, 4);
  assert.deepEqual(storage.getProfile().activity, { '2026-12-03': 1 });
  assert.equal(storage.getProfile().unknown, undefined);
  const snapshot = JSON.stringify(storage.getProfiles());
  assert.throws(() => storage.importData('not json'));
  assert.throws(() => storage.importData('{"version":1,"profiles":[{}]}'));
  assert.equal(JSON.stringify(storage.getProfiles()), snapshot);
});

test('quiz grants mastery only to complete first-attempt practice', () => {
  storage.createProfile('Prueba de cuestionario');
  quiz.startQuiz('ejercicios', 'signos');
  quiz.submitAnswer('not a number');
  assert.equal(storage.getProfile().attempts.length, 0);
  quiz.submitAnswer('5');
  quiz.quizAction('next-question');
  quiz.submitAnswer('24');
  quiz.quizAction('next-question');
  assert.deepEqual(storage.getProfile().mastered, ['signos']);
  assert.equal(storage.getProfile().attempts.length, 2);
  assert.ok(quiz.quizView().includes('¡Lección dominada!'));
  quiz.clearQuiz();
  quiz.startQuiz('ejercicios', 'orden');
  quiz.quizAction('hint');
  quiz.submitAnswer('19');
  quiz.quizAction('next-question');
  quiz.submitAnswer('8');
  quiz.quizAction('next-question');
  assert.ok(!storage.getProfile().mastered.includes('orden'));
  assert.equal(storage.getProfile().attempts.at(-2).correct, false);
  quiz.clearQuiz();
});

test('wrong and skipped responses explain answers and do not grant mastery', () => {
  storage.createProfile('Repaso con ayuda');
  quiz.startQuiz('ejercicios', 'signos');
  quiz.submitAnswer('2');
  assert.equal(storage.getProfile().attempts.length, 0);
  quiz.submitAnswer('3');
  assert.equal(storage.getProfile().attempts.length, 1);
  assert.ok(quiz.quizView().includes('Veámoslo juntas'));
  quiz.quizAction('next-question');
  quiz.quizAction('skip');
  quiz.quizAction('next-question');
  assert.equal(storage.getProfile().attempts.length, 2);
  assert.deepEqual(storage.getProfile().mastered, []);
  quiz.clearQuiz();
});
