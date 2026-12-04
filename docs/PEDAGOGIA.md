# Decisiones pedagógicas y estándar editorial

## Secuencia del curso

Comprender → representar → formalizar → practicar y aplicar.

No se bloquean rutas. Se enlazan bases para que una dificultad se pueda reparar
en lugar de interpretarse como incapacidad. El diagnóstico orienta, no clasifica
ni certifica. La duración se adapta a la comprensión y no a cuatro semanas fijas.

## Las tres referencias

- **Negativos:** posición/distancia; suma como movimiento; resta como inversa;
  producto de negativos justificado por distributiva; problema contextual.
- **Fracciones:** misma unidad, equivalencias antes de operar, significado de
  denominador común, comprobación inversa y estimación de tamaño; distinción
  frente a tomar una parte y contar cuántas partes caben.
- **Pendiente:** contexto → tabla → cambios → fórmula → gráfica; unidades,
  signo, intersección, horizontal y vertical; recuperar b a partir de un punto.

Cada una tiene cuatro ejemplos escritos individualmente, con estrategia,
desarrollo e interpretación/comprobación, y doce preguntas originales variadas.
“Referencia” no significa validación con estudiantes ni revisión externa docente.

## Plantilla flexible para futuras lecciones

1. Dos a cuatro objetivos que puedan observarse en una tarea.
2. Prerrequisitos concretos, enlazados y recuperados con una pregunta.
3. Una situación comprensible con cantidades y unidades identificables.
4. Representación que preserve escala, significado y dominio.
5. Explicación por segmentos: qué significa y por qué funciona.
6. Lenguaje formal asociado a esa representación; restricciones explícitas.
7. Tres o cuatro ejemplos **de estructuras distintas**, no solo números mayores.
8. Un problema parcialmente resuelto y ayudas que disminuyan.
9. Un error plausible: procedimiento, explicación, corrección y prevención.
10. Conexión breve con un conocimiento anterior y con cálculo.
11. Diez a quince ejercicios que incluyan concepto, procedimiento y transferencia.
12. Recuperación posterior que no se reduzca a repetir una respuesta memorizada.

No llamar “demostración” a una tabla o un dibujo que solo sugiere un patrón.
Un contraejemplo puede refutar una afirmación universal; un ejemplo no la prueba.

## Ejemplos y banco

- La solución debe explicar cada transformación importante y verificar el
  resultado cuando corresponda.
- Los distractores deben representar errores plausibles y mutuamente
  distinguibles; no atribuir al estudiante un diagnóstico psicológico.
- Una respuesta numérica aislada no permite saber qué procedimiento se usó.
  Mostrar observaciones específicas solo cuando la opción o respuesta lo
  justifique, usando “esta respuesta corresponde a…” y no “tú pensaste…”.
- Fracciones equivalentes se aceptan en preguntas numéricas. Cuando se pide
  una representación concreta, no afirmar que el validador la comprueba si
  solamente compara valores.
- No validar identidades algebraicas mediante unos pocos puntos. Hasta tener
  un analizador simbólico con gramática y dominio, usar opciones estructuradas.
- No dejar un generador sin límites: comprobar denominadores, radicandos,
  unicidad y todas las ramas de generación.

## Ayudas y evaluación

Tres pistas: concepto, estrategia, primer paso. La solución completa se solicita
aparte; dos fallos ya no la fuerzan. Una ayuda cambia la clasificación de **ese**
intento, no castiga permanentemente al estudiante. La fase guiada no acredita
autonomía aunque se responda sin pulsar una pista.

Los criterios implementados están en `js/learning/mastery.js` y se muestran en
Mi progreso:

- Dominio inicial: ocho preguntas distintas resueltas al primer intento, sin
  ayuda, con al menos dos conceptuales/de razonamiento y dos de procedimiento/
  aplicación, y al menos 80 % en las diez evidencias distintas más recientes.
- Consolidación: además, tres preguntas distintas recuperadas sin ayuda al menos
  veinte horas después del primer hito.
- Requiere repaso: varias dificultades recientes; al menos tres errores entre
  cinco o más preguntas distintas y precisión inferior a 70 %, tras lograr
  autonomía. Los hitos anteriores permanecen; un error no los elimina.

Es una heurística educativa transparente, **no una medida psicométrica validada**.
La repetición de familias paramétricas puede sobreestimar transferencia. Hace
falta probar y ajustar con estudiantes y ampliar diversidad conceptual.

## Interacción y accesibilidad

Controles nativos operables con teclado, etiquetas y texto sincronizado. SVG
con alternativa textual y tablas cuando ayudan. Cada laboratorio declara
objetivo, predicción, exploración y conclusión. No hay animaciones pedagógicas
dependientes del tiempo ni recompensas competitivas.

Mantener la paleta original, pero dar prioridad a lectura de 16 px, párrafos
cortos, revelación progresiva y superficies con separación clara. No depender
solo de color para los seis estados. Los estados llevan texto.

La comprobación automática de rutas y teclado no sustituye una auditoría
completa con lector de pantalla o usuarios con discapacidades.
