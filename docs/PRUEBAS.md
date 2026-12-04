# Resultados de pruebas

## Segunda fase · resultado vigente

Ejecutadas el 2026-12-03:

- `node --test tests/*.test.mjs`: **30 pruebas aprobadas, ninguna fallida**.
- `tests/browser-check.mjs` con la instalación externa de Playwright:
  recorrido aprobado, sin errores JavaScript ni HTTP.
- `git diff --check` y comprobación sintáctica de todos los módulos JS: sin errores.

Cobertura nueva:

- Contrato editorial de 19 lecciones revisadas, cuatro ejemplos distintos y
  doce preguntas por cada una, con objetivos y ayudas completas.
- Fixtures independientes para cada respuesta numérica de esos bancos.
- Prerrequisitos, restricciones críticas y distinción de carga numérica/habilidad.
- Dos evidencias por objetivo para autonomía; el banco anterior no suplanta la
  revisión nueva y sus intentos no se borran.
- Recuperación que toma una pregunta por objetivo.
- Ruta esencial sin duplicados, con prerrequisitos anteriores en la secuencia.
- Importación aditiva de objetivos, evidencia anterior y preferencia de ruta.
- En navegador: **228 respuestas de los 19 bancos completos**, con resultado
  esperado de dominio inicial y cobertura 4/4, sin consolidación instantánea.
- Cambio de ruta esencial/completa y persistencia al recargar.
- Las 45 rutas de lecciones siguen accesibles; las 19 revisadas se recorrieron
  también en 390 y 320 px sin desbordamiento horizontal.
- Los **23 laboratorios** responden a controles de teclado y conservan textos
  sincronizados y alternativas de SVG.
- Diagnóstico, pistas, recarga, talleres, perfiles, importación/exportación y
  publicación simulada bajo `/curso/` mantienen su funcionamiento.

Se inspeccionaron capturas de suma/resta y logaritmos. Las capturas adicionales
de raíces, dominio y fracciones algebraicas están en `test-results/browser/`.
No se afirma que todas las capturas hayan pasado inspección visual manual.

Los límites de la primera entrega siguen vigentes: no hay prueba con estudiantes,
revisión externa, lector de pantalla, Firefox/Safari, impresión física ni
despliegue a una cuenta real de GitHub Pages. KaTeX se evaluó documentalmente,
pero **no se instaló ni se probó su renderizado**.

Los apartados siguientes conservan los resultados históricos de la primera fase.

Ejecutadas el 2026-12-03 en Linux, Node 24 y Chromium headless mediante
Playwright instalado en el entorno. La aplicación no depende de Playwright.

## Pruebas unitarias: 21 aprobadas

Comando: `node --test tests/*.test.mjs`.

- Números finitos, signos, fracciones equivalentes, coma decimal y entradas inválidas.
- Contrato de 9 módulos, 45 lecciones y 540 ids únicos.
- Tres pistas y condiciones del esquema para cada pregunta.
- Diagnóstico de 16 preguntas, con cuatro de recuperación, sin cálculo previo.
- Integrador de 16 preguntas (dos por módulo no opcional).
- Conservación y enlaces válidos de los 192 ejercicios de talleres.
- Selección intercalada sin ids repetidos.
- Grafo de prerrequisitos válido, sin ciclos.
- Un resultado numérico de referencia comprobado independientemente en cada
  una de las 45 familias, más valores finitos para n=2…14.
- Respuestas numéricas específicas de las tres referencias.
- Rechazo de selección inválida y pasos repetidos.
- Evaluaciones por módulo con dos preguntas de etapas anteriores.
- 100 sesiones del generador aritmético/algebraico con resultados finitos.
- Seis estados, ayuda versus autonomía y exclusión del diagnóstico como dominio.
- Recuperación espaciada, sin conceder consolidación por repetir inmediatamente.
- Un fallo aislado conserva hitos; dificultades repetidas recomiendan repaso.
- Perfiles separados e importación con evidencia nueva y logros legados.
- Dos errores no fuerzan la solución; ayudas progresivas y clasificación del intento.
- Reanudación sin duplicar respuestas.
- Comprobación completa concede dominio inicial, no consolidación inmediata.
- Repetición de talleres conserva el mejor resultado; ruta inválida no falla.

La lista agrupa subcomprobaciones; el ejecutor informa 21 casos, no un caso por
cada viñeta o cada pregunta.

## Navegador: recorrido aprobado

Comando:

```sh
PLAYWRIGHT_MODULE=/ruta/a/playwright/index.mjs node tests/browser-check.mjs
```

El comando real usó la instalación de Playwright ya presente en el entorno.
Comprobaciones ejecutadas:

- Las 45 rutas de lecciones renderizan su comprobación.
- Las tres referencias muestran cuatro ejemplos y su laboratorio.
- Los 21 laboratorios cambian valores con teclado y tienen SVG con alternativa.
- Radios, respuesta numérica y orden de pasos.
- Error de denominador cero y solicitud sucesiva de dos pistas.
- Recarga conserva respuestas, presentación y ayudas sin duplicar intentos.
- Sesión completa con ayuda diferenciada de las respuestas autónomas.
- Diagnóstico completo y recomendación de recuperación.
- Descarga, importación aditiva y perfiles con apodos escapados.
- Anchuras 390 y 320: rutas clave sin desbordamiento horizontal.
- Menú móvil cierra al navegar.
- Recursos y módulos funcionan publicados bajo `/curso/`, no solo en la raíz.
- Sin errores JavaScript ni respuestas HTTP de error en el recorrido.

Se inspeccionaron capturas completas de las referencias en escritorio y móvil.
Se revisó y corrigió la coherencia de escala de las barras de fracciones.
Las capturas y copias de progreso de prueba quedan en `test-results/browser/`,
ignoradas por Git.

## No ejecutado / no demostrado

- No se desplegó a una cuenta de GitHub Pages.
- No se ejecutaron Firefox, Safari, lector de pantalla ni auditoría WCAG completa.
- No hay prueba con estudiantes ni medición de comprensión o transferencia.
- La existencia de tests no demuestra exactitud de todo el lenguaje natural.
- Las familias paramétricas tienen comprobaciones numéricas y de estructura,
  no una verificación simbólica independiente de cada paso posible.
- No se verificó impresión física ni persistencia entre dispositivos (no existe).
