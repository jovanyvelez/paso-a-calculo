export const essentialStages = [
  { title:'Recuperación aritmética si la necesitas', conditional:true,
    note:'Empieza por la primera operación que no puedes explicar o comprobar en papel.',
    ids:['posicional','sumar-restar','multiplicar-dividir'] },
  { title:'Semana 1 · Números y operaciones', hours:[8,11],
    note:'Incluye el diagnóstico y la recuperación que indique. Comprueba una resta con una suma y una división con un producto antes de pasar a fracciones.',
    ids:['conjuntos','signos','orden','estimar','mcm'] },
  { title:'Semana 2 · Fracciones, potencias y raíces', hours:[8,11],
    note:'Dibuja una unidad común para sumar partes. Antes de dividir una fracción compleja, encierra cada bloque y comprueba el divisor.',
    ids:['fracciones-base','comparar-fracciones','operar-fracciones','fracciones-complejas','exponentes','raices'] },
  { title:'Semana 3 · Álgebra y ecuaciones', hours:[8,11],
    note:'Expande para verificar una factorización. Escribe qué operación haces a ambos miembros y comprueba las soluciones en la ecuación original.',
    ids:['expresiones','distributiva','factorizar','racionales-algebra','lineales','ecuaciones-fracciones','cuadraticas'] },
  { title:'Semana 4 · Funciones y gráficas', hours:[8,11],
    note:'Pasa de una tabla a una gráfica; explica qué entradas se admiten y qué dice la pendiente en las unidades del problema.',
    ids:['despejes','intervalos','coordenadas','funcion','dominio','rectas','tramos'] },
  { title:'Semana 5 · Consolidación y conexión con cálculo', hours:[8,11],
    note:'Vuelve a los fundamentos al día siguiente y varios días después. Si puedes explicarlos y aplicarlos sin ayuda, conecta dominio con composición y pendiente con límite; también puedes dedicar toda la semana a recuperar bases.',
    ids:['composicion','limites'] },
];
export const essentialIds = essentialStages.filter(stage=>!stage.conditional).flatMap(stage=>stage.ids);
export const recoveryIds = essentialStages.find(stage=>stage.conditional).ids;
export const recommendedIds = ['exponentes-racionales','transformaciones','inversas','exponenciales','logaritmos','triangulos','radianes','laterales','indeterminaciones','derivadas'];
export function priorityOf(id) {
  if(recoveryIds.includes(id)) return 'Fundamental si necesitas recuperación';
  if(essentialIds.includes(id)) return 'Fundamental';
  if(recommendedIds.includes(id)) return 'Recomendado';
  return 'Complementario';
}
