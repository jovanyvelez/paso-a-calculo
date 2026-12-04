# Tema claro, oscuro y del sistema

Fecha: 2026-12-03. Implementado sin cambiar la estructura de navegación ni los
contenidos.

## Comportamiento

- Control circular en la barra superior.
- Opciones: **Sistema**, **Claro** y **Oscuro**.
- La elección se guarda en `localStorage` con la clave
  `paso-a-calculo:theme`; no pertenece al perfil del estudiante.
- “Sistema” sigue `prefers-color-scheme` y responde a cambios mientras la
  página está abierta.
- Un script pequeño en el `<head>` aplica la elección antes de pintar, evitando
  un destello claro al cargar en modo oscuro.
- El control tiene `aria-haspopup`, `aria-expanded` y botones con `aria-pressed`.
  Se cierra con Escape, clic exterior o al elegir una opción.

## Diseño

La paleta oscura conserva el verde, el lima y el coral de la identidad. Los
contrastes principales son:

- Texto `#edf2e7` sobre fondo `#131c17`.
- Texto secundario `#adb9aa` sobre el mismo fondo.
- Botón principal lima `#b4cf8f` con texto oscuro `#17251d`.
- Foco coral claro `#f0b18e`.

Las superficies cálidas originales se remapean en `css/dark.css`; no se
duplicaron todas las hojas ni se cambió la estructura. Las gráficas SVG, las
fórmulas KaTeX y los formularios mantienen contraste y fondo propio.

## Límites

- No se ha auditado con lector de pantalla ni medido contraste de cada borde.
- No se probó Safari/Firefox.
- La impresión fuerza fondo y texto claros.
- Algunos colores ilustrativos de las gráficas se mantienen porque distinguen
  series; se revisaron visualmente en capturas de inicio, lección y progreso.
