# Evaluación de KaTeX local

Fecha: 2026-12-03. Se consultó la documentación oficial de instalación en navegador:
https://katex.org/docs/browser.html (documentación de v0.19.1).

## Decisión de esta entrega

**No se incorpora todavía.** La prioridad fue desarrollar contenido y alinear la
evidencia, no cambiar tecnología. Esto es una decisión evaluada, no una afirmación
de que KaTeX sea inadecuado o incompatible con GitHub Pages.

## Beneficios concretos

- Fracciones verticales, raíces con alcance visible, exponentes compuestos,
  sistemas e intervalos más legibles.
- Salida HTML y MathML; posibilidad de controlar la accesibilidad sin depender
  solo de símbolos Unicode.
- Distribución local compatible con servidor estático y subcarpetas.
- No necesita backend, API de pago ni compilación si se copian los archivos
  precompilados de una versión fija.

## Costos que no se deben esconder

El contenido actual mezcla lenguaje y símbolos en cadenas de texto sin
delimitadores TeX. Sustituir automáticamente barras y exponentes podría cambiar
el significado, especialmente en fracciones algebraicas y radicales. Antes de
integrar hay que distinguir formalmente “texto” y “expresión matemática”.

Una copia local requiere JavaScript, CSS, fuentes y licencia. La documentación
advierte que `fonts/` debe conservar su posición relativa al CSS. Agregar solo un
script o depender de un CDN no cumpliría el objetivo local. No se han medido
pesos descargados ni rendimiento, pues **no se descargó ni instaló KaTeX**.

## Criterio para un piloto posterior

1. Elegir tres ejemplos con necesidad real: fracción compleja, raíz con
   radicando compuesto y cociente incremental.
2. Añadir a su esquema un campo TeX explícito y una alternativa de texto
   revisada, sin intentar convertir todo el lenguaje natural.
3. Fijar versión y licencia; alojar archivos y fuentes con rutas relativas.
4. Renderizar solo expresiones autoradas, con funciones de confianza desactivadas,
   manejo de errores y texto legible si falla el renderizado.
5. Comprobar MathML/lector de pantalla, copiado, impresión, carga sin CDN y
   desbordamiento en 320 px antes de extenderlo.

No se declara ese piloto implementado o probado en esta fase.
