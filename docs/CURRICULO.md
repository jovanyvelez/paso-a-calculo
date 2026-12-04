# Mapa curricular implementado

9 módulos, 45 lecciones. El módulo 0 es recuperación opcional. Los identificadores
anteriores no cambiaron; sus enlaces siguen funcionando. Las condiciones y
objetivos particulares se encuentran junto al contenido en `course-units.js`;
las referencias tienen además objetivos verificables en `reference-lessons.js`.

La tabla incluye los prerrequisitos reales del modelo, no un orden obligatorio
de desbloqueo. Todos los contenidos se pueden abrir. Cuando existe un enlace a
un módulo posterior (por ejemplo, distributiva para racionalización), se trata
de un puente que debe estudiarse antes; el recomendador recorre esas dependencias.
El grafo se comprueba sin ciclos en las pruebas.

| Módulo | Lección (id) | Qué permite hacer | Prerrequisitos |
| --- | --- | --- | --- |
| 0 | posicional | Interpretar cifras, décimas y centésimas | — |
| 0 | sumar-restar | Reunir, quitar y comprobar con la inversa | posicional |
| 0 | multiplicar-dividir | Interpretar grupos, reparto y reconstruir productos | sumar-restar |
| 1 | conjuntos | Distinguir conjuntos, orden y distancia | multiplicar-dividir |
| 1 | signos | Interpretar operaciones y justificar productos negativos | conjuntos |
| 1 | orden | Leer operaciones agrupadas sin alterar su sentido | signos |
| 1 | estimar | Distinguir primos, divisores, MCD y estimación | multiplicar-dividir |
| 1 | mcm | Encontrar encuentros de múltiplos | estimar |
| 2 | fracciones-base | Reconocer partes y equivalencias | mcm |
| 2 | comparar-fracciones | Comparar con unidad común y decimales | fracciones-base |
| 2 | operar-fracciones | Justificar sumas/restas; distinguir producto y división | comparar-fracciones |
| 2 | fracciones-complejas | Interpretar bloques y dividir por una fracción | operar-fracciones |
| 2 | porcentajes | Identificar base, razón y factor de variación | operar-fracciones |
| 3 | exponentes | Explicar factores, exponente cero e inversos | multiplicar-dividir |
| 3 | raices | Conectar área/lado y raíz principal | exponentes |
| 3 | exponentes-racionales | Relacionar exponentes fraccionarios con raíces | raices, operar-fracciones |
| 3 | conjugadas | Racionalizar sin cambiar valor ni restricciones | raices, distributiva |
| 3 | cientifica | Interpretar órdenes de magnitud | exponentes, posicional |
| 4 | expresiones | Traducir, evaluar y reunir términos semejantes | orden |
| 4 | distributiva | Explicar productos mediante áreas | expresiones |
| 4 | factorizar | Deshacer distribución y verificar expandiendo | distributiva |
| 4 | racionales-algebra | Simplificar factores y mantener exclusiones | factorizar, operar-fracciones |
| 5 | lineales | Resolver como equilibrio y comprobar | distributiva |
| 5 | ecuaciones-fracciones | Quitar denominadores multiplicando todos los términos | lineales, mcm |
| 5 | cuadraticas | Interpretar raíces y discriminante | factorizar, raices |
| 5 | despejes | Despejar y justificar inversión del orden | lineales, signos |
| 5 | intervalos | Representar conjuntos con extremos abiertos/cerrados | despejes |
| 6 | coordenadas | Leer pares y escalas en el plano | conjuntos |
| 6 | funcion | Conectar palabras, tabla, fórmula y gráfica | coordenadas, expresiones |
| 6 | dominio | Distinguir entradas permitidas y salidas alcanzadas | funcion, intervalos, raices |
| 6 | rectas | Interpretar diferencias, pendiente y unidades | funcion |
| 6 | transformaciones | Leer vértice, apertura y rango | rectas, cuadraticas |
| 6 | tramos | Elegir reglas y distinguir huecos/asíntotas | dominio, rectas |
| 6 | composicion | Encadenar reglas respetando dominios | funcion, dominio |
| 6 | inversas | Deshacer una función y restringir si hace falta | composicion, lineales |
| 6 | exponenciales | Reconocer razón multiplicativa | exponentes, funcion |
| 6 | logaritmos | Buscar exponentes y justificar propiedades | exponenciales, inversas |
| 7 | triangulos | Interpretar razones y Pitágoras geométricamente | raices, fracciones-base |
| 7 | radianes | Conectar arco, radio y coordenadas | triangulos |
| 7 | identidades | Obtener identidad y signos desde geometría | radianes |
| 7 | graficas-trig | Distinguir amplitud, período y dominio | identidades, coordenadas |
| 8 | limites | Separar tendencia y valor puntual | tramos, dominio |
| 8 | laterales | Comparar aproximaciones y continuidad | limites, tramos |
| 8 | indeterminaciones | Transformar cocientes para x distinto del punto | limites, racionales-algebra |
| 8 | derivadas | Conectar secante, límite y tasa instantánea | limites, rectas, distributiva |

## Decisiones de alcance

- No se añade un curso de reglas de derivación. Se prioriza la transición.
- La notación científica y los talleres anteriores se conservan.
- Se presenta el origen de la fórmula cuadrática completando un cuadrado.
- Las raíces de índice par y las potencias racionales explicitan dominio real.
- Logaritmos y exponenciales incluyen definición y condiciones, pero necesitan
  más problemas originales y revisión individual antes de aceptación editorial.
- La recuperación de tablas no requiere recitar: usa grupos, descomposición y
  operaciones inversas. Falta aún práctica específica más diversa de decimales.
- La cobertura de polinomios y radicales no constituye todavía una secuencia
  exhaustiva de todas sus operaciones; se registra como trabajo pendiente.
