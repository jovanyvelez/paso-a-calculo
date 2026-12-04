export const MASTERY_RULE = '8 preguntas distintas sin ayuda, al menos 2 conceptuales/de razonamiento y 2 de procedimiento/aplicación, y ≥80 % en las últimas 10 evidencias distintas. Consolidación: 3 aciertos distintos en un repaso al menos 20 horas después.';
export function masteryFor(lessonId, attempts = [], read = false, policy = null) {
  const all=attempts.filter(a=>a.lessonId===lessonId);
  const questions=policy?new Map(policy.questions.map(q=>[q.id,q])):null;
  const evidence = attempts.filter(a => a.lessonId === lessonId && a.version === 2 && a.questionId &&
    Number.isFinite(Date.parse(a.date)) && a.mode !== 'diagnostico' && a.mode !== 'guiada' &&
    (!questions||questions.has(a.questionId))).map(a=>questions?{...a,category:questions.get(a.questionId).category}:a);
  const coverageOf = positive => (policy?.objectiveIds||[]).map(id=>({
    id, count:positive.filter(a=>questions.get(a.questionId).objectiveIds.includes(id)).length,
  }));
  const latest = new Map();
  for (const a of evidence) latest.set(a.questionId, a);
  const recent = [...latest.values()].sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)).slice(0,10);
  const accuracy = recent.length ? recent.filter(a=>a.correct).length/recent.length : 0;
  const firstSuccess = new Map();
  for(const a of evidence.filter(a=>a.correct).sort((a,b)=>Date.parse(a.date)-Date.parse(b.date))) {
    if(!firstSuccess.has(a.questionId)) firstSuccess.set(a.questionId,a);
  }
  // The initial milestone is not granted earlier than eight distinct successes.
  let eligibleAt=null;
  const accumulated=new Map();
  for(const a of [...evidence].sort((a,b)=>Date.parse(a.date)-Date.parse(b.date))) {
    accumulated.set(a.questionId,a);
    const distinct=[...accumulated.values()];
    const positive=distinct.filter(item=>item.correct);
    const recentAtTime=distinct.sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)).slice(0,10);
    if(positive.length>=8 && positive.filter(item=>['concepto','razonamiento'].includes(item.category)).length>=2 &&
       positive.filter(item=>['procedimiento','aplicacion'].includes(item.category)).length>=2 &&
        recentAtTime.filter(item=>item.correct).length/recentAtTime.length>=.8 &&
        coverageOf(positive).every(objective=>objective.count>=2)) {
      eligibleAt=Date.parse(a.date); break;
    }
  }
  const delayed = eligibleAt===null ? [] : evidence.filter(a=>a.correct && a.mode==='recuperacion' &&
    Date.parse(a.date)-eligibleAt>=20*60*60*1000);
  const retained = new Set(delayed.map(a=>a.questionId)).size;
  const autonomous=eligibleAt!==null;
  const consolidated=autonomous&&retained>=3;
  const requiresReview=autonomous&&recent.length>=5&&recent.filter(a=>!a.correct).length>=3&&accuracy<.7;
  const state=requiresReview?'repaso':consolidated?'consolidado':autonomous?'inicial':
    evidence.length?'practica':all.length||read?'aprendizaje':'sin-iniciar';
  return {state,autonomous,consolidated,requiresReview,distinct:firstSuccess.size,
    conceptual:[...firstSuccess.values()].filter(a=>['concepto','razonamiento'].includes(a.category)).length,
    procedural:[...firstSuccess.values()].filter(a=>['procedimiento','aplicacion'].includes(a.category)).length,
    coverage:coverageOf([...firstSuccess.values()]),
    previousEvidence:all.filter(a=>a.version===2&&questions&&!questions.has(a.questionId)).length,
    accuracy,retained,eligibleAt,label:{repaso:'Requiere repaso',consolidado:'Dominio consolidado',
      inicial:'Dominio inicial',practica:'En práctica',aprendizaje:'En aprendizaje','sin-iniciar':'Sin iniciar'}[state]};
}
