# KaTeX local · estado implementado

Fecha: 2026-12-03. Se instaló **KaTeX 0.19.1** desde el paquete oficial de npm
en `assets/vendor/katex/dist/`, no desde un CDN en tiempo de ejecución.

## Archivos incorporados

- `katex.min.js` y `katex.min.css` de la distribución oficial.
- `fonts/` junto al CSS, con las rutas relativas que espera la hoja.
- Licencia MIT en `assets/vendor/katex/LICENSE`.
- Tamaño aproximado de `dist/` tras retirar archivos no usados: 1,5 MB,
  incluida la carpeta de fuentes de 1,2 MB.

La página carga localmente la hoja y el script. Si el navegador no expone
`katex` o el render lanza un error, la interfaz muestra el TeX escapado en
`code.math-fallback`; nunca inyecta el texto del estudiante.

## Cobertura de la candidata

El piloto inicial cubría cuatro expresiones:

1. La fracción compleja de `fracciones-complejas`.
2. La eliminación de denominadores en `ecuaciones-fracciones`.
3. El límite con conjugada de `indeterminaciones`.
4. El cociente incremental de `derivadas`.

Se extendió a seis ejemplos (potencias con signo, raíz, productos agrupados,
tramos, límite de un cociente y conversión a radianes) y a un enunciado de
ecuaciones cuadráticas.

Las expresiones TeX son campos autorados en el contenido. No se
convierten automáticamente todos los símbolos del texto: una conversión masiva
podría alterar fracciones algebraicas, radicales y notación verbal.

## Comprobaciones ejecutadas

- La prueba de navegador bajo `/curso/` comprueba MathML y que los ejemplos
  caben en sus contenedores a 1440, 390 y 320 px.
- Las rutas y fuentes responden por HTTP estático.
- El HTML de KaTeX se genera solo para contenido de confianza.
- `git diff --check` y la sintaxis de todos los módulos JS pasan.

## Límites

- No se ha auditado la lectura con VoiceOver, NVDA ni TalkBack.
- No se ha probado Safari ni Firefox.
- No se ha medido el coste de carga en una conexión lenta ni comparado con no
  usar KaTeX.
- No se ha implementado un editor TeX ni validación simbólica.
- El tamaño de las fuentes se sirve localmente; el alojamiento estático debe
  incluirlas.
- No se ha ejecutado una revisión tipográfica de todas las expresiones del sitio.

## Criterio para ampliar

Ampliar el piloto solo cuando una expresión lineal sea realmente ambigua y haya
una alternativa textual comprensible. Mantener la versión fija, la licencia y
la comprobación de accesibilidad antes de convertirlo en norma general.
