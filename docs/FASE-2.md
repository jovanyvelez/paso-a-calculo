# Segunda fase · primera entrega revisada

Fecha: 2026-12-03. Esta entrega profundiza **19 de las 42 lecciones pendientes**.
No declara revisadas las otras 23 ni mide el éxito por aumentar el banco.
Se mantienen las 45 lecciones y 540 preguntas; se sustituyen 228 preguntas
paramétricas por tareas escritas individualmente.

## Alcance y estado por módulo

| Módulo | Revisión de esta entrega | Situación |
| --- | --- | --- |
| 0. Recuperación | 3 de 3 lecciones | Revisión interna de contenido y funcionamiento; falta observación con estudiantes |
| 1. Aritmética | 4 lecciones más la referencia de signos conservada | Todas las lecciones del módulo tienen ahora desarrollo individual |
| 2. Fracciones | Se conserva la referencia de operaciones | Las otras 4 siguen pendientes |
| 3. Potencias y radicales | 5 de 5 lecciones | Desarrollo individual, incluidas operaciones y restricciones |
| 4. Álgebra | 4 de 4 lecciones | Desarrollo individual de polinomios, factores y cocientes |
| 5. Ecuaciones | Sin revisión editorial nueva | 5 pendientes |
| 6. Funciones | Dominio, composición y logaritmos; referencia de pendiente conservada | 6 pendientes; no se declara revisado todo el módulo |
| 7. Trigonometría | Sin revisión editorial nueva | 4 pendientes |
| 8. Cálculo | Sin revisión editorial nueva | 4 pendientes |

“Revisión interna” significa revisar el significado, las operaciones, restricciones,
ejemplos y relación con objetivos. **No significa aceptación final ni garantía
de aprendizaje autónomo**, que requiere prueba con estudiantes y revisión externa.

## Qué cambió en cada lección revisada

| Lección | Núcleo de la revisión individual |
| --- | --- |
| posicional | Cifra frente a cantidad; ceros con funciones distintas; igualdad de unidades; estimación frente a redondeo final |
| sumar-restar | Llevadas como reagrupación; préstamos a través de cero; alineación decimal; compensación mental y cambio |
| multiplicar-dividir | Reconstrucción de tablas; productos parciales; división con residuo; decimales, contexto y división por cero |
| conjuntos | Inclusión de conjuntos; orden frente a magnitud; distancia; densidad y decimales aproximados |
| orden | Interpretación de agrupaciones; empates de prioridad; barra de fracción; caminos equivalentes y no asociatividad de división |
| estimar | Definición de primo y caso del 1; explicación de criterios; MCD en paquetes; estimación y cotas |
| mcm | Ciclos y primer encuentro positivo; exponentes máximos frente a mínimos; denominador común no necesariamente mínimo; herramienta según contexto |
| exponentes | Base y agrupación del signo; contar factores; justificar cero e inversos; modelos de crecimiento |
| raices | Raíz principal frente a ecuación; extracción y suma de radicales; dominio y valor absoluto; geometría y estimación |
| exponentes-racionales | Definición mediante inversas; orden raíz/potencia; denominador reducido y bases negativas; escala volumen/área |
| conjugadas | Operaciones con radicales; identidad de conjugadas; racionalizar como multiplicar por uno; nuevas exclusiones introducidas |
| cientifica | Escala, normalización, productos/cocientes, suma con escala común y precisión de mediciones |
| expresiones | Traducción con unidades; evaluación con negativos; suma/resta de polinomios; identidad frente a coincidencia puntual |
| distributiva | Grupos/áreas; cuatro productos; cuadrados y conjugadas; elección de forma según la tarea |
| factorizar | Factor común; estructuras distintas; coeficiente principal no unitario; raíces y geometría |
| racionales-algebra | Factores frente a sumandos; suma/resta; divisor racional no nulo; ecuaciones y dominios originales |
| dominio | Raíces frente a denominadores; intersección; rango con extremos; ventana gráfica y contexto discreto |
| composicion | Cadena de entradas/salidas; bloques completos; dominio en dos etapas; orden de descuento y envío |
| logaritmos | Exponente frente a cociente; propiedades deducidas; candidatos extraños al combinar argumentos; escalas y bases menores que 1 |

Cada una tiene cuatro ejemplos con planteamiento, estrategia, pasos y
comprobación, y doce tareas distribuidas en cuatro objetivos. No se rellenó
un generador cambiando números. Los ayudantes de `content/phase2/schema.js`
solo empaquetan campos: no producen explicaciones, ejemplos ni preguntas.

Se añadieron dos exploraciones específicas de recuperación: llevadas como
reagrupación de decenas/unidades y grupos iguales con su división inversa.
Sustituyen en esas dos lecciones representaciones menos relacionadas con sus
objetivos, sin eliminar los 21 laboratorios anteriores. Hay 23 en total.

## Alineación de dominio y objetivos

Cada pregunta revisada identifica un objetivo mediante `objectiveIds`. Cada
objetivo tiene tres oportunidades de evidencia, con habilidades diferentes.
Además de los criterios anteriores, se requieren **dos respuestas autónomas
por objetivo**. Ocho respuestas concentradas en objetivos anteriores no bastan.

El repaso posterior toma una pregunta de cada objetivo. Se conserva la regla
de espaciado y se mantiene la posibilidad de volver a acreditar tras usar ayuda.
No se confunde:

- carga aritmética (`arithmeticLoad`: baja o moderada);
- habilidad cognitiva (`skill`: interpretación, comparación, inverso, error,
  justificación, procedimiento, contexto o transferencia).

Una excepción de dominio puede ser conceptualmente exigente con números muy
pequeños; una multiplicación de dos cifras puede exigir más cálculo sin aportar
una idea conceptual nueva.

## Compatibilidad de evidencia

Las preguntas revisadas usan ids `leccion:p2:índice`. El historial anterior
permanece almacenado, exportable y visible en su recuento, pero una respuesta
de una familia antigua no acredita automáticamente los objetivos ampliados.
La interfaz explica la diferencia y muestra la cobertura de cada objetivo.

La política se obtiene del banco actual, no de etiquetas de objetivo importadas
desde un archivo. Para las tres referencias y las lecciones aún no revisadas
se conserva el criterio de la fase anterior.

No reordenar o cambiar sustancialmente una pregunta publicada conservando su id.
Una edición incompatible futura debe usar una revisión nueva y documentar su
relación con el historial. Si cambió un banco durante un cuestionario pendiente,
la sesión se inicia con preguntas actuales; los intentos contestados no se borran.

## Ruta esencial

`content/study-paths.js` define 25 lecciones prioritarias y 3 de recuperación
condicional, organizadas en etapas, no semanas. Sus prerrequisitos están incluidos
y aparecen antes de utilizarlos. Los contenidos complementarios no se ocultan
ni se califican de innecesarios: deben añadirse según el programa universitario.

La elección “esencial/completa” se guarda por perfil y se respeta en la
recomendación de siguiente lección. Exponenciales, logaritmos y trigonometría
pueden ser obligatorios en una carrera aunque no sean parte del núcleo mínimo.

## Revisión matemática realizada

- Se revisaron las respuestas de las 228 tareas reescritas (las numéricas además
  con fixtures independientes; las conceptuales por lectura).
- Se revisaron las cuatro soluciones modelo de cada una de las 19 lecciones.
- Se verificaron las condiciones de exponentes cero/negativos/racionales,
  raíces pares/impares, conjugadas y denominadores.
- Se hizo explícito que racionalizar `1/(√x+1)` mediante la conjugada introduce
  una excepción en x=1 que no tenía la expresión original.
- Se conservaron condiciones originales al dividir por fracciones algebraicas,
  componer recíprocos y combinar logaritmos.
- Se comprobaron ejemplos con candidata excluida, como la ecuación racional
  simplificada en un hueco o el valor −2 en dos logaritmos separados.
- No se afirma que las pruebas de estructura demuestren por sí solas toda la
  corrección del lenguaje natural ni que el banco mida transferencia real.

## Pendiente

Completar las 23 revisiones individuales listadas en `REVISION-POR-LECCION.md`,
empezando por fracciones y ecuaciones para cerrar los eslabones aún débiles de
la ruta esencial. Después, las seis funciones restantes, trigonometría y cálculo.
Revisar las tres referencias existentes con los mismos objetivos etiquetados
cuando se haga una nueva edición explícita de sus evidencias.

Faltan también prueba con estudiantes, lector de pantalla, impresión física y
revisión externa. Las respuestas simbólicas libres siguen fuera del alcance.
