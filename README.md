# Paso a Cálculo

Aplicación educativa en español hecha exclusivamente con HTML, CSS y JavaScript
nativo. Sin frameworks, dependencias, compilación, backend, analítica ni fuentes
externas. Preparación general para cálculo diferencial: 8 módulos, 24 lecciones,
48 preguntas explicadas y un generador adicional de operaciones y ecuaciones.

## Abrir el sitio

JavaScript usa módulos ES: abre el proyecto con un servidor HTTP, no haciendo
doble clic en `index.html`. Desde esta carpeta, si tienes Python:

```sh
python3 -m http.server 8080
```

Visita http://localhost:8080. También sirve cualquier servidor estático o la
extensión Live Server. No necesitas instalar paquetes. Para publicar, sube esta
carpeta a un alojamiento estático HTTPS. Las rutas con `#` no necesitan reglas
especiales del servidor. Conserva la estructura de directorios.

## Funcionalidades

- Diagnóstico orientativo de 12 preguntas de los primeros seis módulos.
- Ruta flexible de cuatro semanas, sin bloqueo de contenidos.
- Lecciones con conceptos, ejemplo resuelto, error frecuente e impresión.
- Práctica por lección con pistas, segundo intento y explicación.
- Repaso que prioriza dificultades registradas; integrador de 16 preguntas.
- 8 preguntas generadas por sesión para practicar con números nuevos.
- Perfiles locales por apodo, sin correos, contraseñas ni clasificaciones.
- Historial, actividad semanal, meta flexible y progreso por módulo.
- Exportación JSON e importación que agrega perfiles sin borrar los existentes.
- Recursos externos opcionales y formulario de fórmulas imprimible.
- Diseño adaptable, navegación con teclado y respeto por movimiento reducido.

## Estructura

```text
assets/                 Icono e identidad local
css/variables.css       Colores, tipografía y constantes
css/base.css            Elementos generales y accesibilidad
css/layout.css          Navegación, columnas y adaptación móvil
css/components.css      Tarjetas, lecciones, cuestionarios y formularios
content/curriculum.js   Módulos, lecciones y banco de preguntas
content/resources.js    Enlaces y fórmulas
js/app.js               Inicialización y eventos
js/router.js            Rutas hash
js/components/          Iconos, componentes compartidos y estructura
js/views/               Una vista por área funcional
js/services/            Persistencia y cálculo del progreso
js/learning/            Selección de ejercicios y validación numérica
tests/                  Pruebas con el ejecutor nativo de Node
```

## Modificar contenidos

Añade un objeto a `modules` o una lección a `lessons` en
`content/curriculum.js`. Usa identificadores únicos y un `module` existente.
El constructor `lesson` contiene objetivo, conceptos, ejemplo con pasos,
error frecuente y preguntas. El sitio calcula catálogos y progreso desde
esos datos. La ruta semanal actual organiza los primeros ocho módulos en
parejas; ajústala en `js/views/study-plan.js` si cambias esa estructura.

Las preguntas tienen `prompt`, `answer` numérico, `hint` y `explanation`.
La corrección acepta números finitos, notación científica y fracciones
simples, no expresiones simbólicas ni código. La tolerancia es 0,0001
por el máximo entre 1 y la magnitud de la respuesta esperada.

Los contenidos se escriben en texto confiable dentro del código, nunca
se importan del usuario. Los nombres y campos del usuario se escapan al
renderizarlos. No uses HTML arbitrario procedente de archivos importados.

## Progreso y privacidad

Se usa la clave `paso-a-calculo:v1` en `localStorage`, vinculada al origen
(dominio, protocolo y puerto). Sincronizar entre dispositivos, cuentas
privadas o compartir resultados requeriría infraestructura adicional.
Los perfiles son visibles para cualquiera con acceso al mismo navegador.
Utiliza una sola pestaña para estudiar: se advierten cambios de otra pestaña,
pero no se fusionan concurrentemente.

Una lección se considera dominada tras responder sus dos preguntas al primer
intento sin pistas. Un fallo posterior no borra un logro anterior. Leer una
lección no implica dominarla. El repaso y diagnóstico registran intentos,
pero solo la práctica específica acredita dominio. El indicador es una guía,
no una certificación: la repetición de un banco pequeño no prueba dominio
general. Complementa con procedimientos en papel y ejercicios nuevos.

Si el navegador bloquea el almacenamiento, la aplicación funciona en memoria
y recomienda exportar. El contenido local no hace peticiones a servicios
externos, pero la primera carga necesita el servidor estático. No incluye
service worker ni garantiza funcionamiento después de desconectarse.

## Pruebas

Con Node 22 o posterior:

```sh
node --test tests/*.test.mjs
```

Además, comprueba en navegador: navegación móvil, diagnóstico completo,
pistas y errores, dominio de una lección, persistencia tras recargar, perfiles,
exportación/importación, impresión y uso con teclado.

## Alcance educativo

Contenido introductorio original basado en el objetivo de reforzar bases
antes de cálculo. No se pudo consultar la respuesta del chat compartido,
por lo que no se atribuyen a ese chat recomendaciones no verificadas.
Los tiempos son orientativos; adapta la ruta al nivel y al temario real.
Conviene una revisión docente antes de adoptarlo como único material
de preparación. No hay tutor de IA ni corrección de procedimientos escritos.
