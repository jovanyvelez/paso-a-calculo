// Editorial priorities, not an estimate that every student finishes in a month.
export const essentialStages = [
  { title:'Recuperación si la necesitas', conditional:true, note:'Haz el diagnóstico. Si una operación no se entiende, reconstruye aquí su significado y su algoritmo.',
    ids:['posicional','sumar-restar','multiplicar-dividir'] },
  { title:'1. Leer y ordenar números', note:'Antes de álgebra: signos, agrupación y factores.',
    ids:['conjuntos','signos','orden','estimar','mcm'] },
  { title:'2. Trabajar con partes y escalas', note:'No memorices reglas sin reconocer la unidad que se conserva. Exponentes racionales exige la base positiva y las restricciones de raíz.',
    ids:['fracciones-base','comparar-fracciones','operar-fracciones','porcentajes','exponentes','raices','exponentes-racionales'] },
  { title:'3. Expresar, transformar y resolver', note:'Justifica las equivalencias y comprueba restricciones. Ecuaciones con fracciones y cuadráticas son esenciales, no complementos opcionales.',
    ids:['expresiones','distributiva','factorizar','racionales-algebra','lineales','ecuaciones-fracciones','cuadraticas','despejes','intervalos'] },
  { title:'4. Interpretar relaciones', note:'La lectura de funciones y gráficas es prioritaria para cálculo. Composición enlaza procesos y dominios.',
    ids:['coordenadas','funcion','dominio','rectas','composicion','tramos'] },
  { title:'5. Un puente, no un curso de cálculo', note:'Solo después de las bases, explora tendencia y tasa instantánea.',
    ids:['limites','derivadas'] },
];
export const essentialIds = essentialStages.filter(s=>!s.conditional).flatMap(s=>s.ids);
export const recoveryIds = essentialStages.filter(s=>s.conditional).flatMap(s=>s.ids);
export function priorityOf(id) {
  return recoveryIds.includes(id)?'Recuperación según diagnóstico':
    essentialIds.includes(id)?'Ruta esencial':'Complementario según tu programa';
}
