# Seguimiento de la reestructuración

Última actualización: 2026-12-03.

## Actualización: segunda fase

Esta es la información vigente: **19 de las 42 lecciones pendientes fueron
reescritas y revisadas individualmente**; quedan 23. Se mantienen las tres
referencias previas. Recuperación, aritmética, potencias y álgebra cuentan con
desarrollo individual en todas sus lecciones; funciones tiene una revisión parcial.
No se considera terminada la fase pedagógica global.

Leer primero `FASE-2.md`, `REVISION-POR-LECCION.md` y `KATEX.md`.
Hay ruta esencial de 25 lecciones y recuperación condicional; el dominio de
lecciones revisadas exige además dos evidencias por objetivo. Los ids `p2`
separan esa evidencia del banco anterior sin borrar el historial.

La tabla y el plan siguientes registran **el estado histórico de la primera
entrega**; para continuar, prevalecen los pendientes específicos de
`REVISION-POR-LECCION.md`.

Validación vigente: 30 pruebas unitarias aprobadas y recorrido de navegador
con 228 respuestas, cobertura de objetivos, las 45 rutas, 23 laboratorios,
persistencia, perfiles y vistas móviles de las 19 lecciones revisadas.
Consulta `PRUEBAS.md` para las comprobaciones y sus límites.

## Objetivo y principio de continuidad

Convertir el sitio en curso autónomo sin rehacer su tecnología.
**Comprender → representar → formalizar → practicar y aplicar.**

Antes de continuar, leer `AUDITORIA.md`, `CURRICULO.md`, `PEDAGOGIA.md` y
`MODELO-DATOS.md`. No confundir volumen de contenido con aceptación pedagógica.
No borrar cambios existentes ni reiniciar LocalStorage.

## Plan incremental y estado real

| Fase | Estado | Evidencia / pendiente |
| --- | --- | --- |
| 1. Auditoría | Realizada dentro de esta entrega | Archivos revisados; hallazgos en AUDITORIA |
| 2. Mapa curricular | Implementado | 9 módulos, 45 unidades, prerrequisitos; falta ampliar secuencias señaladas |
| 3. Infraestructura | Implementada y probada | Lecciones ampliadas, tres modalidades, ayudas, evidencia, reanudación |
| 4. Referencias | Implementadas y probadas funcionalmente | Negativos, fracciones, pendiente: cuatro ejemplos y doce preguntas específicas cada una |
| 5. Desarrollo de todo el curso | **Parcial** | 42 unidades ampliadas; pendiente revisión editorial individual y mayor variedad |
| 6. Laboratorios / evaluación | Primera versión funcional | 21 exploraciones, diagnóstico, evaluación acumulativa, recuperación y estados; límites abajo |
| 7. Pruebas | Ejecutadas para esta entrega | Resultados en PRUEBAS; falta auditoría externa y usuarios reales |

Las referencias tienen revisión interna de las operaciones y condiciones, no
una garantía de comprensión autónoma ni validación externa por un profesor.
No presentar el proyecto como curso integral terminado ni único material
definitivo hasta completar la revisión docente y las pruebas con estudiantes.

## Orden recomendado de continuación

1. Revisión con docente y estudiantes de las tres referencias. Observar si
   explican el procedimiento sin tener un profesor al lado; registrar tropiezos.
2. Mejorar recuperación aritmética: decimales en operaciones, llevadas/préstamos,
   cálculo mental, tablas mediante descomposición; objetivos más específicos.
3. Reemplazar progresivamente familias paramétricas repetitivas por problemas de
   distintas estructuras. Empezar por funciones, fracciones y exponentes.
4. Completar operaciones con polinomios y radicales, y profundizar contextos de
   logaritmos, funciones inversas y restricciones compuestas.
5. Hacer cuatro ejemplos verdaderamente graduados en cada unidad, siguiendo las
   referencias. Las unidades fuera de referencias aún combinan un ejemplo
   original con dos problemas de la misma familia; no basta cambiar números.
6. Mejorar pistas de talleres legados: hoy cuentan con ayuda general y su pista
   original, no tres pistas autoradas por problema.
7. Desarrollar por separado laboratorios de factorización de áreas y de suma/
   producto distributivo; hoy el modelo de cuatro regiones comparte ambas ideas.
   Las ondas muestran seno; faltan controles gráficos específicos de coseno y
   tangente, aunque se expliquen sus propiedades.
8. Mejorar el modelo de dominio con evidencia de transferencia y formas paralelas
   no memorizables; evaluar la heurística de 20 horas con uso real.
9. Auditoría con lector de pantalla, contraste de todos los elementos legados,
   impresión real, navegadores Firefox/Safari y almacenamiento bloqueado.
10. Resolver conflicto entre pestañas si es necesario. No agregar backend por
    comodidad sin un requisito real de cuentas o sincronización.

## Pruebas de aceptación al continuar

```sh
node --test tests/*.test.mjs
```

Opcional con una instalación existente de Playwright:

```sh
PLAYWRIGHT_MODULE=/ruta/a/playwright/index.mjs node tests/browser-check.mjs
```

El segundo comando levanta un servidor local temporal, sirve el proyecto bajo
`/curso/` y cierra servidor/navegador al finalizar. Sus artefactos van a
`test-results/browser/`, excluido de Git.

No fijar nombres, cantidades o umbrales en las pruebas sin actualizar también
los criterios y la documentación. Preservar ids de preguntas ya publicados o
versionarlos si cambia sustancialmente la evidencia.

## Limitaciones conocidas

- Cobertura funcional no equivale a aceptación editorial de las 45 lecciones.
- La evidencia es orientativa, no certificación formal.
- El diagnóstico es corto: puede recomendar refuerzo que no haga falta o
  pasar por alto una dificultad. No bloquear ni etiquetar a estudiantes.
- No hay corrección de razonamientos libres, equivalencia simbólica general,
  sincronización remota, cuentas privadas ni garantía de trabajo sin conexión.
- No se ejecutó un despliegue real a GitHub Pages. Sí se probó un origen HTTP
  bajo una subcarpeta para comprobar rutas relativas y recursos.
