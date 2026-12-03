import { curriculumQuestions, modules, getLesson } from '../../content/curriculum.js';
export const shuffle = array => {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
export function diagnosticQuestions() {
  const all = curriculumQuestions();
  // Sample prerequisites only: the diagnostic does not assume prior calculus.
  return modules.slice(0, 6).flatMap(m => shuffle(all.filter(q => q.moduleId === m.id)).slice(0, 2));
}
export function reviewQuestions(profile, count = 8) {
  const all = curriculumQuestions();
  const weakIds = [...new Set(profile.attempts.filter(a => !a.correct).map(a => a.lessonId))];
  const weak = shuffle(all.filter(q => weakIds.includes(q.lessonId)));
  const read = shuffle(all.filter(q => profile.read.includes(q.lessonId) && !weakIds.includes(q.lessonId)));
  const rest = shuffle(all.filter(q => !weakIds.includes(q.lessonId) && !profile.read.includes(q.lessonId)));
  return [...weak, ...read, ...rest].slice(0, count);
}
export function practiceQuestions(id) {
  return curriculumQuestions().filter(q => q.lessonId === id);
}
export function examQuestions() {
  const all = curriculumQuestions();
  return modules.flatMap(m => shuffle(all.filter(q => q.moduleId === m.id)).slice(0, 2));
}
export function generatedQuestions() {
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  return Array.from({ length: 8 }, (_, i) => {
    const a = rand(2, 12), b = rand(2, 10), x = rand(-5, 8);
    const linear = i % 2 === 1;
    const lessonId = linear ? 'lineales' : 'orden';
    return { id: `generated-${i}`, lessonId, moduleId: getLesson(lessonId).module,
      prompt: linear ? `Resuelve: ${a}x + ${b} = ${a * x + b}. ¿Cuánto vale x?` : `Calcula: ${a} + ${b} × ${Math.abs(x) + 1}.`,
      answer: linear ? x : a + b * (Math.abs(x) + 1),
      hint: linear ? `Resta ${b} en ambos lados y luego divide entre ${a}.` : 'Multiplica primero y suma después.',
      explanation: linear ? `${a}x = ${a * x}; al dividir entre ${a}, x = ${x}.` :
        `${b} × ${Math.abs(x) + 1} = ${b * (Math.abs(x) + 1)}; suma ${a} para obtener ${a + b * (Math.abs(x) + 1)}.` };
  });
}
