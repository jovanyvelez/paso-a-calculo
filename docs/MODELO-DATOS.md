# Modelo de contenidos y persistencia

## Extensión de segunda fase

`content/phase2/` sobreescribe 19 unidades después de aplicar el contenido
legado y las referencias. Cada archivo contiene explicaciones y tareas
individuales de un módulo; `schema.js` solo construye objetos.

Los campos nuevos son `objectiveIds`, `skill`, `cognitiveDemand`,
`arithmeticLoad` y la revisión de evidencia `p2`. Cada lección revisada tiene
cuatro objetivos con tres tareas cada uno. Para dominio inicial se exigen dos
evidencias por objetivo además de los criterios comunes. La política se deriva
del banco actual, sin confiar en objetivos declarados por archivos importados.

Los intentos anteriores se conservan, pero no sustituyen evidencia sobre
objetivos ampliados. El estado informa cuántos intentos son históricos de
otra revisión. El campo opcional `studyRoute` guarda `esencial` o `completa`;
los perfiles antiguos usan esencial por defecto. Su importación es aditiva.

El resto del documento describe la base compatible de la primera fase.

## Contenidos

`content/curriculum.js` conserva los módulos y las 24 lecciones anteriores.
Incorpora las unidades de `content/course-units.js`, que agregan 21 lecciones.
`content/reference-lessons.js` reemplaza ejemplos y banco de tres referencias.

La composición final se consulta mediante las mismas funciones públicas:
`getLesson`, `getModule`, `moduleLessons`, `curriculumQuestions`.

Una lección ampliada contiene:

```js
{
  id, module, title, goal, minutes,
  prerequisites: ['otra-leccion'],
  situation, intuition, formal,
  error: [procedimientoIncorrecto, correccion, explicacion],
  connection, lab,
  concepts, example, legacyQuestions,
  examples: [{ expression, strategy?, steps: [], verification? }],
  questions: [],
  // Solo las referencias:
  objectives?, segments?, editorialStatus?
}
```

`lab` apunta a un registro de componentes visuales, no a HTML arbitrario. Las
familias `task(n)` producen problemas acotados con respuesta y tres pasos.
La práctica fija usa n=2…10; los ejemplos paramétricos usan otros valores.
Las referencias no dependen de esas familias para sus preguntas.

## Preguntas

Campos comunes: `id`, `lessonId`, `moduleId`, `prompt`, `category`, `level`,
`explanation`, `hints` (tres niveles) y `feedback` opcional.

- `type: 'numeric'`: `answer` finito; `steps` opcionales.
- `type: 'choice'`: opciones con `id` y texto, `answer` como id de opción.
- `type: 'order'`: `items` y `steps`; la respuesta describe el orden de ids.
- `graph` opcional: parámetros de una recta para interpretación visual.

Los talleres anteriores sin `type` se interpretan como numéricos. La selección
de opciones y los pasos se reordenan al comenzar una sesión; una semilla conserva
esa presentación al reanudar. No se confía en HTML importado.

No hay entrada algebraica libre ni demostraciones escritas autocorregidas.
El validador numérico mantiene tolerancia absoluta/relativa 0,0001 multiplicada
por el máximo entre 1 y la magnitud esperada. Fracciones se comparan por valor,
no por simplificación o formato.

## Evidencia y compatibilidad

Se conserva **la misma clave** `paso-a-calculo:v1` y el envoltorio `version: 1`.
No se borra el almacenamiento ni se renombra el origen. Los nuevos campos son
aditivos:

```js
{
  name, id, read: [], mastered: [], // mastered conserva los logros antiguos
  attempts: [{
    lessonId, date, correct,
    version: 2, questionId, category, type,
    solved, mode, hints
  }],
  workshops: [], activity: {}, diagnostic: null, goal: 4,
  quizState: null
}
```

En las evidencias nuevas, `correct` significa correcto al primer intento y sin
ayuda; `solved` distingue una respuesta correcta con acompañamiento. No se
reinterpreta el historial antiguo como si tuviera ids y categorías que nunca
registró. La pantalla informa los logros antiguos por separado.

El dominio se deriva de evidencias, no del arreglo legado `mastered`.
Las etiquetas de los seis estados no se persisten como verdad independiente.
Se conservan los últimos 10 000 intentos y 500 registros de talleres por perfil.
Si un historial supera esos límites, podrían perderse evidencias muy antiguas:
exportar copias sigue siendo recomendable.

La importación mantiene los perfiles actuales y agrega los importados con ids
nuevos. Acepta archivos antiguos; valida y conserva metadatos nuevos cuando
están presentes. No importa `quizState`, evitando restaurar código o HTML y
sesiones pertenecientes a otro contexto.

## Reanudación

Una sesión en curso por perfil, identificada por ruta y tipo. Se guardan ids de
preguntas, semilla de presentación, índice, respuestas registradas y ayudas.
El contenido se reconstruye del banco del sitio. Recargar después de responder
no vuelve a registrar el intento.

Cambiar a otra sesión reemplaza la sesión pendiente; esto se avisa en pantalla.
El generador aleatorio de agilidad no se reanuda, porque no guarda sus problemas.
Las sesiones terminadas conservan los intentos y resultados de talleres, no la
pantalla efímera del resumen.

## Seguridad y privacidad

Todo funciona en el navegador. No hay cuentas, servidor de datos ni analítica.
Quien usa el mismo navegador puede ver los perfiles. El contenido del curso
se escribe en archivos confiables; los campos del usuario se escapan al mostrar.
JSON exportado puede contener apodos e historial: no debe subirse a GitHub.
`test-results/` y los archivos de progreso están excluidos en `.gitignore`.
