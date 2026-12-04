// No eval / Function: only finite decimals, scientific notation and one fraction.
export function parseAnswer(raw) {
  if (typeof raw !== 'string' || raw.length > 100) return null;
  const value = raw.trim().replaceAll('−', '-').replaceAll(',', '.');
  const number = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
  const parts = value.split('/').map(s => s.trim());
  if (parts.length > 2 || parts.some(s => !number.test(s))) return null;
  const nums = parts.map(Number);
  if (nums.some(n => !Number.isFinite(n)) || (parts.length === 2 && nums[1] === 0)) return null;
  const result = parts.length === 2 ? nums[0] / nums[1] : nums[0];
  return Number.isFinite(result) ? result : null;
}
export function validateAnswer(raw, expected) {
  const value = parseAnswer(raw);
  if (value === null) return { valid: false, correct: false };
  return { valid: true, correct: Math.abs(value - expected) <= 0.0001 * Math.max(1, Math.abs(expected)) };
}
export function validateQuestion(raw, question) {
  if(question.type==='choice') {
    const valid=question.options.some(o=>o.id===raw);
    return { valid, correct: valid && raw===question.answer };
  }
  if(question.type==='order') {
    const value=String(raw||'').replaceAll(' ','');
    const parts=value.split(',');
    const valid=parts.length===question.items.length && new Set(parts).size===parts.length &&
      parts.every(id=>question.items.some(item=>item.id===id));
    return { valid, correct: valid && value===question.answer };
  }
  return validateAnswer(raw,question.answer);
}
