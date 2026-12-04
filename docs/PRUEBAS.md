# Resultados de pruebas

## Versión candidata · 2026-12-04

```sh
node --test tests/*.test.mjs
PLAYWRIGHT_MODULE=/ruta/a/playwright/index.mjs node tests/browser-check.mjs
git diff --check
```

- **32 pruebas Node aprobadas.** Incluyen claves numéricas contrastadas de
  las lecciones y los 192 ejercicios de taller, tolerancias, presupuesto de
  la ruta, objetivos, selección sin duplicados, persistencia y dominio.
- **Chromium:** se respondieron las 540 preguntas de las 45 lecciones y
  los 192 ejercicios de los ocho talleres. Se verificaron las 23 exploraciones
  con teclado, navegación, cambios de perfil, exportación e importación.
- **Recorrido de diagnóstico a consolidación:** un fallo en el diagnóstico
  activó recuperación; la práctica guiada no otorgó dominio. La comprobación
  autónoma dio dominio inicial; el repaso inmediato no lo elevó. Al adelantar
  21 horas el reloj del navegador, el inicio sugirió recuperar la lección y
  el nuevo repaso otorgó consolidación, persistente tras recarga.
- **Evaluación acumulativa e integrador:** reanudación con las mismas preguntas,
  reinicio de la acumulativa dentro de su módulo y resultado de transferencia.
- **Notación local:** ejemplos con MathML y sin desbordamiento a 1440, 390 y
  320 px; enunciado de cuadráticas comprobado en escritorio. Sin errores de
  consola ni respuestas HTTP fallidas en la aplicación servida bajo `/curso/`.
- **Recursos externos:** se verificaron los destinos en la vista; los cuatro
  enlaces devolvieron HTTP 200 el día de la prueba.

Esto verifica la interfaz y las reglas de evidencia. No mide retención,
autonomía real ni eficacia educativa. Consulta la
[versión candidata](VERSION-CANDIDATA.md) para el alcance y el pilotaje pendiente.

## Segunda fase ampliada · 2026-12-03

Comandos ejecutados:

```sh
node --test tests/*.test.mjs
PLAYWRIGHT_MODULE=/home/jovany/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs node tests/browser-check.mjs
```

Resultado final:

- **31 pruebas unitarias aprobadas, 0 fallidas.**
- **45 rutas de lección** evaluadas en navegador.
- **42 bancos revisados con 504 respuestas** completadas en el recorrido.
- **23 laboratorios** responden a teclado.
- Persistencia, perfiles, importación/exportación, diagnóstico, pistas y rutas
  móviles de 390 y 320 px sin desbordamiento horizontal.
- **4 expresiones piloto KaTeX local** renderizadas, sin fallback.
- Sin errores JavaScript ni respuestas HTTP fallidas en el recorrido.

Cobertura de pruebas nueva y actualizada:

- Contrato de 42 lecciones con cuatro objetivos, cuatro ejemplos, 12 preguntas,
  tareas de papel y ayudas, además de las tres referencias.
- Fixtures independientes para todas las respuestas numéricas de los 42 bancos.
- Restricciones críticas de fracciones, ecuaciones, funciones, trigonometría y
  cálculo.
- Objetivos con tres oportunidades y dos evidencias autónomas necesarias.
- Evidencia antigua conservada sin acreditar los objetivos nuevos.
- Ruta esencial sin duplicados, con prerrequisitos anteriores.
- Los tests de validación/orden y de progreso anterior se adaptaron al nuevo
  esquema sin eliminar la cobertura.
- Las capturas de la fase se conservan en `test-results/browser/`, excluidas de Git.

## No ejecutado

- No se ha hecho validación con estudiantes. El protocolo está preparado.
- No se ha probado con lector de pantalla, Safari ni Firefox.
- No se ha medido el rendimiento de las fuentes KaTeX en conexión lenta.
- No se ha desplegado a una cuenta real de GitHub Pages.
- No se ha revisado la totalidad de las capturas de forma visual manual.
- No se ha validado la equivalencia simbólica libre ni la corrección de
  razonamientos escritos por el estudiante.

Los apartados de la segunda fase quedan como registro histórico.
