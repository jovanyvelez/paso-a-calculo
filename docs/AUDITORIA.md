# Auditoría de la versión anterior

Fecha: 2026-12-03. Alcance: HTML, cuatro hojas CSS, contenidos, todas las vistas,
router, persistencia, validación, generadores, progreso y pruebas existentes.
Se inspeccionaron también los talleres añadidos en la entrega anterior. Sus
archivos ya estaban modificados en el repositorio: se conservaron, sin revertirlos.

## Qué se conserva y por qué

- JavaScript con módulos ES, rutas hash y recursos relativos: apropiado para
  GitHub Pages, sin necesidad de backend ni compilador.
- Separación entre contenido, componentes, vistas, aprendizaje y servicios.
- Identidad visual tranquila, menú móvil, perfiles por apodo e impresión.
- Almacenamiento local y exportación/importación aditiva.
- Validación numérica sin `eval`, que admite fracciones equivalentes.
- Ocho talleres de 24 ejercicios: útiles para fluidez, no suficientes para
  certificar comprensión ni para evaluar todas las lecciones nuevas.
- Recursos externos opcionales y ejemplos anteriores, conservados en el esquema.

## Hallazgos pedagógicos

| Hallazgo anterior | Consecuencia | Cambio de esta entrega |
| --- | --- | --- |
| 24 lecciones, tres párrafos y un ejemplo cada una | Funcionaba más como resumen que como curso autónomo | Contexto, prerrequisitos, representación, formalización, ejemplos, error y conexiones |
| Sin recuperación aritmética | El inicio con negativos ya presuponía operaciones básicas | Módulo 0 opcional, tres lecciones y diagnóstico de bases |
| Funciones limitadas a tres lecciones | Faltaban dominio/rango, composición, inversas, exponenciales y logaritmos | Diez lecciones de funciones con exploraciones vinculadas |
| Todas las respuestas numéricas | Podía acertarse sin entender la afirmación | Selección, análisis de errores, orden de pasos e interpretación de gráfica |
| Una pista y solución forzada al segundo fallo | Ayuda demasiado abrupta | Tres pistas solicitables; solución completa por decisión del estudiante |
| Dos aciertos acreditaban una lección | Confundía exposición con dominio | Evidencia variada, autonomía y recuperación posterior |
| Diagnóstico aleatorio sin fundamento elemental | Podía omitir el problema inicial | Cuatro preguntas de recuperación, más doce de prerrequisitos |
| Plan fijo de cuatro semanas | Incentivaba avanzar sin comprensión | Etapas flexibles, objetivos y enlaces de refuerzo |
| Cuestionario perdido al recargar | Interrumpía sesiones de autoestudio | Reanudación local por perfil para sesiones del banco |

## Hallazgos matemáticos y de representación

No se detectó una respuesta numérica incorrecta al revisar los 192 ejercicios
de talleres. Esto no equivale a una demostración exhaustiva de todos los posibles
procedimientos del estudiante.

Se reforzaron condiciones omitidas o comprimidas:

- Diferencia entre raíz principal y resolver una ecuación cuadrática.
- Restricciones de bases y exponentes, particularmente fraccionarios.
- Condiciones de logaritmos, conjugadas, denominadores e inversas.
- Diferencia entre la fórmula simplificada y el dominio original.
- Límites laterales, discontinuidad por salto y hueco.
- Unicidad de salida en funciones y restricción para invertir x².
- Diferencia entre f, f′ y f′(a), incluidas unidades de la tasa.
- Derivada como límite, no como sustituir h=0 ni “tocar una sola vez”.

En la implementación visual se corrigió la escala de las barras de suma de
fracciones: las tres barras tienen ahora dos unidades de capacidad y seis piezas
por unidad, no escalas diferentes entre sumandos y resultado.

## Riesgos técnicos

- Sincronización entre pestañas: se avisa, pero no hay fusión concurrente.
- LocalStorage puede bloquearse o llenarse. Se informa modo temporal y existe
  exportación; no hay respaldo remoto ni autenticación.
- El banco vive en el cliente: sus respuestas son inspeccionables. No es un
  sistema de exámenes de alta seguridad.
- La validación de expresiones algebraicas libres no existe. No se simula
  equivalencia simbólica con muestreos numéricos.
- Las pruebas antiguas fijaban exactamente 8 módulos, 24 lecciones y dominio por
  dos aciertos. Se actualizaron esos contratos y se añadieron pruebas del modelo
  nuevo, sin eliminar la cobertura de validación y talleres.

## Estado editorial real

Las tres referencias tienen contenido específico y cuatro ejemplos distintos:
`signos`, `operar-fracciones` y `rectas`.

Las otras 42 lecciones tienen ampliación funcional (contexto, condiciones,
prerrequisitos, tres ejemplos y doce preguntas), pero no han pasado una revisión
editorial individual equivalente ni una prueba de comprensión con estudiantes.
En varias, nueve preguntas son variantes de una sola familia procedimental.
Por ello **no se declara terminada la fase de desarrollo pedagógico integral**.
Consulta `SEGUIMIENTO.md` antes de continuar.
