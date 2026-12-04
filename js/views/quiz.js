import { getLesson, getModule } from '../../content/curriculum.js';
import { workshopQuestions, getWorkshopSet } from '../../content/workshops.js';
import { assessmentTransfer } from '../../content/assessment-transfer.js';
import { getProfile, updateProfile } from '../services/storage.js';
import { recordAttempt, completePractice, completeWorkshop, lessonStatus } from '../services/progress.js';
import { validateQuestion } from '../learning/answer-validator.js';
import { diagnosticQuestions, reviewQuestions, practiceQuestions, examQuestions, generatedQuestions, retrievalQuestions, guidedQuestions, moduleAssessment } from '../learning/exercise-engine.js';
import { graphSVG } from '../components/labs.js';
import { escapeHTML as e, pageHeading, progressBar, backLink, mathExpression } from '../components/ui.js';
import { icon } from '../components/icons.js';
let session = null;
const titles = { diagnostico:'Tu punto de partida', repaso:'Un repaso para ti', ejercicios:'Comprueba lo aprendido',
  guiada:'Ahora inténtalo tú · práctica acompañada', recuperacion:'Recupera sin mirar', integrador:'Una mirada a todo el camino',
  agilidad:'Mismas ideas, nuevos números', taller:'Taller del módulo', evaluacion:'Evaluación acumulativa del módulo' };
function prepare(q, seed) {
  // Stable per-session presentation survives reload; answers are not always first.
  const rotate = list => {
    const offset=(seed+q.id.split('').reduce((n,c)=>n+c.charCodeAt(0),0))%list.length;
    return [...list.slice(offset),...list.slice(0,offset)].reverse();
  };
  if(q.type==='choice') return {...q,options:rotate(q.options)};
  if(q.type==='order') {
    const items=rotate(q.items).map((item,i)=>({...item,id:String(i+1)}));
    return {...q,items,answer:q.steps.map(step=>items.find(item=>item.text===step).id).join(',')};
  }
  return q;
}
const poolFor = (type,id,variant) => type==='diagnostico'?diagnosticQuestions():
  type==='ejercicios'?practiceQuestions(id):type==='guiada'?guidedQuestions(id):
  type==='recuperacion'?retrievalQuestions(id):type==='taller'?workshopQuestions(id,variant):type==='evaluacion'?moduleAssessment(id):
  type==='integrador'?examQuestions():type==='agilidad'?generatedQuestions():reviewQuestions(getProfile());
function persist() {
  if(!session) return;
  const s=session;
  updateProfile({ quizState: s.type==='agilidad'||s.done ? null : {
    key:s.key, seed:s.seed, ids:s.questions.map(q=>q.id), index:s.index, tries:s.tries,
    hintCount:s.hintCount, input:s.input, answered:s.answered, revealed:s.revealed,
    results:s.results.map(r=>({id:r.id,correct:r.correct,solved:r.solved,tries:r.tries,usedHint:r.usedHint})),
  }});
}
export function startQuiz(type,id,variant) {
  const key=`${getProfile().id}:${type}:${id||''}:${variant||''}`;
  if(session?.key===key) return;
  const saved=getProfile().quizState;
  let questions=poolFor(type,id,variant), seed=Math.floor(Math.random()*100000);
  // Rebuild content from the trusted bank, never from stored HTML or imported text.
  if(saved?.key===key && type!=='agilidad') {
    // Diagnostic/review sampling may differ after reload. Look up the entire bank.
    const all = type==='taller'?questions:allCourseQuestions();
    const restored=saved.ids?.map(qid=>all.find(q=>q.id===qid)) || [];
    if(restored.length && restored.every(Boolean) && Number.isInteger(saved.seed) &&
       Number.isInteger(saved.index) && saved.index>=0 && saved.index<restored.length &&
       Array.isArray(saved.results) && saved.results.length<=restored.length) {
      questions=restored; seed=saved.seed;
      const prepared=questions.map(q=>prepare(q,seed));
      const results=saved.results.map(r=>{
        const q=prepared.find(item=>item.id===r.id);
        return q?{...q,correct:r.correct===true,solved:r.solved===true,tries:Number(r.tries)||0,usedHint:!!r.usedHint}:null;
      }).filter(Boolean);
      session={key,type,routeId:id,lessonId:['ejercicios','guiada','recuperacion'].includes(type)?id:null,moduleId:type==='taller'?id:null,setId:variant,seed,questions:prepared,
        index:saved.index,tries:Math.max(0,Number(saved.tries)||0),hintCount:Math.min(3,Math.max(0,Number(saved.hintCount)||0)),
        input:String(saved.input||'').slice(0,100),answered:!!saved.answered,revealed:!!saved.revealed,results,feedback:'',
        done:false,recorded:false,resumed:true};
      if(session.answered) session.feedback=solutionFeedback(session.questions[session.index],results.at(-1)?.solved);
      return;
    }
  }
  session={key,type,routeId:id,lessonId:['ejercicios','guiada','recuperacion'].includes(type)?id:null,
    moduleId:type==='taller'?id:null,setId:variant,seed,questions:questions.map(q=>prepare(q,seed)),
    index:0,tries:0,hintCount:0,input:'',results:[],feedback:'',answered:false,revealed:false,done:false,recorded:false};
  persist();
}
import { curriculumQuestions } from '../../content/curriculum.js';
import { workshops } from '../../content/workshops.js';
const allCourseQuestions = () => [...curriculumQuestions(),...assessmentTransfer,...workshops.flatMap(w=>w.sets.flatMap(set=>workshopQuestions(w.moduleId,set.id)))];
export const clearQuiz=()=>{session=null;};
export const currentQuestion=()=>session?.questions[session.index]||null;
function responseForm(q,s) {
  const disabled=s.answered?'disabled':'';
  let fields;
  if(q.type==='choice') {
    fields=`<fieldset class="choice-options"><legend>Selecciona una respuesta</legend>${q.options.map(o=>`<label><input type="radio" name="answer" value="${o.id}" ${s.input===o.id?'checked':''} ${disabled} required/> <span>${e(o.text)}</span></label>`).join('')}</fieldset>`;
  } else if(q.type==='order') {
    fields=`<ol class="order-options">${q.items.map(item=>`<li><strong>${item.id}.</strong> ${e(item.text)}</li>`).join('')}</ol><label for="answer">Orden de los pasos (por ejemplo: 2,1,3)</label><input id="answer" name="answer" type="text" value="${e(s.input)}" ${disabled} required autocomplete="off" maxlength="100"/>`;
  } else {
    fields=`<label for="answer">Tu respuesta numérica</label><input id="answer" name="answer" type="text" inputmode="text" placeholder="Por ejemplo: −2, 0,75 o 3/4" value="${e(s.input)}" ${disabled} required autocomplete="off" maxlength="100" aria-describedby="answer-help"/><p id="answer-help" class="muted">Acepta fracciones simples y decimales con coma o punto, sin separadores de miles. Usa al menos 4 decimales si redondeas.</p>`;
  }
  return `<form id="answer-form" class="response-form">${fields}<button class="btn" type="submit" ${disabled}>Comprobar ${icon('check',16)}</button></form>`;
}
const hintsFor = q => q.hints || ['Identifica la operación y las condiciones antes de calcular.',q.hint||'Vuelve al ejemplo de la lección y compara su estructura.','Escribe la primera transformación que conserva la igualdad; compruébala antes de continuar.'];
export function quizView() {
  if(!session?.questions.length) return `<div class="card empty"><h1>No encontramos estos ejercicios</h1><a class="btn" href="#/practica">Volver a práctica</a></div>`;
  if(session.done) return resultsView();
  const s=session,q=s.questions[s.index],isWorkshop=s.type==='taller';
  const label=isWorkshop?`${getModule(s.moduleId).short}: ${getWorkshopSet(s.moduleId,s.setId)?.title||'Taller'}`:titles[s.type];
  const back=isWorkshop?[`#/taller/${s.moduleId}`,'Taller del módulo']:s.lessonId?[`#/leccion/${s.lessonId}`,'Volver a la explicación']:['#/practica','Zona de práctica'];
  return `<div class="page quiz">${backLink(...back)}${pageHeading(label,s.type==='diagnostico'?'Orientación, no calificación. Si no conoces un tema, puedes decirlo.':'Comprende, representa y explica antes de calcular. Sin cronómetro.')}
    ${s.resumed?'<div class="notice">Retomaste tu sesión. Se conservan las respuestas y ayudas solicitadas.</div>':''}
    ${s.type==='guiada'?'<div class="notice">Esta práctica acompaña el aprendizaje y no acredita dominio. Usa todas las ayudas que necesites. Después prueba la comprobación autónoma.</div>':''}
    <div class="quiz-header"><span>Pregunta ${s.index+1} de ${s.questions.length}</span><span>${q.cognitiveDemand||q.category||'procedimiento'}${q.arithmeticLoad?` · carga numérica ${q.arithmeticLoad}`:` · ${q.level||'práctica'}`}</span></div>${progressBar(Math.round(100*s.index/s.questions.length),'Preguntas recorridas')}
    <section class="card question-card"><span class="tag">${getModule(q.moduleId)?.short||'Práctica'}</span><h2>${e(q.prompt)}</h2>
    ${q.tex?mathExpression(q.tex,q.mathLabel):''}
    ${q.graph?graphSVG(x=>q.graph.m*x+q.graph.b,{label:`Recta y=${q.graph.m}x+${q.graph.b}. Su salida baja al avanzar a la derecha y corta el eje vertical en ${q.graph.b}.`}):''}
    ${responseForm(q,s)}
    <div id="quiz-feedback" aria-live="polite">${s.feedback}</div>
    ${s.hintCount&&!s.answered?`<div class="notice"><strong>Ayudas progresivas</strong><ol>${hintsFor(q).slice(0,s.hintCount).map(hint=>`<li>${e(hint)}</li>`).join('')}</ol></div>`:''}
    <div class="quiz-tools">${s.answered?`<button class="btn" data-action="next-question">${s.index+1===s.questions.length?'Ver mi resumen':'Siguiente pregunta'} ${icon('arrow',15)}</button>`:
      `<button class="btn secondary small" data-action="hint" ${s.hintCount>=3?'disabled':''}>${icon('spark',14)} Pista ${Math.min(3,s.hintCount+1)} de 3</button><button class="btn outline small" data-action="show-solution">Ver solución completa</button><button class="text-link icon-btn" data-action="skip">Todavía no lo sé</button>`}</div>
    </section><p class="muted" style="font-size:12px;margin-top:18px">${s.type==='agilidad'?'Los ejercicios generados no se reanudan al salir.':'Puedes salir y volver a esta misma ruta para continuar. Solo se guarda una sesión en curso por perfil.'} Los intentos ya registrados se conservan.</p></div>`;
}
const answerText = q => q.type==='choice'?q.options.find(o=>o.id===q.answer)?.text:q.type==='order'?q.answer:
  new Intl.NumberFormat('es',{maximumFractionDigits:6,useGrouping:false}).format(q.answer);
function solutionFeedback(q, solved=false) {
  return `<div class="feedback ${solved?'success':'retry'}"><strong>${solved?'Respuesta correcta: veamos por qué.':'Resolvamos con acompañamiento.'}</strong>
    ${q.steps?`<ol>${q.steps.map(step=>`<li>${e(step)}</li>`).join('')}</ol>`:`<p>${e(q.explanation)}</p>`}<p>Respuesta: <strong>${e(answerText(q))}</strong></p>
    <a class="text-link" href="#/leccion/${q.lessonId}">Revisar el concepto ${icon('arrow',13)}</a></div>`;
}
function finishAnswer(solved) {
  const s=session,q=s.questions[s.index];
  const independent=solved&&s.tries===1&&s.hintCount===0&&!s.revealed&&s.type!=='guiada';
  s.results.push({...q,correct:independent,solved,usedHint:s.hintCount>0,tries:s.tries});
  recordAttempt(q,independent,{solved,mode:s.type,hints:s.hintCount});
  s.answered=true;
  s.feedback=solutionFeedback(q,solved);
  persist();
}
export function submitAnswer(raw) {
  if(!session||session.answered||session.done) return;
  const s=session,q=s.questions[s.index],result=validateQuestion(raw,q);
  s.input=String(raw||'');
  if(!result.valid) {
    s.feedback=`<div class="feedback retry">${q.type==='order'?'Escribe cada número de paso una sola vez, separado por comas.':q.type==='choice'?'Selecciona una de las opciones.':'Escribe un número finito o una fracción válida. El denominador no puede ser cero.'}</div>`;
    persist(); return;
  }
  s.tries++;
  if(result.correct) finishAnswer(true);
  else {
    const feedback=q.feedback?.[raw];
    const nextStep=q.hints?.[0]||q.hint;
    s.feedback=`<div class="feedback retry"><strong>Revisa tu primer paso.</strong><p>${e(feedback||(nextStep?`Vuelve al enunciado y usa esta comprobación: ${nextStep}`:'Compara tus pasos con la operación pedida y comprueba sus condiciones.'))}</p><p>Puedes volver a intentar o elegir «Ver solución completa». Registra qué cambiarías para la próxima vez.</p></div>`;
    persist();
  }
}
export function quizAction(action) {
  if(!session||session.done) return;
  const s=session;
  if(action==='hint'&&!s.answered) {s.hintCount=Math.min(3,s.hintCount+1);persist();}
  if(['skip','show-solution'].includes(action)&&!s.answered) {s.revealed=true;finishAnswer(false);}
  if(action==='next-question'&&s.answered) {
    if(s.index===s.questions.length-1) {
      s.done=true;
      if(!s.recorded) {
        if(s.type==='diagnostico') updateProfile({diagnostic:{date:new Date().toISOString(),score:s.results.filter(r=>r.correct).length,
          total:s.results.length,results:s.results.map(r=>({moduleId:r.moduleId,lessonId:r.lessonId,correct:r.correct}))}});
        if(s.type==='ejercicios') completePractice(s.lessonId,s.results);
        if(s.type==='taller') completeWorkshop(s.moduleId,s.setId,s.results);
        s.recorded=true;
      }
    } else {s.index++;s.tries=0;s.hintCount=0;s.input='';s.feedback='';s.answered=false;s.revealed=false;}
    persist();
  }
}
function resultsView() {
  const s=session,correct=s.results.filter(r=>r.correct).length,solved=s.results.filter(r=>r.solved).length;
  const weak=[...new Set(s.results.filter(r=>!r.correct).map(r=>r.lessonId))].filter(id=>getLesson(id));
  const status=s.lessonId&&getLesson(s.lessonId)?lessonStatus(s.lessonId):null;
  const transfer=s.results.filter(r=>r.reserved);
  const concepts=s.results.filter(r=>['concepto','razonamiento'].includes(r.category));
  const procedures=s.results.filter(r=>r.category==='procedimiento');
  const score=items=>`${items.filter(r=>r.correct).length}/${items.length}`;
  return `<div class="page quiz">${pageHeading('Cada intento te enseña algo','El aprendizaje acompañado y la evidencia autónoma son cosas distintas.')}
    <section class="card"><div class="eyebrow">${titles[s.type]}</div><div class="result-score">${correct}<small> / ${s.questions.length}</small></div>
      <p>Resueltas al primer intento sin ayuda. Resueltas en total, incluyendo acompañamiento: ${solved}.</p>
      ${transfer.length?`<p>Conceptos y razonamiento: ${score(concepts)} sin ayuda.${procedures.length?` Procedimientos: ${score(procedures)} sin ayuda.`:''}</p><p>Transferencia en problemas reservados: ${score(transfer)} sin ayuda. Si ya viste esos problemas en otra evaluación, interpreta el resultado como repaso.</p>`:''}
      ${status?`<div class="notice"><strong>${status.label}</strong><br>${status.distinct} preguntas distintas sin ayuda · ${status.conceptual} conceptuales/de razonamiento · ${status.procedural} de procedimiento/aplicación.${status.coverage.length?`<br>Objetivos con dos evidencias: ${status.coverage.filter(o=>o.count>=2).length}/${status.coverage.length}.`:''}<br>Para consolidar hace falta además un repaso posterior. <a class="text-link" href="#/progreso">Ver criterios</a></div>`:''}
      ${s.type==='diagnostico'?'<div class="notice">Un diagnóstico breve orienta, no mide todo lo que sabes. Las dificultades de fundamentos activan una recomendación de recuperación; los módulos siguen abiertos.</div>':''}
      <h3>${weak.length?'Ideas para reforzar':'Sigue explicando el porqué'}</h3><div class="filters">${weak.map(id=>`<a class="btn secondary small" href="#/leccion/${id}">${getLesson(id).title}</a>`).join('')}</div>
      <div class="settings-actions"><a class="btn" href="${s.type==='taller'?`#/taller/${s.moduleId}`:'#/ruta'}">${s.type==='taller'?'Elegir otra sesión':'Ver mi ruta'}</a><button class="btn outline" data-action="retry-quiz">Volver a practicar</button>${s.lessonId?`<a class="btn secondary" href="#/recuperacion/${s.lessonId}">Repaso posterior</a>`:''}</div>
    </section><div class="section-heading"><h2>Reconstruye los procedimientos</h2></div><div class="result-list">${s.results.map(r=>`<details class="result-item"><summary>${r.correct?'✓':r.solved?'↗':'↻'} ${e(r.prompt)}</summary>${r.tex?mathExpression(r.tex,r.mathLabel):''}<p>${e(r.explanation)}</p><p>Respuesta: ${e(answerText(r))}</p><a class="text-link" href="#/leccion/${r.lessonId}">Volver a la explicación</a></details>`).join('')}</div></div>`;
}
export function retryQuiz() {
  if(!session)return;
  const {type,routeId,setId}=session;
  updateProfile({quizState:null});session=null;
  startQuiz(type,routeId,setId);
}
export function rememberInput(value) {if(session&&!session.answered){session.input=String(value||'');persist();}}
