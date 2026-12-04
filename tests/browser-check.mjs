// Optional integration suite. No runtime dependency is added to the application.
// PLAYWRIGHT_MODULE may point to an existing Playwright installation.
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { lessons, getLesson } from '../content/curriculum.js';
import { labIds } from '../js/components/labs.js';
import { revisedLessons } from '../content/phase2/index.js';
import { assessmentTransfer } from '../content/assessment-transfer.js';
import { resources } from '../content/resources.js';
import { workshops, workshopQuestions } from '../content/workshops.js';
const { chromium }=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=fileURLToPath(new URL('../',import.meta.url));
const artifacts=path.resolve(process.env.ARTIFACT_DIR||path.join(root,'test-results/browser'));
await mkdir(artifacts,{recursive:true});
const server=http.createServer(async(req,res)=>{
  try {
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(!pathname.startsWith('/curso/')) {res.writeHead(404);res.end();return;}
    const relative=pathname.slice('/curso/'.length)||'index.html';
    const file=path.resolve(root,relative);
    if(!file.startsWith(root)) {res.writeHead(403);res.end();return;}
    res.setHeader('Content-Type',({'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.woff2':'font/woff2'})[path.extname(file)]||'text/plain');
    res.end(await readFile(file));
  } catch {res.writeHead(404);res.end('Not found');}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base=`http://127.0.0.1:${server.address().port}/curso/`;
const browser=await chromium.launch({headless:true});
const failures=[];
try {
  const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
  page.on('pageerror',error=>failures.push(error.message));
  page.on('console',message=>{if(message.type()==='error') failures.push(message.text());});
  page.on('response',response=>{if(response.status()>=400) failures.push(`${response.status()} ${response.url()}`);});
  const go=async(route,heading)=>{
    await page.goto(`${base}#/${route}`);
    await page.waitForFunction(text=>document.querySelector('main h1')?.textContent.includes(text),heading);
  };
  const noOverflow=async(label)=>assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,label);
  const answer=async q=>{
    if(q.tex) {
      assert.equal(await page.locator('.question-card .katex math').count(),1,q.id);
      await noOverflow(q.id);
    }
    if(q.type==='choice') await page.locator(`input[name=answer][value="${q.answer}"]`).check();
    else {
      const value=q.type==='order'
        ? await page.locator('.order-options li').allTextContents().then(items=>q.steps.map(step=>items.find(item=>item.slice(item.indexOf('.')+1).trim()===step)?.split('.')[0]).join(','))
        : String(q.answer);
      await page.locator('#answer').fill(value);
    }
    await page.locator('#answer-form button[type=submit]').click();
    await page.locator('[data-action=next-question]').click();
  };
  const storedIds=()=>page.evaluate(()=>{
    const data=JSON.parse(localStorage.getItem('paso-a-calculo:v1'));
    return data.profiles.find(p=>p.id===data.active).quizState.ids;
  });
  const questionById=new Map([...lessons.flatMap(l=>l.questions),...assessmentTransfer].map(q=>[q.id,q]));
  const finishSample=async()=>{ for(const id of await storedIds()) await answer(questionById.get(id)); };
  const checkMath=async lesson=>{
    const formulas=page.locator('.math-rendered');
    assert.equal(await formulas.count(),lesson.examples.filter(example=>example.tex).length,lesson.id);
    for(const formula of await formulas.all()){
      assert.equal(await formula.locator('.katex math').count(),1,lesson.id);
      assert.equal(await formula.evaluate(el=>el.scrollWidth>el.clientWidth),false,lesson.id);
    }
  };
  await go('inicio','¡Hola');
  assert.ok((await page.locator('.dedication').innerText()).includes('Mariana'));
  assert.ok((await page.locator('.dedication').innerText()).includes('mi querida hija'));
  await page.screenshot({path:path.join(artifacts,'inicio.png'),fullPage:true});
  // Theme preference is independent from the student profile and survives reload.
  await page.locator('[data-action=theme-menu]').click();
  assert.equal(await page.locator('.theme-menu').isVisible(),true);
  await page.locator('[data-theme-choice=dark]').click();
  assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme),'dark');
  assert.equal(await page.evaluate(()=>getComputedStyle(document.body).backgroundColor),'rgb(19, 28, 23)');
  await page.reload();await page.waitForFunction(()=>document.querySelector('main h1'));
  assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme),'dark');
  await page.locator('[data-action=theme-menu]').click();
  assert.equal(await page.locator('.theme-menu').isVisible(),true);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.theme-menu').isVisible(),false);
  await page.locator('[data-action=theme-menu]').click();
  await page.locator('[data-theme-choice=system]').click();
  await page.emulateMedia({colorScheme:'dark'});
  await page.reload();await page.waitForFunction(()=>document.querySelector('main h1'));
  assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme),'dark');
  await page.emulateMedia({colorScheme:'light'});
  await page.reload();await page.waitForFunction(()=>document.querySelector('main h1'));
  assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme),'light');
  await page.locator('[data-action=theme-menu]').click();
  await page.locator('[data-theme-choice=light]').click();
  assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme),'light');
  // A student's path from diagnostic through delayed retrieval, via the UI.
  await page.clock.install();
  await go('diagnostico','Tu punto');
  await page.locator('[data-action=skip]').click();
  await page.locator('[data-action=next-question]').click();
  for(const id of (await storedIds()).slice(1)) await answer(questionById.get(id));
  await go('ruta','Tu ruta');
  assert.match(await page.locator('main').innerText(),/40–55 horas/);
  assert.match(await page.locator('main').innerText(),/diagnóstico sugiere empezar por recuperación aritmética/);
  assert.equal(await page.locator('.daily-card a').getAttribute('href'),'#/leccion/posicional');
  await page.locator('.daily-card a').click();
  await page.getByText('Comprobar los pasos que faltan',{exact:true}).click();
  await page.locator('[data-action=read]').click();
  await go('guiada/posicional','Ahora inténtalo');
  await page.locator('[data-action=hint]').click();
  await finishSample();
  assert.match(await page.locator('main').innerText(),/En aprendizaje/);
  await go('ejercicios/posicional','Comprueba');
  await finishSample();
  assert.match(await page.locator('main').innerText(),/Dominio inicial/);
  await go('recuperacion/posicional','Recupera');
  await finishSample();
  assert.match(await page.locator('main').innerText(),/Dominio inicial/);
  await page.clock.fastForward('21:00:00');
  await go('inicio','¡Hola');
  await page.locator('main a[href="#/recuperacion/posicional"]').click();
  await page.waitForFunction(()=>document.querySelector('main h1')?.textContent.includes('Recupera'));
  await finishSample();
  assert.match(await page.locator('main').innerText(),/Dominio consolidado/);
  await page.reload();
  await go('leccion/posicional',getLesson('posicional').title);
  assert.equal(await page.locator('.state-chip').innerText(),'Dominio consolidado');
  await go('evaluacion/fracciones','Evaluación');
  const sample=await storedIds();
  await page.reload();
  await page.locator('#answer-form').waitFor();
  assert.deepEqual(await storedIds(),sample);
  await finishSample();
  assert.match(await page.locator('main').innerText(),/problemas reservados: 1\/1/);
  await page.locator('[data-action=retry-quiz]').click();
  assert.equal((await storedIds()).length,8);
  await go('integrador','Una mirada');
  await finishSample();
  assert.match(await page.locator('main').innerText(),/problemas reservados: 8\/8/);
  await go('recursos','Tu caja');
  assert.deepEqual(await page.locator('main a[target="_blank"]').evaluateAll(links=>links.map(link=>link.href)),
    resources.map(resource=>resource.url));
  for(const lesson of lessons) {
    await go(`leccion/${lesson.id}`,lesson.title);
    assert.ok(await page.locator('main').getByText('Comprueba lo aprendido',{exact:true}).count());
    await noOverflow(lesson.id);
    await checkMath(lesson);
  }
  // Exercise all 45 lesson banks end-to-end, including the references.
  for(const {id} of lessons){
    await go(`leccion/${id}`,getLesson(id).title);
    assert.equal(await page.locator('.worked-example').count(),4);
    assert.equal(await page.locator('.coverage-list li').count(),4);
    if(['sumar-restar','raices','racionales-algebra','dominio','logaritmos'].includes(id)){
      await page.screenshot({path:path.join(artifacts,`${id}-fase2.png`),fullPage:true});
    }
    await go(`ejercicios/${id}`,'Comprueba');
    for(const q of getLesson(id).questions){
      await answer(q);
    }
    assert.match(await page.locator('main').innerText(),/Dominio (inicial|consolidado)/,id);
    assert.ok((await page.locator('main').innerText()).includes('Objetivos con dos evidencias: 4/4'),id);
  }
  for(const workshop of workshops) for(const set of workshop.sets){
    await go(`taller/${workshop.moduleId}/${set.id}`,set.title);
    for(const q of workshopQuestions(workshop.moduleId,set.id)) await answer(q);
    assert.match(await page.locator('.result-score').innerText(),/8\s*\/ 8/);
  }
  await go('ruta','Tu ruta');
  assert.equal(await page.locator('[data-route=esencial]').getAttribute('aria-pressed'),'true');
  await page.locator('[data-route=completa]').click();
  assert.equal(await page.locator('[data-route=completa]').getAttribute('aria-pressed'),'true');
  await page.reload();
  await page.locator('[data-route=completa]').waitFor();
  assert.equal(await page.locator('[data-route=completa]').getAttribute('aria-pressed'),'true');
  await page.locator('[data-route=esencial]').click();
  // Keep subsequent legacy regression checks isolated from the revised banks.
  await page.locator('[data-action=profiles]').click();
  await page.locator('#nickname').fill('Regresión');
  await page.locator('#profile-form button').click();
  for(const id of ['signos','operar-fracciones','rectas']) {
    await go(`leccion/${id}`,getLesson(id).title);
    assert.equal(await page.locator('.worked-example').count(),4);
    assert.equal(await page.locator('.lab').count(),1);
    assert.ok(await page.locator('main').getByText('¿Qué necesitas recordar?',{exact:true}).count());
    const slider=page.locator('.lab input[type=range]').first();
    const before=await page.locator('.lab-math').innerText();
    await slider.focus();await page.keyboard.press('ArrowRight');
    assert.notEqual(await page.locator('.lab-math').innerText(),before);
    await page.screenshot({path:path.join(artifacts,`${id}-desktop.png`),fullPage:true});
  }
  for(const id of ['fracciones-complejas','ecuaciones-fracciones','indeterminaciones','derivadas']){
    await go(`leccion/${id}`,getLesson(id).title);
    assert.equal(await page.locator('.math-rendered .katex').count(),1,`local KaTeX: ${id}`);
    assert.equal(await page.locator('.math-fallback').count(),0,`KaTeX fallback used: ${id}`);
  }
  await go('laboratorios','Laboratorios');
  assert.equal(await page.locator('[data-lab]').count(),labIds.length);
  for(const id of labIds) {
    const gallery=page.locator('.lab-gallery').filter({has:page.locator(`[data-lab="${id}"]`)});
    await gallery.locator(':scope > summary').click();
    const lab=page.locator(`[data-lab="${id}"]`),slider=lab.locator('input[type=range]').first();
    const before=await lab.locator('.lab-math').innerText();
    await slider.focus();await page.keyboard.press('ArrowRight');
    assert.notEqual(await lab.locator('.lab-math').innerText(),before,`interactive ${id}`);
    assert.ok(await lab.locator('svg[role=img][aria-label]').count());
    await gallery.locator(':scope > summary').click();
  }
  await go('ejercicios/signos','Comprueba');
  await page.locator('input[name=answer][value="1"]').check();
  await page.locator('#answer-form button[type=submit]').click();
  await page.locator('[data-action=next-question]').click();
  await page.locator('#answer').fill('0/0');
  await page.locator('#answer-form button[type=submit]').click();
  assert.ok((await page.locator('#quiz-feedback').innerText()).includes('denominador'));
  await page.locator('[data-action=hint]').click();
  await page.locator('[data-action=hint]').click();
  assert.equal(await page.locator('.notice ol li').count(),2);
  await page.reload();
  await page.locator('#answer').waitFor();
  assert.ok((await page.locator('main').innerText()).includes('Retomaste tu sesión'));
  assert.equal(await page.locator('.notice ol li').count(),2);
  await page.locator('#answer').fill('5');
  await page.locator('#answer-form button[type=submit]').click();
  await page.locator('[data-action=next-question]').click();
  for(const q of getLesson('signos').questions.slice(2)) {
    if(q.type==='choice') await page.locator(`input[name=answer][value="${q.answer}"]`).check();
    else await page.locator('#answer').fill(String(q.answer));
    await page.locator('#answer-form button[type=submit]').click();
    await page.locator('[data-action=next-question]').click();
  }
  assert.ok((await page.locator('main').innerText()).includes('Dominio inicial'));
  const profile=await page.evaluate(()=>{const d=JSON.parse(localStorage.getItem('paso-a-calculo:v1'));return d.profiles.find(p=>p.id===d.active);});
  assert.equal(profile.attempts.length,12);
  assert.equal(profile.attempts[1].correct,false);
  assert.equal(profile.attempts[1].solved,true);
  assert.equal(profile.quizState,null);
  await go('ejercicios/intervalos','Comprueba');
  for(let i=0;i<12;i++) {
    await page.locator('[data-action=show-solution]').click();
    await page.locator('[data-action=next-question]').click();
  }
  assert.ok((await page.locator('main').innerText()).includes('En práctica'));
  // A revealing solution is accompanied evidence, never autonomous mastery.
  await go('diagnostico','Tu punto');
  for(let i=0;i<16;i++){
    await page.locator('[data-action=skip]').click();
    await page.locator('[data-action=next-question]').click();
  }
  await go('ruta','Tu ruta');
  assert.ok((await page.locator('main').innerText()).includes('recuperación aritmética'));
  await go('progreso','Mira todo');
  const downloadPromise=page.waitForEvent('download');
  await page.locator('[data-action=export]').click();
  const download=await downloadPromise;
  await download.saveAs(path.join(artifacts,'paso-a-calculo-progreso-test.json'));
  const beforeImport=await page.evaluate(()=>JSON.parse(localStorage.getItem('paso-a-calculo:v1')).profiles.length);
  await page.locator('#import-file').setInputFiles(path.join(artifacts,'paso-a-calculo-progreso-test.json'));
  await page.waitForFunction(count=>JSON.parse(localStorage.getItem('paso-a-calculo:v1')).profiles.length===count*2,beforeImport);
  await page.locator('[data-action=profiles]').click();
  await page.locator('#nickname').fill('Amiga <script>');
  await page.locator('#profile-form button').click();
  assert.equal(await page.locator('.profile-name').innerText(),'Amiga <script>');
  assert.equal(await page.evaluate(()=>{const d=JSON.parse(localStorage.getItem('paso-a-calculo:v1'));return d.profiles.find(p=>p.id===d.active).attempts.length;}),0);
  for(const width of [390,320]) {
    await page.setViewportSize({width,height:844});
    for(const [route,title] of [['inicio','¡Hola'],['lecciones','Una base fuerte'],['progreso','Mira todo'],
      ['talleres','Talleres'],['taller/aritmetica','Taller de'],['evaluacion/funciones','Evaluación'],
      ['ejercicios/posicional','Comprueba'],['laboratorios','Laboratorios'],['ruta','Tu ruta'],
      ...Object.keys(revisedLessons).map(id=>[`leccion/${id}`,getLesson(id).title]),
      ...['signos','operar-fracciones','rectas'].map(id=>[`leccion/${id}`,getLesson(id).title])]) {
      await go(route,title);await noOverflow(`${width}:${route}`);
      if(route.startsWith('leccion/')) await checkMath(getLesson(route.split('/')[1]));
    }
    await page.screenshot({path:path.join(artifacts,`rectas-${width}.png`),fullPage:true});
    await page.locator('[data-action=menu]').click();
    await page.locator('.nav-item[href="#/talleres"]').click();
    await page.waitForFunction(()=>document.querySelector('main h1')?.textContent.includes('Talleres'));
    assert.equal(await page.locator('#sidebar').evaluate(el=>el.classList.contains('open')),false);
  }
  assert.deepEqual(failures,[]);
  console.log(`PASS browser: ${lessons.length} lessons (540 questions), 192 workshop exercises, diagnosis to delayed consolidation, cumulative assessments, ${labIds.length} labs, keyboard, persistence, export/import, profiles, links, local KaTeX, mobile 390/320 and subdirectory hosting.`);
  console.log(`Artifacts: ${artifacts}`);
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
