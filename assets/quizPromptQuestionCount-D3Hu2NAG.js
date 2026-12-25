import{c as e,d as t}from"./learningUi-C7sSP1Ar.js";function n(e){return e===`fill`?`fill`:e===`ladder`||e===`ladder_adaptive`?`ladder`:`mcq`}function r(e){switch(e){case`mcq`:return`Tipo test (MCQ)`;case`fill`:return`Escribir respuestas (fill)`;case`ladder`:return`Ladder tradicional`;case`ladder_adaptive`:return`Ladder adaptativo`;default:return e}}function i(e){return e===`ladder`||e===`ladder_adaptive`}function a(e,t){let n=t??(e===`ladder`||e===`ladder_adaptive`?25:15);switch(e){case`fill`:return`Usa \`"format": "fill"\`. Preguntas con \`blanks\` (id estable, \`accepted\`, \`label\` claro).
Varios inputs independientes cuando evalúes datos distintos en la misma pregunta.
Enumeraciones sin orden jurídico obligatorio: \`"blanksAnyOrder": true\` (no vale repetir la misma respuesta).
Procedimientos / secuencias relevantes: deja el orden fijo (sin blanksAnyOrder).
Si el orden de los inputs en pantalla no importa: \`"shuffleBlankOrder": true\` (solo UI; no en prelaciones).
Prioriza recuperación activa por escritura. ~${n} preguntas.`;case`ladder`:return`Usa \`"format": "ladder"\` y \`level\` 1…n en cada pregunta (orden de introducción).
Incluye \`"ladderBriefings": true\` (explicaciones de nivel activas al crear; \`false\` solo para desactivarlas).
Objetivo: **≈${n} preguntas / ${n} niveles** (una unidad coherente por nivel).
Una pregunta puede tener varios blanks (p. ej. 4 clases de personal = 1 pregunta / 1 nivel, 4 inputs).
Enumeraciones sin orden: \`"blanksAnyOrder": true\`. Secuencias jurídicas: orden fijo.
Inputs en orden aleatorio (UI): \`"shuffleBlankOrder": true\` solo si no hay orden jurídico; omitir en prelaciones.
No inventes preguntas de relleno si el material no da ${n} conocimientos.`;case`ladder_adaptive`:return`Usa \`"format": "ladder"\` + \`"ladderAdaptive": true\` y \`level\` 1…n.
Incluye \`"ladderBriefings": true\` (explicaciones de nivel activas al crear; \`false\` solo para desactivarlas).
Mismas reglas que ladder (≈${n} niveles; blanks con labels claros; blanksAnyOrder / shuffleBlankOrder según corresponda).
El repaso se adaptará al historial del estudiante.`;default:return`Usa \`"format": "mcq"\` con cuatro opciones a–d por pregunta. Referencia: ≈${n} preguntas.`}}var o={basics:`### Adaptación: conceptos básicos

Mantén la finalidad de esta modalidad: adquirir y consolidar los conocimientos fundamentales de una primera vuelta.

- Evalúa conceptos esenciales, con enunciados claros y directos.
- Construye distractores a partir de conceptos relacionados.
- Evita detalles secundarios y excepciones poco relevantes.
- No incrementes artificialmente la dificultad del temario.
- Exige conocer el concepto para identificar la correcta.

El estudiante debe poder superar el test después de comprender los fundamentos. No debe poder superarlo aplicando solo estrategias de descarte lingüístico.

La progresión de dificultad, si la hay, depende del conocimiento. Nunca de que las alternativas iniciales sean de peor calidad.`,general:`### Adaptación: test general o de profundización

Además de las reglas comunes, puedes evaluar diferencias más precisas entre conceptos, relaciones entre instituciones, requisitos y efectos, competencias y procedimientos, matices normativos relevantes y aplicación práctica.

La dificultad debe proceder del conocimiento exigido. No la fabriques con redacción confusa ni con distractores de peor calidad en las primeras preguntas.`,exam:`### Adaptación: exigencia de examen u oposición

Mantén el nivel de una pregunta de examen u oposición.

Los distractores pueden presentar diferencias jurídicas o técnicas más sutiles, siempre que sean relevantes, objetivas y estén respaldadas por el material.

La dificultad debe proceder del conocimiento exigido. No la fabriques con redacción deliberadamente confusa ni con opciones manifiestamente descartables.`,mixed:`### Adaptación: ítems MCQ dentro de un test mixto

Aplica este estándar solo a las preguntas con opciones (\`format\`: \`"mcq"\` o choices). No alteres las reglas propias de fill, tabla u otros formatos de respuesta escrita.

Si un nivel o una categoría incluye MCQ, esas opciones deben cumplir el mismo estándar de calidad que un test MCQ general: la progresión no puede basarse en distractores peores en los primeros ítems.`},s={basics:`mcq-pedagogy-basics`,general:`mcq-pedagogy-general`,exam:`mcq-pedagogy-exam`,mixed:`mcq-pedagogy-mixed`};function c(e){return`${t(`mcq-pedagogy-common`)??`## Calidad pedagógica MCQ (obligatorio)

La dificultad del conocimiento evaluado y la calidad de las alternativas son dimensiones independientes.

Un opositor que desconozca el contenido no debería poder identificar de forma sistemática la respuesta correcta analizando solo la redacción de las opciones. La pregunta debe discriminar entre quien conoce el concepto y quien no lo conoce.

Básico no significa evidente, infantil ni fácilmente deducible sin haber estudiado.

### Pistas lingüísticas

No uses de forma sistemática, en las opciones incorrectas, expresiones absolutas o restrictivas solo para fabricar una afirmación falsa o facilitar el descarte. Ejemplos a vigilar: exclusivamente, únicamente, solamente, íntegramente, completamente, absolutamente, siempre, nunca, en ningún caso, en todos los casos, sin excepción, bajo ninguna circunstancia, se limita a, con independencia de cualquier otra consideración.

Esas expresiones sí pueden usarse cuando sean jurídicamente correctas, relevantes para el conocimiento evaluado o necesarias para una alternativa plausible.

Tampoco hagas que la respuesta correcta sea siempre la más prudente, flexible o matizada.

### Equilibrio de longitud y desarrollo

Todas las opciones deben tener un grado comparable de longitud, desarrollo conceptual, precisión, complejidad sintáctica, detalle, matización, enumeración y terminología técnica o jurídica.

La correcta no debe destacar de forma sistemática por ser la más larga, completa, explicativa o detallada.

Si la correcta es una definición desarrollada, los distractores también deben ser definiciones desarrolladas. Si enumera elementos, los distractores deben enumerar de forma comparable cuando resulte natural.

No impongas igualdad artificial de caracteres o palabras. Busca equivalencia natural de profundidad y elaboración.

### Distractores plausibles

Cada distractor debe poder parecer correcto a quien tiene conocimientos incompletos de la materia.

Constrúyelos a partir de conceptos próximos, instituciones relacionadas, definiciones de figuras similares, confusiones habituales, intercambio de funciones entre órganos, diferencias entre finalidad, naturaleza y funcionamiento, alteración de elementos esenciales de una definición, confusión entre requisitos, efectos y procedimientos, diferencias entre figuras jurídicas, plazos, porcentajes o cuantías plausibles, o afirmaciones parcialmente correctas que no responden a lo preguntado.

Cada distractor debe representar una confusión real y tener una razón pedagógica para existir. Cuando falles, el estudiante debe descubrir qué concepto está confundiendo.

Evita distractores absurdos, caricaturescos, infantiles, manifiestamente incoherentes o ajenos al ámbito evaluado. No completes el número de opciones con afirmaciones extremas o evidentemente falsas.

### Homogeneidad formal y semántica

Todas las opciones deben pertenecer a la misma categoría lógica y responder directamente a lo preguntado:

- Si se pide una definición, todas deben ser definiciones.
- Si se pide una finalidad, todas deben expresar finalidades.
- Si se pide un órgano competente, todas deben identificar órganos plausibles.
- Si se pide un plazo, todas deben expresar plazos comparables.
- Si se pide una clasificación, todas deben presentar clasificaciones equivalentes.

Mantén estructura gramatical, registro y perspectiva comparables. La correcta no puede ser la única que encaje gramaticalmente con el enunciado.

### Pistas estructurales

La correcta no debe poder identificarse porque sea la única que: usa terminología jurídica precisa; está en registro académico o profesional; incluye una referencia normativa; introduce excepciones o matices; contiene varios elementos; reproduce palabras del enunciado; ofrece una explicación causal; presenta una visión integral; evita afirmaciones categóricas; parece extraída del material; o engloba semánticamente al resto.

Distribuye esas características de redacción entre las opciones de forma natural.

### Independencia entre alternativas

Las opciones deben ser suficientemente independientes. Evita que la relación lógica entre dos o más permita deducir la respuesta sin conocer la materia.

No construyas distractores que sean simples negaciones mecánicas de la correcta. Evita alternativas redundantes, equivalentes o que se descarten mutuamente de manera reveladora.

No uses «todas las anteriores» ni «ninguna de las anteriores».

### Una única respuesta inequívoca

Aumentar la plausibilidad no debe generar ambigüedad. Debe existir una única respuesta correcta conforme al material de referencia y al enunciado.

Las incorrectas deben poder descartarse con conocimientos reales de la materia. No conviertas una afirmación válida en incorrecta por una interpretación forzada, un matiz irrelevante o una diferencia terminológica que el material no justifique.

No inventes normativa, doctrinas, competencias, instituciones ni datos para fabricar distractores.

Si el material no permite construir alternativas suficientemente buenas, elige otro conocimiento evaluable o reformula la pregunta. No rellenes con opciones de baja calidad.

### Posición de la respuesta correcta

Distribuye \`correctKey\` de forma razonablemente equilibrada entre las letras disponibles, sin secuencias mecánicas ni ciclos reconocibles (no dejes siempre «a», ni a-b-c-d-a-b-c-d).

En tests por niveles la app baraja las opciones al presentarlas. En el resto de formatos MCQ el estudiante ve el orden del JSON, así que la distribución en el JSON importa. No pidas un mecanismo nuevo de aleatorización.

### Autorrevisión interna (antes de entregar el JSON)

Revisa cada pregunta MCQ. Si alguna comprobación falla, reformula la pregunta o sus alternativas antes de entregar el resultado:

1. ¿Podría acertarla alguien que no ha estudiado usando solo pistas de redacción?
2. ¿Destaca la correcta por longitud, precisión, desarrollo o registro?
3. ¿Hay algún distractor absurdo o manifiestamente descartable?
4. ¿Se usan expresiones absolutas solo para fabricar respuestas falsas?
5. ¿Representa cada distractor una confusión plausible?
6. ¿Tienen todas las opciones un nivel comparable de elaboración?
7. ¿Existe una única respuesta inequívocamente correcta?
8. ¿Está respaldada la solución por el material de referencia?
9. ¿Puede explicarse objetivamente por qué cada distractor es incorrecto?
10. ¿Se mantiene el nivel de conocimiento de esta modalidad?

Esta revisión es interna. No añadas comentarios, informes, razonamientos ni campos extra al JSON final.

### Ejemplos del estándar (ilustrativos; no los copies al banco)

Pregunta: ¿Qué se entiende por motivación en el ámbito de las organizaciones?

Generación insuficiente: la correcta es la más desarrollada y profesional; las demás se descartan por restricciones absurdas o por ser ajenas.

Generación adecuada (respuesta correcta: C):
- A. El grado de valoración favorable que realiza una persona de sus condiciones laborales y de su experiencia en la organización.
- B. El conjunto de conocimientos, habilidades y aptitudes que permiten a una persona desarrollar eficazmente sus funciones profesionales.
- C. El conjunto de factores que activan, orientan y mantienen la conducta de una persona hacia la consecución de determinados objetivos.
- D. El grado de identificación de una persona con los valores y objetivos de la organización en la que desarrolla su actividad.

Los distractores representan satisfacción laboral, competencia profesional y compromiso organizacional. Las cuatro opciones tienen registro profesional, extensión comparable y estructura similar. Para acertar hay que distinguir los conceptos.`}

${t(s[e])??o[e]}`}function l(t){let r=t.formatChoice??`mcq`,o=i(r),s=t.questionCount??(o?25:15),l=n(r),f=a(r,s),p=l===`mcq`,m=p?`Cuatro opciones a–d, una sola correcta. No uses «todas/ninguna de las anteriores».
Distribuye las correctas entre las letras.

${c(`basics`)}`:"Cada blank con `id` estable y `label` claro y autoexplicativo;\nvarios inputs independientes cuando evalúes datos distintos;\nno reveles un dato que permita deducir otro blank pendiente;\nprioriza recuperación activa mediante escritura.",h=r===`ladder_adaptive`?`
  "ladderAdaptive": true,`:``,g=t.lawLabel.trim()||`la norma`,_=t.scope?.trim(),v=u(g),y=_?`${g} · ${_} · Conceptos básicos`:`${g} · Conceptos básicos`,b=_?`Conocimientos fundamentales de ${g} (${_}).`:`Conocimientos fundamentales de ${g}.`,x=_||`Ley completa o parte concreta`,S=t.documentContent?.trim()||`[Texto de la ley, consolidado o resumen didáctico.]`,C=o?`Referencia: **≈${s} preguntas = ≈${s} niveles** (una unidad coherente por nivel).`:`Referencia: **≈${s} preguntas**.`;return e(`conceptos-basicos-ley`,{missingSlot:`empty`,slots:{targetCount:String(s),countReference:C,fillBlankRules:p?``:`En fill/ladder distingue **preguntas** de **inputs (blanks)**:
- Una pregunta con cinco blanks evalúa cinco datos.
- Orientativo: 1–3 blanks por pregunta salvo enumeraciones inseparables (p. ej. 4 clases de personal = 1 pregunta, 4 inputs).
- Evita tests «cortos» que obliguen a escribir decenas de respuestas extensas por nivel.
- Enumeraciones sin orden jurídico obligatorio: \`"blanksAnyOrder": true\`. Secuencias o procedimientos con orden relevante: orden fijo.
- Orden visual de inputs: \`"shuffleBlankOrder": true\` solo si no hay orden jurídico; omitir en prelaciones.

`,ladderOrderNote:o?"; `level` sigue ese mismo orden":``,mcqEnunciadoExtra:p?`
- En MCQ, tampoco deben poder responderse identificando la opción más larga, más profesional, más matizada o menos categórica.`:``,formatHints:f,presentationRules:m,quizFormat:l,ladderAdaptive:h,title:d(y),description:d(b),tagSlug:v,ladderCountNote:o?` / niveles sin relleno`:``,fillAutocheck:p?``:"- ¿Enumeraciones sin orden con `blanksAnyOrder` y secuencias en orden fijo? ¿`shuffleBlankOrder` solo cuando el orden visual no es jurídico?\n",mcqAutocheckExtra:p?`
- ¿Las opciones MCQ cumplen la autorrevisión de calidad pedagógica (sin pistas de redacción)?`:``,law:g,alcanceLine:x,materialSection:S}})}function u(e){let t=(e.match(/\(([A-ZÁÉÍÓÚÜÑ0-9/-]{2,})\)/)?.[1]??e).normalize(`NFD`).replace(/\p{M}/gu,``).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-+|-+$/g,``);return t?`ley-${t}`:`ley`}function d(e){return e.replace(/\\/g,`\\\\`).replace(/"/g,`\\"`)}function f(t){let r=t.formatChoice??`mcq`,o=i(r),s=t.questionCount??(o?25:15),l=n(r),u=a(r,s),d=l===`mcq`,f=d?`Cuatro opciones a–d, una sola correcta. No uses «todas/ninguna de las anteriores».
Distribuye las correctas entre las letras.

${c(`basics`)}`:'Labels claros en cada blank; no reveles un dato que permita deducir otro blank pendiente.\nEnumeraciones sin orden jurídico obligatorio: `"blanksAnyOrder": true`. Secuencias o procedimientos con orden relevante: orden fijo.\nSi el orden de los inputs en pantalla no importa: `"shuffleBlankOrder": true` (omitir en prelaciones).',p=r===`ladder_adaptive`?`
  "ladderAdaptive": true,`:``,m=(t.topicCode??``).trim(),h=t.topicTitle?.trim(),g=m?h?`Tema ${m} · ${h}`:`Tema ${m}`:h||`Documento de estudio`,_=t.documentContent?.trim()||`(Pega aquí el contenido del tema o del resumen didáctico.)`,v=(h||`Conceptos básicos`).replace(/\\/g,`\\\\`).replace(/"/g,`\\"`),y=m?`Identifica el test con \`studyRole\` + \`topicCode\` (finalidad didáctica; no uses format "basics").
${u}

{
  "schemaVersion": 1,
  "kind": "quiz",
  "format": "${l}",${p}
  "studyRole": "conceptos_basicos",
  "topicCode": "${m}",
  "title": "Tema ${m} · Conceptos básicos",
  "description": "Conocimientos fundamentales del tema ${m}.",
  "tags": ["tema-${m}", "conceptos-basicos"],
  "questions": [ /* … */ ]
}

No cambies el \`topicCode\` «${m}» ni \`"studyRole": "conceptos_basicos"\`.`:`Identifica el test con \`studyRole\` «conceptos_basicos» (sin topicCode: el documento no es un tema numerado del temario).
${u}

{
  "schemaVersion": 1,
  "kind": "quiz",
  "format": "${l}",${p}
  "studyRole": "conceptos_basicos",
  "title": "${v} · Conceptos básicos",
  "description": "Conocimientos fundamentales del material.",
  "tags": ["conceptos-basicos"],
  "questions": [ /* … */ ]
}

No quites \`"studyRole": "conceptos_basicos"\`. No inventes un topicCode.`,b=o?`Genera ≈${s} preguntas (≈${s} niveles, una unidad coherente por nivel) como regla general.

Si el material no da para tanto, genera menos; no inventes preguntas de relleno.

Distingue **preguntas** de **inputs (blanks)**: una pregunta puede tener varios blanks (1–4 salvo enumeraciones inseparables), pero cada nivel debe seguir siendo una unidad abarcable.`:`Genera ≈${s} preguntas como regla general.

Si el material no da para tanto, genera menos; no inventes preguntas de relleno.`;return e(`conceptos-basicos-tema`,{missingSlot:`empty`,slots:{bannerTema:m?` del tema`:``,targetCount:String(s),countSection:b,ladderOrderNote:o?"; `level` sigue ese mismo orden":``,weeklyNote:m?`, porque posteriormente se incorporará a un test semanal junto con preguntas de otros temas`:``,mcqEnunciadoExtra:d?`
- En MCQ, tampoco deben poder responderse identificando la opción más larga, más profesional, más matizada o menos categórica.`:``,formatHints:u,presentationRules:f,contractBlock:y,ladderCountNote:o?` / niveles sin relleno`:``,mcqAutocheckExtra:d?`
- ¿Las opciones MCQ cumplen la autorrevisión de calidad pedagógica (sin pistas de redacción)?`:``,temaLine:g,materialSection:_}})}function p(e){let t=e.replace(/\D/g,``);if(!t)return null;let n=Number.parseInt(t,10);return Number.isFinite(n)?Math.min(200,Math.max(1,n)):null}function m(t,n){let r=n?.asLevels?`preguntas / niveles`:`preguntas`;return e(`quiz-question-count`,{missingSlot:`empty`,slots:{count:String(t),unit:r}})}export{r as a,l as i,m as n,f as r,p as t};