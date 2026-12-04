import { escapeHTML as e } from './ui.js';

const control = (key, label, min, max, value, step = 1) => ({ key, label, min, max, value, step });
const defs = {
  reagrupar: ['La llevada conserva la cantidad', 'Ver cómo diez unidades se convierten en una decena al sumar.', [control('a','Primera cantidad',10,59,28),control('b','Segunda cantidad',10,39,17)], '¿De dónde sale la decena adicional cuando las unidades suman diez o más?', 'Reagrupar cambia la representación: diez unidades pasan a una decena; no se añade una cantidad nueva.'],
  grupos: ['Contar grupos y deshacer el reparto', 'Relacionar producto, suma repetida y división.', [control('g','Número de grupos',1,6,4),control('n','Objetos en cada grupo',1,8,3)], 'Predice el total. Si se reparte entre todos los grupos, ¿cuántos objetos recibe cada uno?', 'Multiplicar reúne grupos iguales; dividir el total entre el número de grupos recupera lo que había en cada uno.'],
  posicional: ['El mismo dígito, otro valor', 'Relacionar posición, cantidad y escritura decimal.', [control('x','Décimas',0,20,5)], '¿Cuántas centésimas equivalen a cada décima?', 'Cambiar la partición cambia el número de partes, no la cantidad representada.'],
  recta: ['La recta como mapa', 'Distinguir posición, orden y distancia.', [control('x','Posición',-10,10,-3)], '¿Qué cambia al pasar al lado opuesto del cero? ¿Qué distancia se conserva?', 'El signo indica lado; el valor absoluto indica distancia al cero.'],
  negativos: ['Moverse con números negativos', 'Interpretar la suma como desplazamiento.', [control('a','Punto de partida',-5,5,-3),control('b','Desplazamiento',-5,5,4)], 'Predice el resultado antes de mover el segundo control. ¿Sumar un negativo lleva hacia dónde?', 'La suma desplaza; no usa la regla de signos de la multiplicación.'],
  fracciones: ['Un todo, varios cortes', 'Conservar la cantidad al construir equivalencias.', [control('n','Partes tomadas',0,6,2),control('k','Factor de subdivisión',1,4,2)], 'Duplica la subdivisión. ¿Cambia la longitud coloreada o solo el número de partes?', 'Multiplicar numerador y denominador por el mismo factor no cambia la fracción.'],
  'suma-fracciones': ['Sumar partes del mismo tamaño', 'Visualizar por qué se necesita denominador común.', [control('a','Numerador en medios',0,2,1),control('b','Numerador en tercios',0,3,1)], '¿Por qué no podemos sumar directamente los números de piezas de distinto tamaño?', 'Medios y tercios se expresan en sextos: la unidad pequeña común permite contar.'],
  potencias: ['Del lado al área y de vuelta', 'Conectar cuadrado, potencia y raíz principal.', [control('x','Longitud del lado',1,8,3)], 'Si duplicas el lado, ¿el área se duplica o se cuadruplica?', 'El área es lado×lado; la raíz principal recupera la longitud no negativa.'],
  areas: ['Distribuir y factorizar áreas', 'Explicar distributiva y cuadrado de un binomio.', [control('a','Primer ancho / lado a',1,6,3),control('b','Segundo ancho / lado b',1,6,2)], 'Localiza las dos zonas ab. ¿Por qué (a+b)² necesita el término 2ab?', 'El área total puede sumarse por regiones o calcularse como producto: ambas representaciones coinciden.'],
  balanza: ['Mantener el equilibrio', 'Deshacer operaciones sin alterar una igualdad.', [control('x','Valor escondido en la bolsa x',1,6,3),control('r','Cantidad quitada a ambos lados',0,6,0)], 'Compara ambos miembros antes y después de quitar lo mismo. ¿Cómo dejarías solas las tres bolsas?', 'Aplicar la misma operación reversible a ambos miembros conserva el equilibrio.'],
  intervalos: ['Extremos abiertos y cerrados', 'Relacionar desigualdad e intervalo.', [control('a','Extremo izquierdo',-5,0,-2),control('b','Extremo derecho',1,5,3),control('c','Incluir extremo derecho: 0 no, 1 sí',0,1,0)], '¿El extremo derecho pertenece cuando el círculo está vacío? ¿Y los puntos intermedios?', 'La notación distingue pertenencia de extremos; el segmento contiene todos los reales intermedios.'],
  coordenadas: ['Localizar un par ordenado', 'Conectar coordenadas y posición en el plano.', [control('x','Coordenada horizontal x',-5,5,2),control('y','Coordenada vertical y',-5,5,3)], 'Intercambia mentalmente x e y. ¿Dónde quedaría el nuevo punto?', 'El orden de las coordenadas importa: primero horizontal, después vertical.'],
  funciones: ['Tabla, fórmula y gráfica', 'Ver cómo una entrada produce una salida.', [control('x','Entrada x',-4,4,2)], '¿Pueden dos entradas distintas producir la misma salida? Prueba x y −x.', 'En f(x)=x² cada entrada tiene una sola salida, aunque dos entradas puedan compartirla.'],
  pendiente: ['Subida sobre avance', 'Interpretar una pendiente y sus unidades.', [control('m','Pendiente m',-3,3,2,.5),control('b','Salida inicial b',-3,3,1)], 'Mueve b sin cambiar m: ¿qué se conserva? ¿Qué pasa cuando m es negativo?', 'm mide cambio vertical por unidad horizontal; b desplaza la recta sin cambiar esa tasa.'],
  parabola: ['Mover una parábola', 'Leer vértice, apertura y rango.', [control('h','Desplazamiento horizontal h',-3,3,1),control('k','Desplazamiento vertical k',-3,3,0),control('a','Apertura a (0 da una constante)',-2,2,1,.5)], '¿Dónde se hace cero x−h? ¿Cuál es el mínimo si a>0? Si a=0, ¿sigue siendo parábola?', 'En a(x−h)²+k el vértice es (h,k) solo si a≠0; con a=0 la función es constante.'],
  dominio: ['Entradas permitidas y salidas alcanzadas', 'Distinguir dominio y rango de una raíz trasladada.', [control('a','Inicio del dominio a',-3,3,1),control('k','Inicio del rango k',-2,2,0)], '¿Puedes usar una entrada menor que a? ¿Cuál es la primera salida alcanzada?', 'Para √(x−a)+k, dominio [a,∞) y rango [k,∞).'],
  tramos: ['Acercarse desde cada lado', 'Interpretar reglas, saltos y límites laterales.', [control('l','Salida del tramo x<0',-3,3,1),control('r','Salida del tramo x≥0',-3,3,2)], 'Iguala las dos alturas. ¿Cuándo existe el límite bilateral? ¿Qué tramo define f(0)?', 'Los límites laterales deben coincidir; el punto lleno indica el valor de la función en el corte.'],
  exponencial: ['Sumar o multiplicar el crecimiento', 'Reconocer una razón constante en una exponencial.', [control('b','Base positiva distinta de 1',1.5,3,2,.5)], 'Compara f(0), f(1), f(2). ¿Se conserva la diferencia o la razón?', 'bˣ multiplica la salida por b al aumentar la entrada en una unidad; no es una recta.'],
  triangulo: ['Cambiar escala sin cambiar ángulo', 'Conservar seno, coseno y tangente en triángulos semejantes.', [control('s','Factor de escala',1,5,1)], '¿Por qué la hipotenusa cambia, pero 3s/(5s) no?', 'Los cocientes de lados se conservan al multiplicar todas las longitudes por el mismo factor.'],
  circulo: ['Del ángulo a las coordenadas', 'Conectar grados, radianes y signos trigonométricos.', [control('t','Ángulo en grados',0,360,60,15)], 'Predice el signo de seno y coseno antes de pasar a otro cuadrante.', 'El coseno es la coordenada horizontal; el seno, la vertical. El radio sigue midiendo 1.'],
  ondas: ['La altura se vuelve onda', 'Leer amplitud y periodicidad del seno.', [control('a','Amplitud',1,3,1),control('t','Ángulo en grados',0,360,90,15)], 'Después de una vuelta, ¿qué altura regresa? ¿Cambiar la amplitud cambia el período?', 'Una vuelta corresponde a 2π radianes; la amplitud modifica alturas, no la duración del ciclo.'],
  limite: ['Un hueco no borra la tendencia', 'Distinguir límite y valor puntual.', [control('h','Distancia positiva al punto x=2',.01,1,.5,.01)], 'Observa x=2−h y x=2+h. ¿Hacia dónde van las dos salidas aunque f(2) no exista?', 'En (x²−4)/(x−2), el límite en 2 es 4. La expresión original sigue sin estar definida en 2.'],
  tangente: ['De secante a tangente', 'Distinguir función, derivada y valor de la derivada.', [control('a','Punto a',-2,2,1,.5),control('h','Separación h positiva',.02,2,1,.02)], 'Predice la pendiente cuando h se reduce. ¿Es f(a) igual a f′(a)?', 'Para f(x)=x², la secante tiene pendiente 2a+h; al tender h a 0 se aproxima a f′(a)=2a.'],
};
export const labIds = Object.keys(defs);
const fmt = value => Number(value.toFixed(4)).toLocaleString('es', { maximumFractionDigits: 4 });
const svg = (body, label) => `<svg viewBox="0 0 440 260" role="img" aria-label="${e(label)}">${body}</svg>`;
const line = (x1,y1,x2,y2,color='#829775',extra='') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2" ${extra}/>`;
const text = (x,y,value) => `<text x="${x}" y="${y}" fill="#243d34" font-size="12" text-anchor="middle">${e(value)}</text>`;
const dot = (x,y,filled=true) => `<circle cx="${x}" cy="${y}" r="5" fill="${filled?'#234d40':'white'}" stroke="#234d40" stroke-width="2"/>`;
const xp = x => 220+32*x, yp = y => 130-19*y;
export function graphSVG(fn, { point, extra = '', label = 'Gráfica en el plano cartesiano' } = {}) {
  let body = '';
  for (let i=-6;i<=6;i++) {
    body += line(xp(i),yp(-6),xp(i),yp(6),'#e4e8dd') + line(xp(-6),yp(i),xp(6),yp(i),'#e4e8dd');
    if (i && i%2===0) body += text(xp(i),145,i)+text(207,yp(i)+4,i);
  }
  body += line(20,yp(0),425,yp(0),'#74866a')+line(xp(0),12,xp(0),245,'#74866a')+text(425,146,'x')+text(234,15,'y');
  let d='', open=false;
  for(let i=0;i<=240;i++) {
    const x=-6+12*i/240, y=fn(x);
    if(!Number.isFinite(y) || Math.abs(y)>6) { open=false; continue; }
    d+=`${open?'L':'M'}${xp(x).toFixed(2)},${yp(y).toFixed(2)} `; open=true;
  }
  body+=`<path d="${d}" fill="none" stroke="#234d40" stroke-width="2.6"/>`+extra;
  if(point) body+=dot(xp(point[0]),yp(point[1]));
  return svg(body,label);
}
function numberLine(a,b) {
  let body=line(25,130,415,130);
  for(let i=-10;i<=10;i++) body+=line(220+i*18,125,220+i*18,135)+text(220+i*18,155,i);
  body+=dot(220+18*a,130);
  if(b!==undefined) body+=line(220+18*a,110,220+18*b,110,'#b87550')+dot(220+18*b,110);
  return svg(body,'Recta numérica de −10 a 10, con las posiciones seleccionadas.');
}
function bar(parts,taken,y) {
  let out='';
  for(let i=0;i<parts;i++) out+=`<rect x="${30+i*370/parts}" y="${y}" width="${370/parts}" height="34" fill="${i<taken?'#8ca76b':'#f4f6ee'}" stroke="white"/>`;
  return out;
}
function output(type,v) {
  let image='', math='', rows=[];
  switch(type) {
    case 'reagrupar': {
      const ones=v.a%10+v.b%10,carry=Math.floor(ones/10),sum=v.a+v.b,tens=Math.floor(sum/10),remaining=sum%10;
      let shapes='';
      for(let i=0;i<tens;i++)shapes+=`<rect x="${45+i*35}" y="55" width="19" height="85" rx="3" fill="#92aa72"/>`;
      for(let i=0;i<remaining;i++)shapes+=dot(55+i*35,185);
      image=svg(shapes+text(220,30,'Cada barra vale 10; cada punto vale 1.')+text(220,230,`${tens} decenas y ${remaining} unidades`),'Representación del resultado con barras de decenas y puntos de unidades.');
      math=`${v.a}+${v.b}=${sum} · unidades: ${v.a%10}+${v.b%10}=${ones}=${carry} decena(s)+${ones%10} unidades · decenas: ${Math.floor(v.a/10)}+${Math.floor(v.b/10)}+${carry}=${tens}`;
      rows=[['Unidades antes de reagrupar',ones],['Decenas formadas con ellas',carry],['Total conservado',sum]];
      break;
    }
    case 'grupos': {
      let groups='';
      for(let row=0;row<v.g;row++){
        groups+=`<rect x="50" y="${15+row*35}" width="${v.n*35+12}" height="30" rx="7" fill="#eef2e6" stroke="#c6d4b7"/>`;
        for(let column=0;column<v.n;column++)groups+=dot(70+column*35,30+row*35);
      }
      image=svg(groups,`${v.g} grupos de ${v.n} objetos; en total ${v.g*v.n}.`);
      math=`${Array(v.g).fill(v.n).join('+')}=${v.g*v.n} · ${v.g}×${v.n}=${v.g*v.n} · ${v.g*v.n}÷${v.g}=${v.n}`;
      rows=[['Grupos',v.g],['Objetos por grupo',v.n],['Total',v.g*v.n]];
      break;
    }
    case 'posicional':
      image=svg(bar(20,v.x,80)+text(220,145,'La barra completa contiene 2 unidades.')+text(220,165,'Cada pieza representa 1/10 de unidad.'),'Veinte décimas forman dos unidades. Cada pieza coloreada representa una décima.');
      math=`${v.x}/10 = ${v.x*10}/100 = ${fmt(v.x/10)}`; break;
    case 'recta': image=numberLine(v.x); math=`Posición: ${v.x} · distancia al cero: |${v.x}| = ${Math.abs(v.x)}`; break;
    case 'negativos': image=numberLine(v.a,v.a+v.b); math=`${v.a} + (${v.b}) = ${v.a+v.b}`; break;
    case 'fracciones': image=svg(bar(6,v.n,50)+bar(6*v.k,v.n*v.k,130)+text(220,220,'Las dos barras representan el mismo todo.'),'Dos barras de igual longitud y fracciones equivalentes.'); math=`${v.n}/6 = ${v.n*v.k}/${6*v.k} = ${fmt(v.n/6)}`; break;
    case 'suma-fracciones':
      image=svg(bar(12,3*v.a,35)+bar(12,2*v.b,100)+bar(12,3*v.a+2*v.b,180)+
        line(215,30,215,75)+line(215,95,215,140)+line(215,175,215,220)+
        text(220,245,'Cada barra contiene 2 unidades; la marca central vale 1.'),'Tres barras en la misma escala. Cada pieza es un sexto; seis piezas forman una unidad. Las dos primeras son los sumandos y la tercera el total.');
      math=`${v.a}/2 + ${v.b}/3 = ${3*v.a}/6 + ${2*v.b}/6 = ${3*v.a+2*v.b}/6`; break;
    case 'potencias': {
      let squares='';
      for(let i=0;i<v.x;i++)for(let j=0;j<v.x;j++) squares+=`<rect x="${100+i*24}" y="${20+j*24}" width="24" height="24" fill="#dce8bd" stroke="white"/>`;
      image=svg(squares,'Cuadrado dividido en unidades de área.'); math=`Lado ${v.x} · área ${v.x}² = ${v.x*v.x} · √${v.x*v.x} = ${v.x}`; break;
    }
    case 'areas': {
      const a=v.a*15,b=v.b*15;
      image=svg(`<rect x="110" y="20" width="${a}" height="${a}" fill="#a8bd85"/><rect x="${110+a}" y="20" width="${b}" height="${a}" fill="#edb195"/><rect x="110" y="${20+a}" width="${a}" height="${b}" fill="#edb195"/><rect x="${110+a}" y="${20+a}" width="${b}" height="${b}" fill="#d3c3e4"/>`+text(220,235,'Verde: a² · dos corales: ab · violeta: b²'),'Cuatro regiones que forman el cuadrado de a+b.');
      math=`(${v.a}+${v.b})² = ${v.a*v.a}+${v.a*v.b}+${v.a*v.b}+${v.b*v.b} = ${(v.a+v.b)**2}`; break;
    }
    case 'balanza':
      image=svg(line(65,90,375,90)+line(220,90,220,195)+line(180,195,260,195)+text(120,65,`3x + ${5-v.r}`)+text(325,65,`${3*v.x+5-v.r}`)+text(220,235,'Quitamos la misma cantidad de ambos miembros.'),'Balanza horizontal con los dos miembros iguales.');
      math=`x=${v.x}: 3x+5=${3*v.x+5}. Al quitar ${v.r}: ${3*v.x+5-v.r} = ${3*v.x+5-v.r}`; break;
    case 'intervalos':
      image=graphSVG(()=>NaN,{extra:line(xp(v.a),130,xp(v.b),130,'#234d40')+dot(xp(v.a),130)+dot(xp(v.b),130,!!v.c),label:'Intervalo con extremo izquierdo cerrado y derecho configurable.'});
      math=`${v.a} ≤ x ${v.c?'≤':'<'} ${v.b} ↔ [${v.a}, ${v.b}${v.c?']':')'}`; break;
    case 'coordenadas': image=graphSVG(()=>NaN,{point:[v.x,v.y],extra:line(xp(v.x),130,xp(v.x),yp(v.y),'#b87550')+line(220,yp(v.y),xp(v.x),yp(v.y),'#b87550')}); math=`P = (${v.x}, ${v.y})`; break;
    case 'funciones': image=graphSVG(x=>x*x,{point:[v.x,v.x*v.x]}); math=`f(x)=x² · f(${v.x})=${v.x*v.x}`; rows=[-2,-1,0,1,2].map(x=>[x,x*x]); break;
    case 'pendiente': image=graphSVG(x=>v.m*x+v.b); math=`y=${v.m}x+(${v.b}) · Δy/Δx=${v.m} por cada unidad horizontal`; rows=[0,1,2].map(x=>[x,fmt(v.m*x+v.b)]); break;
    case 'parabola': image=graphSVG(x=>v.a*(x-v.h)**2+v.k,{point:[v.h,v.k]}); math=v.a===0?`y=${v.k}: constante, sin vértice único.`:`y=${v.a}(x−(${v.h}))²+(${v.k}) · vértice (${v.h},${v.k}) · rango ${v.a>0?'['+v.k+',∞)':'(−∞,'+v.k+']'}`; break;
    case 'dominio': image=graphSVG(x=>x<v.a?NaN:Math.sqrt(x-v.a)+v.k,{point:[v.a,v.k]}); math=`f(x)=√(x−(${v.a}))+(${v.k}) · D=[${v.a},∞) · R=[${v.k},∞)`; break;
    case 'tramos':
      image=graphSVG(()=>NaN,{extra:line(xp(-6),yp(v.l),xp(0),yp(v.l))+line(xp(0),yp(v.r),xp(6),yp(v.r))+dot(xp(0),yp(v.l),false)+dot(xp(0),yp(v.r)),label:'Función constante por tramos con cambio en cero.'});
      math=`Izquierdo: ${v.l} · derecho: ${v.r} · f(0)=${v.r} · ${v.l===v.r?'continua en 0':'no hay límite bilateral en 0'}`; break;
    case 'exponencial': image=graphSVG(x=>v.b**x); math=`f(x)=${v.b}ˣ · f(x+1)/f(x)=${v.b}`; rows=[-1,0,1,2].map(x=>[x,fmt(v.b**x)]); break;
    case 'triangulo': image=svg(`<path d="M90 190H330V10Z" fill="#e6edd8" stroke="#234d40" stroke-width="2"/>`+text(210,215,4*v.s)+text(350,105,3*v.s)+text(195,85,5*v.s)+text(120,175,'θ'),'Triángulo rectángulo 3-4-5 escalado.'); math=`senθ=${3*v.s}/${5*v.s}=3/5 · cosθ=4/5 · tanθ=3/4`; break;
    case 'circulo': {
      const t=v.t*Math.PI/180,c=Math.cos(t),s=Math.sin(t);
      image=svg(`<circle cx="220" cy="130" r="95" fill="#f3f6eb" stroke="#abbc96"/>`+line(100,130,340,130)+line(220,15,220,245)+line(220,130,220+95*c,130-95*s,'#b87550')+dot(220+95*c,130-95*s)+text(375,145,'cos')+text(240,15,'sen'),'Círculo unitario con radio y punto asociado al ángulo.');
      math=`${v.t}° = ${fmt(v.t/180)}π rad · (cosθ,senθ)=(${fmt(c)},${fmt(s)})`; break;
    }
    case 'ondas': { const t=v.t*Math.PI/180; image=graphSVG(x=>v.a*Math.sin(x),{point:[t,v.a*Math.sin(t)],label:'Gráfica del seno, eje horizontal en radianes.'}); math=`y=${v.a}sen(x) · x=${fmt(t)} rad · y=${fmt(v.a*Math.sin(t))} · período 2π`; break; }
    case 'limite':
      image=graphSVG(x=>x+2,{extra:dot(xp(2),yp(4),false),label:'Recta y=x+2 con un hueco en (2,4).'});
      rows=[[fmt(2-v.h),fmt(4-v.h)],[fmt(2+v.h),fmt(4+v.h)]];
      math=`h=${fmt(v.h)} · f(x)=(x²−4)/(x−2), x≠2 · las salidas se acercan a 4; f(2) no existe`; break;
    case 'tangente': {
      const m=2*v.a+v.h;
      image=graphSVG(x=>x*x,{point:[v.a,v.a*v.a],extra:line(xp(-5),yp(v.a*v.a+m*(-5-v.a)),xp(5),yp(v.a*v.a+m*(5-v.a)),'#b87550')+dot(xp(v.a+v.h),yp((v.a+v.h)**2)),label:'Parábola y secante por dos puntos cercanos; la segunda posición se acerca a la primera.'});
      math=`f(a)=${fmt(v.a*v.a)} · pendiente secante=${fmt(m)} · f′(x)=2x · f′(a)=${fmt(2*v.a)}`;
      rows=[['a',v.a],['h',fmt(v.h)],['Δy/Δx',fmt(m)]]; break;
    }
  }
  return `${image}<p class="lab-math" role="status">${e(math)}</p>${rows.length?`<table class="lab-table"><caption>Valores de la exploración</caption><thead><tr><th scope="col">Entrada / magnitud</th><th scope="col">Salida / valor</th></tr></thead><tbody>${rows.map(row=>`<tr>${row.map(c=>`<td>${e(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:''}<small class="muted">Representación ilustrativa. En las gráficas se muestra solo una ventana del plano; las funciones pueden continuar fuera de ella.</small>`;
}
export function labView(type) {
  const d=defs[type]; if(!d) return '';
  return `<section class="lab card" data-lab="${type}"><div class="eyebrow">EXPLORA ANTES DE FORMALIZAR</div><h2>${d[0]}</h2><p><strong>Objetivo:</strong> ${d[1]}</p><p>Predice primero; después mueve los controles y compara con tu predicción.</p><div class="lab-layout"><div class="lab-controls">${d[2].map(c=>`<label>${c.label}: <output data-output="${c.key}">${c.value}</output><input type="range" aria-label="${c.label}" data-control="${c.key}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}"/></label>`).join('')}</div><div class="lab-output"></div></div><p><strong>Pregúntate:</strong> ${d[3]}</p><details><summary>Contrasta tu conclusión</summary><p>${d[4]}</p></details></section>`;
}
export function mountLabs(root) {
  root.querySelectorAll('[data-lab]').forEach(lab=>{
    const refresh=()=>{
      const values={};
      lab.querySelectorAll('[data-control]').forEach(input=>{
        values[input.dataset.control]=Number(input.value);
        lab.querySelector(`[data-output="${input.dataset.control}"]`).textContent=input.value;
      });
      lab.querySelector('.lab-output').innerHTML=output(lab.dataset.lab,values);
    };
    lab.addEventListener('input',refresh);
    refresh();
  });
}
