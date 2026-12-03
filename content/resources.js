export const resources = [
  { name: 'Khan Academy en español', type: 'Cursos y práctica', description: 'Otra explicación cuando la necesitas: aritmética, álgebra, trigonometría y cálculo, con ejercicios gratuitos.', url: 'https://es.khanacademy.org/math', symbol: '↗' },
  { name: 'GeoGebra Calculadora Gráfica', type: 'Exploración visual', description: 'Dibuja x², cambia sus parámetros y observa qué sucede. Úsala para explorar después de intentar el ejercicio en papel.', url: 'https://www.geogebra.org/graphing?lang=es', symbol: '⌁' },
  { name: 'Desmos en español', type: 'Laboratorio de funciones', description: 'Compara funciones y pendientes. Escribe y = mx + b y experimenta con deslizadores para m y b.', url: 'https://www.desmos.com/calculator?lang=es', symbol: 'ƒ' },
  { name: 'JulioProfe', type: 'Explicaciones en video', description: 'Ejemplos paso a paso en español. Busca el tema concreto que estés repasando, pausa el video y resuélvelo primero.', url: 'https://www.youtube.com/user/julioprofe', symbol: '▷' },
];

export const formulas = [
  ['Signos y orden', '−(−a) = a · (−a)(−b) = ab', 'Paréntesis → potencias → productos y cocientes → sumas y restas. A igual prioridad, de izquierda a derecha.'],
  ['Fracciones', 'a/b + c/d = (ad + bc)/(bd)', 'b y d deben ser distintos de cero. Para dividir, multiplica por la inversa de la segunda fracción no nula.'],
  ['Porcentajes', 'p % de N = (p/100) × N', 'El porcentaje siempre se refiere a una base. Identifícala antes de operar.'],
  ['Potencias', 'aᵐaⁿ = aᵐ⁺ⁿ · (aᵐ)ⁿ = aᵐⁿ', 'a⁻ⁿ = 1/aⁿ y a⁰ = 1, con a ≠ 0. La primera regla no se aplica a sumas.'],
  ['Productos notables', '(a ± b)² = a² ± 2ab + b²', 'a² − b² = (a − b)(a + b). Comprueba expandiendo.'],
  ['Fórmula cuadrática', 'x = (−b ± √(b² − 4ac))/(2a)', 'Para ax² + bx + c = 0, con a ≠ 0. Si el discriminante es negativo, no hay soluciones reales.'],
  ['Pendiente de una recta', 'm = (y₂ − y₁)/(x₂ − x₁)', 'Se requiere x₂ ≠ x₁. En y = mx + b, b es la intersección con el eje vertical.'],
  ['Triángulos y radianes', 'a² + b² = c² · 180° = π rad', 'c es la hipotenusa. sen θ = opuesto/hipotenusa y cos θ = adyacente/hipotenusa.'],
  ['Identidad trigonométrica', 'sen² θ + cos² θ = 1', 'tan θ = sen θ/cos θ cuando cos θ ≠ 0. Los signos dependen del cuadrante.'],
  ['La derivada', 'f′(a) = lím [f(a+h) − f(a)]/h', 'El límite se toma cuando h → 0. Para n entero positivo, (xⁿ)′ = nxⁿ⁻¹.'],
];
