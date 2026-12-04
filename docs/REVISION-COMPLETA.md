# Cierre de revisión editorial · segunda fase ampliada

Fecha: 2026-12-03. Alcance: **las 42 lecciones pendientes fueron reescritas
individualmente**, en el orden solicitado. Se conservan las tres referencias
anteriores y la infraestructura. No se añadieron lecciones: siguen siendo 45.

“Revisión interna” significa que se redactaron y comprobaron explicaciones,
ejemplos, restricciones, preguntas y resultados. **No** significa validación con
estudiantes ni aceptación externa por un docente.

## Cobertura final

| Módulo | Lecciones revisadas en esta etapa | Total del módulo |
| --- | --- | --- |
| 0. Recuperación | Revisadas previamente; sin duplicar | 3 |
| 1. Aritmética | Revisadas previamente; sin duplicar | 5 |
| 2. Fracciones | 4 pendientes + referencia conservada | 5 |
| 3. Potencias | Revisadas previamente | 5 |
| 4. Álgebra | Revisadas previamente | 4 |
| 5. Ecuaciones | 5 | 5 |
| 6. Funciones | 6 pendientes + 3 previas + referencia de rectas | 10 |
| 7. Trigonometría | 4 | 4 |
| 8. Cálculo | 4 | 4 |

Ahora hay **45 lecciones con objetivos específicos y cuatro ejemplos propios**,
y **540 tareas de lección**, sin aumentar el número de lecciones. La cifra no se
usa como medida de éxito.

## Revisión individual realizada en esta etapa

### Fracciones
- `fracciones-base`: significado dependiente del entero, fracciones mayores que
  uno, equivalencia como subdivisión y reconstrucción del entero desde una parte.
- `comparar-fracciones`: referencias, mismo todo, decimales exactos/periódicos,
  orden negativo y creación de un valor intermedio.
- `fracciones-complejas`: bloques completos, suma en el divisor, divisor cero y
  razón de unidades.
- `porcentajes`: base, factores de aumento/descuento, inversa, proporcionalidad
  y diferencia entre puntos porcentuales y cambio relativo.

### Ecuaciones
- `lineales`: equilibrio, operaciones reversibles, identidad vs contradicción,
  comprobación y restricción contextual.
- `ecuaciones-fracciones`: multiplicar todos los términos, variable en
  denominador, candidata excluida y modelación de partes.
- `cuadraticas`: producto cero sin perder raíz, derivación de fórmula general,
  discriminante, raíces no enteras y filtro contextual.
- `despejes`: operaciones inversas, divisores no nulos, factor de signo
  desconocido y contexto entero.
- `intervalos`: extremos, infinito, unión/intersección y dominio con hueco.

### Funciones
- `coordenadas`: escalas, dirección, cambios, distancia y datos discretos.
- `funcion`: unicidad, representaciones, evaluación, dominio/rango y círculo.
- `transformaciones`: traslaciones internas/externas, apertura, rango, escala y
  reconstrucción desde un punto.
- `tramos`: selección por extremos, saltos, hueco/asíntota y modelo de tarifa.
- `inversas`: orden inverso, notación, restricción de x² y dominio de la inversa.
- `exponenciales`: razón vs diferencia, exponentes negativos, decaimiento,
  rango y límites del modelo.

### Trigonometría
- `triangulos`: hipotenusa, catetos, semejanza, razón vs longitud y contexto.
- `radianes`: arco/radio, conversión, círculo unitario, cuadrantes y vueltas.
- `identidades`: identidad pitagórica, signo por cuadrante, valores notables y
  dominio de tangente.
- `graficas-trig`: período, amplitud, línea media, asíntotas y modelos.

### Cálculo
- `limites`: tendencia vs valor, continuidad, laterales, tablas no concluyentes.
- `laterales`: lados, valor, continuidad, tipos de discontinuidad y extremos.
- `indeterminaciones`: 0/0, factorización con dominio, conjugadas y contraejemplo.
- `derivadas`: tasa media, secante/tangente, tres objetos distintos, unidades,
  valor absoluto no derivable y contexto físico.

Cada lección tiene cuatro objetivos, cuatro ejemplos con estrategia/verificación
y doce tareas. La distribución no es numérica: incluye interpretación,
justificación, comparación, inverso, error, procedimiento, transferencia y
contexto. La carga numérica se registra aparte de la habilidad.

## Desarrollo en papel

Cada una de las 45 lecciones tiene ahora una tarea de papel con:

- enunciado;
- espacio visual para resolver;
- desarrollo orientador desplegable;
- criterios de autocomprobación.

La tarea se resuelve antes de abrir el desarrollo. Los criterios no otorgan una
calificación automática ni sustituyen la revisión.

## KaTeX local

Se instaló **KaTeX 0.19.1** desde el paquete oficial en
`assets/vendor/katex/dist/`, incluidas CSS, JavaScript y fuentes. No se usa CDN.

Piloto aplicado a cuatro expresiones donde la notación lineal era ambigua:
fracción compleja, ecuación con denominadores, límite con conjugada y derivada
como cociente incremental. Solo contenido autorado por el equipo usa TeX.
El texto del usuario nunca llega al renderizador. Si KaTeX no está disponible,
se muestra el código TeX escapado legible, no HTML arbitrario.

Licencia MIT incluida en `assets/vendor/katex/LICENSE`. Coste observado:
aproximadamente 1,5 MB de distribución local tras retirar archivos no usados,
incluida 1,2 MB de fuentes.
No se extendió a todas las expresiones. No se probaron aún lector de pantalla,
Safari ni copiar/pegar de fórmulas.

## Ruta esencial actualizada

Se añadieron como prioritarias:

- `exponentes-racionales`;
- `ecuaciones-fracciones`;
- `cuadraticas`;
- `composicion`.

La secuencia comprueba prerrequisitos y sigue siendo flexible. No se añadieron
lecciones. La ruta completa conserva accesibles los contenidos complementarios.

## Evaluaciones nuevas

El integrador y las evaluaciones de módulo seleccionan bancos revisados y
mezclan módulos anteriores. Las evaluaciones de módulo priorizan ahora tareas
contextualizadas o de transferencia no usadas entre las primeras seis, sin
perder conceptos ni procedimientos. Siguen siendo preguntas del banco: no
demuestran por sí solas comprensión ni sustituyen problemas nuevos.

El protocolo de validación exige además tareas externas nuevas, con situaciones
y representaciones no publicadas, para no confundir comprensión con
reconocimiento del banco. Esas tareas se crearán y revisarán antes de la sesión
con estudiantes; no se presentan como existentes.

## Decisiones de compatibilidad

- Se conserva `paso-a-calculo:v1`; no se borra almacenamiento.
- Los ids nuevos `p2` separan evidencia revisada de bancos anteriores.
- Las referencias conservan sus ids originales; se les asociaron objetivos para
  la cobertura, sin cambiar sus preguntas.
- El progreso anterior se conserva y se informa como histórico cuando no cubre
  los objetivos ampliados.
- No se añadieron dependencias de ejecución más allá de los archivos locales de
  KaTeX; la aplicación sigue funcionando sin servidor dinámico.

## Límites reales

- No se ha probado con estudiantes.
- No hay revisión externa por un docente ni validación psicométrica.
- No se han auditado todas las expresiones con lector de pantalla.
- Las 540 tareas son un banco fijo, no infinito; el protocolo busca transferencia
  con problemas nuevos.
- Los cuatro ejemplos no garantizan que una estudiante pueda resolver cualquier
  problema del tema. Solo ofrecen un recorrido revisado y verificable.
- No hay despliegue real en GitHub Pages, Firefox, Safari ni impresión física.
- No hay corrección simbólica libre.
- Las tareas de papel se autocomprueban con criterios; no hay corrección docente
  automática.

## Validación pendiente

El protocolo está en `VALIDACION-PEDAGOGICA.md`. Debe ejecutarse con 6–9
estudiantes, consentimiento, observación y seguimiento espaciado. Hasta entonces,
el estado honesto es **revisión editorial interna completa, validación educativa
pendiente**.
