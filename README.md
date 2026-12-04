# Paso a Cálculo

Nivelación matemática en español, con HTML, CSS y JavaScript nativo. Sin
frameworks, compilador, backend, analítica ni dependencias de ejecución.

**Comprender → representar → formalizar → practicar y aplicar.**

## Abrir y publicar

Desde esta carpeta:

```sh
python3 -m http.server 8080
```

Abre http://localhost:8080. Usa HTTP, no doble clic en `index.html`: se usan
módulos ES. Para GitHub Pages publica esta carpeta desde el repositorio; los
recursos son relativos y las rutas usan `#`, sin configuración de reescritura.

## Qué incluye esta entrega

- 9 módulos, incluido recuperación aritmética opcional.
- 45 lecciones con prerrequisitos, contexto, formalización, ejemplos y conexiones.
- Tres referencias desarrolladas con más detalle: negativos, fracciones y pendiente.
- 540 preguntas de lección (incluyen variantes paramétricas) y los 192 ejercicios
  de los ocho talleres anteriores.
- 23 exploraciones interactivas SVG con controles, preguntas y conclusiones.
- Respuestas numéricas, selección múltiple y organización de pasos.
- Práctica acompañada, tres pistas y solución completa voluntaria.
- Diagnóstico, recuperación posterior, repaso intercalado, evaluaciones por
  módulo e integrador.
- Seis estados: sin iniciar, aprendizaje, práctica, dominio inicial,
  consolidación y requiere repaso.
- Ruta vacacional de cinco semanas (40–55 horas), recuperación según el
  diagnóstico y cobertura explícita de objetivos.
- Perfiles locales, reanudación del cuestionario, exportación/importación,
  impresión y adaptación móvil.
- Tema claro, oscuro o automático según el sistema, con preferencia guardada.

**Estado: versión candidata para pilotaje; validación educativa pendiente.**
Las 45 lecciones tienen objetivos, cuatro ejemplos propios, doce tareas variadas,
tarea de desarrollo en papel y criterios de autocomprobación. Se conservan las
tres referencias previas. La ruta distingue contenidos fundamentales,
recomendados y complementarios. **No se ha validado con estudiantes ni revisado externamente
por un docente.** El protocolo está preparado, no ejecutado.

## Organización

```text
content/curriculum.js          API de módulos y lecciones; contenido legado
content/course-units.js        Nuevas unidades y familias procedimentales
content/reference-lessons.js   Tres referencias autoradas individualmente
content/phase2/                Revisión individual por módulo; ayudantes solo estructurales
content/study-paths.js         Ruta esencial de vacaciones y prioridades
content/workshops.js           Talleres anteriores, conservados
content/resources.js           Recursos opcionales y fórmulas
js/components/                Estructura, componentes y laboratorios
js/views/                     Pantallas por área
js/learning/                  Selección, validación y criterios de dominio
js/services/                  Persistencia y progreso
css/                          Identidad, lectura y adaptación móvil
tests/                        Pruebas unitarias e integración opcional
docs/                         Auditoría y documentación de continuidad
```

## Progreso y privacidad

Se conserva la clave `paso-a-calculo:v1` de `localStorage`. Historial, lecturas,
talleres y logros anteriores permanecen; estos últimos se muestran por separado,
pues antes dos preguntas bastaban y no prueban consolidación con los criterios
nuevos. No se necesita borrar el navegador para actualizar.

Los perfiles no tienen contraseña ni sincronización. Son visibles para quien
use el mismo navegador y origen. Exporta copias antes de cambiar de dispositivo
o borrar datos. Los JSON pueden contener apodos e historial: no los publiques.

Una sesión del banco se puede reanudar por perfil. Abrir otra sesión reemplaza
la pendiente; los intentos ya contestados se conservan. Los ejercicios aleatorios
de agilidad no se reanudan. No se garantiza funcionamiento sin conexión.

## Pruebas

Con Node 22 o posterior:

```sh
node --test tests/*.test.mjs
```

Para integración, usa una instalación externa existente de Playwright:

```sh
PLAYWRIGHT_MODULE=/ruta/a/playwright/index.mjs node tests/browser-check.mjs
```

No es necesario instalar Playwright para ejecutar o publicar la aplicación.
Los artefactos de prueba van a `test-results/`, excluido de Git.

## Documentación

- [Versión candidata: revisión por lección, cambios y límites](docs/VERSION-CANDIDATA.md)
- [Auditoría](docs/AUDITORIA.md)
- [Mapa curricular](docs/CURRICULO.md)
- [Decisiones y estándar editorial](docs/PEDAGOGIA.md)
- [Modelo de datos y compatibilidad](docs/MODELO-DATOS.md)
- [Cambios](docs/CAMBIOS.md)
- [Pruebas ejecutadas y límites](docs/PRUEBAS.md)
- [Seguimiento y próximos pasos](docs/SEGUIMIENTO.md)
- [Cierre de la revisión editorial](docs/REVISION-COMPLETA.md)
- [Segunda fase, primera entrega](docs/FASE-2.md)
- [Estado por lección](docs/REVISION-POR-LECCION.md)
- [KaTeX local implementado](docs/KATEX.md)
- [Protocolo con estudiantes](docs/VALIDACION-PEDAGOGICA.md)
- [Tema claro, oscuro y del sistema](docs/TEMA-OSCURO.md)
