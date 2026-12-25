import{d as e}from"./learningUi-C7sSP1Ar.js";var t=`Entrega del resultado (obligatorio, Canvas de texto plano):
Devuélveme siempre el resultado dentro de un Canvas de texto plano (ChatGPT Canvas en modo código o texto plano). No lo dejes solo en el chat ni como texto renderizado.

Dentro del Canvas:
- Solo el contenido pedido (JSON, Markdown, Mermaid o el texto solicitado), sin prosa, saludos ni explicaciones alrededor.
- Texto plano copiable tal cual: sin escapes raros (\`{\\\`, \`\\"\`), sin entidades HTML (\`&#x20;\`) y sin formato enriquecido que estropee el pegado.
- No envuelvas el contenido en markdown extra fuera de lo que el propio formato exija. Si pides Markdown, el Canvas contiene el fuente Markdown.

Debo poder copiar y pegar el texto del Canvas o descargar el archivo.

Si antes necesitas preguntarme algo, hazlo en el chat. Cuando generes el resultado, ponlo en el Canvas.

Si no puedes abrir un Canvas, usa un único bloque de código de texto plano y nada más en la respuesta.`;function n(){return e(`plain-text-canvas`)??`Entrega del resultado (obligatorio, Canvas de texto plano):
Devuélveme siempre el resultado dentro de un Canvas de texto plano (ChatGPT Canvas en modo código o texto plano). No lo dejes solo en el chat ni como texto renderizado.

Dentro del Canvas:
- Solo el contenido pedido (JSON, Markdown, Mermaid o el texto solicitado), sin prosa, saludos ni explicaciones alrededor.
- Texto plano copiable tal cual: sin escapes raros (\`{\\\`, \`\\"\`), sin entidades HTML (\`&#x20;\`) y sin formato enriquecido que estropee el pegado.
- No envuelvas el contenido en markdown extra fuera de lo que el propio formato exija. Si pides Markdown, el Canvas contiene el fuente Markdown.

Debo poder copiar y pegar el texto del Canvas o descargar el archivo.

Si antes necesitas preguntarme algo, hazlo en el chat. Cuando generes el resultado, ponlo en el Canvas.

Si no puedes abrir un Canvas, usa un único bloque de código de texto plano y nada más en la respuesta.`}function r(e,t){return e.includes(t)?e.split(t).join(``):e}function i(e){let i=n(),a=r(e,i);return i!==`Entrega del resultado (obligatorio, Canvas de texto plano):
Devuélveme siempre el resultado dentro de un Canvas de texto plano (ChatGPT Canvas en modo código o texto plano). No lo dejes solo en el chat ni como texto renderizado.

Dentro del Canvas:
- Solo el contenido pedido (JSON, Markdown, Mermaid o el texto solicitado), sin prosa, saludos ni explicaciones alrededor.
- Texto plano copiable tal cual: sin escapes raros (\`{\\\`, \`\\"\`), sin entidades HTML (\`&#x20;\`) y sin formato enriquecido que estropee el pegado.
- No envuelvas el contenido en markdown extra fuera de lo que el propio formato exija. Si pides Markdown, el Canvas contiene el fuente Markdown.

Debo poder copiar y pegar el texto del Canvas o descargar el archivo.

Si antes necesitas preguntarme algo, hazlo en el chat. Cuando generes el resultado, ponlo en el Canvas.

Si no puedes abrir un Canvas, usa un único bloque de código de texto plano y nada más en la respuesta.`&&(a=r(a,t)),a=a.replace(/\n{3,}/g,`

`).replace(/\s+$/,``),a?`${a}\n\n${i}`:i}export{i as t};