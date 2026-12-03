import test from 'node:test';
import assert from 'node:assert/strict';
import { parseAnswer, validateAnswer } from '../js/learning/answer-validator.js';
import { modules, lessons, curriculumQuestions } from '../content/curriculum.js';
import { diagnosticQuestions, reviewQuestions, examQuestions, generatedQuestions, practiceQuestions } from '../js/learning/exercise-engine.js';

test('validates finite numbers, decimal comma, signs and fractions safely', () => {
  for (const [value, expected] of [['3/4', .75], [' 5 / 6 ', 5/6], ['−2', -2], ['0,125', .125], ['1e3', 1000], ['-.5', -.5]]) {
    assert.equal(parseAnswer(value), expected);
    assert.equal(validateAnswer(value, expected).correct, true);
  }
  for (const value of ['', '1/0', 'Infinity', 'NaN', '1/2/3', '2+2', 'alert(1)', '1.000,5', '1e999', '1 000']) {
    assert.equal(parseAnswer(value), null, value);
  }
  assert.equal(validateAnswer('0,8333', 5/6).correct, true);
  assert.equal(validateAnswer('0,83', 5/6).correct, false);
  assert.equal(validateAnswer('0', 5).correct, false);
});
test('curriculum has unique IDs, complete lessons and valid numeric answers', () => {
  assert.equal(modules.length, 8);
  assert.equal(lessons.length, 24);
  assert.equal(new Set(lessons.map(l => l.id)).size, lessons.length);
  assert.equal(curriculumQuestions().length, 48);
  for (const l of lessons) {
    assert.ok(modules.some(m => m.id === l.module));
    assert.ok(l.goal && l.concepts.length >= 3 && l.example.steps.length >= 3 && l.mistake);
    assert.equal(l.questions.length, 2);
    assert.equal(practiceQuestions(l.id).length, 2);
    for (const q of l.questions) {
      assert.ok(Number.isFinite(q.answer));
      assert.ok(q.hint && q.explanation && q.prompt);
      assert.equal(validateAnswer(String(q.answer), q.answer).correct, true);
    }
  }
});
test('diagnostic and integrator select distinct questions with balanced modules', () => {
  for (let i = 0; i < 20; i++) {
    const diagnostic = diagnosticQuestions(), exam = examQuestions();
    assert.equal(diagnostic.length, 12);
    assert.equal(exam.length, 16);
    assert.equal(new Set(diagnostic.map(q => q.id)).size, 12);
    assert.equal(new Set(exam.map(q => q.id)).size, 16);
    assert.ok(diagnostic.every(q => !['calculo', 'trigonometria'].includes(q.moduleId)));
    for (const m of modules) assert.equal(exam.filter(q => q.moduleId === m.id).length, 2);
  }
});
test('review prioritizes difficulties without duplicate questions', () => {
  const review = reviewQuestions({ read: ['orden'], attempts: [{ lessonId: 'signos', correct: false }] });
  assert.equal(review.length, 8);
  assert.equal(review[0].lessonId, 'signos');
  assert.equal(review[1].lessonId, 'signos');
  assert.equal(new Set(review.map(q => q.id)).size, review.length);
});
test('generated sessions always contain eight finite, explained questions', () => {
  for (let i = 0; i < 100; i++) {
    const questions = generatedQuestions();
    assert.equal(questions.length, 8);
    for (const q of questions) {
      assert.ok(Number.isFinite(q.answer));
      assert.ok(q.hint && q.explanation);
      assert.equal(validateAnswer(String(q.answer), q.answer).correct, true);
    }
  }
});
