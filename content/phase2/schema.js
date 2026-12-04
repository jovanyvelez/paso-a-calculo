// Structural helpers only. Every prompt, hint, explanation and worked example is
// authored in a module file; no exercise family or explanatory text is generated.
const categories = {
  interpretacion:'concepto', justificacion:'concepto', comparacion:'razonamiento',
  inverso:'razonamiento', error:'razonamiento', procedimiento:'procedimiento',
  transferencia:'aplicacion', contexto:'aplicacion',
};
export const N = (objective, skill, prompt, answer, hints, steps, feedback = {}, arithmeticLoad = 'baja') =>
  ({type:'numeric', objective, skill, category:categories[skill], prompt, answer, hints, steps,
    explanation:steps.join(' '), feedback, arithmeticLoad});
export const C = (objective, skill, prompt, options, answer, explanation, hints, arithmeticLoad = 'baja') =>
  ({type:'choice', objective, skill, category:categories[skill], prompt,
    options:options.map((text,i)=>({id:String(i),text})), answer:String(answer), explanation, hints, arithmeticLoad});
export const W = (expression,strategy,steps,verification,tex) =>
  ({expression,strategy,steps,verification,tex});
