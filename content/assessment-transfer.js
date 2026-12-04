// Reserved for cumulative assessments; these items do not enter lesson mastery.
import { C } from './phase2/schema.js';

const items = [
  ['fundamentos','posicional','Dos sensores registran 0,72 m y 7,2 cm. ¿Qué comparación respeta las unidades?',
    ['El primero registra diez veces lo del segundo.','Registran lo mismo porque ambos tienen 7 y 2.','El segundo registra diez veces lo del primero.'],
    '0,72 m son 72 cm; 72/7,2 = 10. Compara en una sola unidad antes de dividir.','Expresa las dos medidas en centímetros.'],
  ['aritmetica','signos','El saldo baja 8 cada día durante 3 días y luego sube 5 en total. Termina en −12. ¿Cuál era el saldo inicial?',
    ['7','−31','17'],'El cambio neto es 3(−8)+5=−19. Para deshacer esa bajada, suma 19 a −12: el saldo inicial era 7.','Distingue el saldo inicial del cambio neto.'],
  ['fracciones','fracciones-complejas','Una máquina llena 3/4 de un depósito en 1/2 hora. Al mismo ritmo, ¿cuántos depósitos llenaría en una hora si se sustituyen al llenarse?',
    ['3/2','3/8','2/3'],'En una hora hay dos medias horas: 2×3/4=3/2. El cociente es cantidad dividida por tiempo, no su inverso.','Identifica las unidades de numerador y divisor.'],
  ['potencias','raices','Una foto cuadrada se amplía hasta que su área es nueve veces la original. ¿Qué pasó con la longitud de cada lado?',
    ['Se triplicó.','Se multiplicó por nueve.','Se multiplicó por 81.'],'El área cambia por el cuadrado del factor del lado. Como el lado es positivo, su factor es √9=3.','Si el lado se multiplica por k, escribe el área nueva en función de k.'],
  ['algebra','factorizar','A un terreno cuadrado de lado x metros se le quita una esquina cuadrada de lado 4, con x>4. ¿Qué par de lados forma un rectángulo de igual área?',
    ['x−4 y x+4','x−4 y x−4','x y x−4'],'El área restante es x²−16. Al expandir (x−4)(x+4), los términos cruzados se anulan y queda x²−16.','Resta las áreas completas antes de buscar un producto equivalente.'],
  ['ecuaciones','ecuaciones-fracciones','Una ruta consiste en dos tramos de igual longitud. En el primero caminas a 3 km/h y en el segundo a 6 km/h. Si tardas una hora, ¿cuánto mide cada tramo?',
    ['2 km','4,5 km','3 km'],'Con d como longitud de un tramo, el tiempo total es d/3+d/6=1. Multiplicar por 6 da 3d=6; 2/3+2/6=1 comprueba.','Escribe un tiempo por tramo como distancia dividida por velocidad.'],
  ['funciones','rectas','El volumen en un tanque sigue una recta: a los 2 min hay 18 L y a los 5 min hay 9 L. Si continúa así, ¿cuándo llega a 0 L?',
    ['A los 8 min desde el inicio.','A los 3 min desde el inicio.','A los 14 min desde el inicio.'],'Se pierden 9 L en 3 min, a 3 L/min. A los 5 min quedan 9 L; faltan otros 3 min.','Calcula la tasa usando las diferencias entre las dos mediciones.'],
  ['trigonometria','radianes','Dos ruedas de radios 10 cm y 20 cm giran el mismo ángulo de 3/2 rad. ¿Cuánto arco recorre un punto del borde de la rueda mayor?',
    ['30 cm','15 cm','El mismo arco que en la menor.'],'El arco mide radio por ángulo en radianes: 20×3/2=30 cm. Igual giro con radio doble da arco doble.','Relaciona la medida del arco con el radio, sin convertir a grados.'],
  ['calculo','indeterminaciones','Un sensor calcula (t²−16)/(t−4) para t≠4 y muestra 10 exactamente en t=4. ¿Qué describe su gráfica cerca de 4?',
    ['Tiende a 8 y el valor mostrado en 4 es 10.','Tiende a 10 porque ese es el dato en 4.','No tiene límite porque el cociente da 0/0 al sustituir.'],
    'La fórmula coincide con t+4 a ambos lados de 4. El límite es 8 y el dato aislado 10 hace que la función no sea continua allí.','Separa lo que pasa cerca del punto de lo que pasa exactamente en él.'],
];

export const assessmentTransfer = items.map(([moduleId,lessonId,prompt,options,explanation,hint])=>({
  ...C(null,'transferencia',prompt,options,0,explanation,[
    'Representa las cantidades y anota qué se pide antes de elegir.',hint,
    'Comprueba si la opción que elegiste satisface todas las condiciones del problema.',
  ]),
  id:`${moduleId}:transferencia:1`, moduleId, lessonId, reserved:true, cognitiveDemand:'Transferencia',
}));
