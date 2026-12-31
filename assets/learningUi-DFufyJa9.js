import{i as e}from"./rolldown-runtime-COiEfhsA.js";import{i as t,t as n}from"./react-C-U61RdZ.js";import{a as r}from"./keys-BALLe1U6.js";var i=16384;function a(e){return new TextEncoder().encode(e).length}function o(e){let t;try{t=JSON.stringify(e)}catch{throw Error(`stimulus no se puede serializar.`)}return a(t)}function s(e,t){if(t<=0||t>=e.length)return!0;let n=e.charCodeAt(t-1),r=e.charCodeAt(t);return!(n>=55296&&n<=56319&&r>=56320&&r<=57343)}function c(e,t,n){if(!s(e,t)||!s(e,n))throw Error(`stimulus.range no puede partir un par sustituto UTF-16.`)}var l=new Set([`v`,`kind`,`text`,`mono`,`range`,`highlight`]),ee=new Set([`start`,`end`]),te=new Set([`text`,`occurrence`]);function ne(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function u(e,t,n){for(let r of Object.keys(e))if(!t.has(r))throw Error(`${n}.${r} no está admitido.`)}function d(e){return typeof e!=`number`||!Number.isFinite(e)||Math.floor(e)!==e?null:e}function re(e){if(o(e)>16384)throw Error(`stimulus supera el tamaño máximo (${i} bytes UTF-8).`)}function ie(e,t){if(!t)return[];let n=[],r=0;for(;r<=e.length-t.length;){let i=e.indexOf(t,r);if(i<0)break;n.push(i),r=i+1}return n}function ae(e,t,n){if(t<0||n>e.length||t>=n)throw Error(`stimulus.range es inválido (inicio inclusivo, fin exclusivo, dentro del texto).`);return c(e,t,n),{start:t,end:n}}function oe(e,t){if(u(t,te,`stimulus.highlight`),typeof t.text!=`string`)throw Error(`stimulus.highlight.text debe ser un string.`);let n=t.text;if(!n)throw Error(`stimulus.highlight.text no puede estar vacío.`);if(n.length>400)throw Error(`stimulus.highlight.text es demasiado largo.`);let r=ie(e,n);if(r.length===0)throw Error(`stimulus.highlight.text no aparece en stimulus.text (coincidencia exacta).`);let i=t.occurrence,a=1;if(i!==void 0){let e=d(i);if(e==null||e<1)throw Error(`stimulus.highlight.occurrence debe ser un entero ≥ 1.`);a=e}else if(r.length>1)throw Error(`stimulus.highlight.text aparece varias veces; indica occurrence (1 = primera, de izquierda a derecha).`);let o=r[a-1];if(o==null)throw Error(`stimulus.highlight.occurrence ${a} no existe (hay ${r.length}).`);return ae(e,o,o+n.length)}function se(e){if(u(e,l,`stimulus`),e.v!==1)throw Error(`stimulus.v debe ser 1.`);if(e.kind!==`highlightedText`)throw Error(`stimulus.kind no está implementado.`);if(typeof e.text!=`string`)throw Error(`stimulus.text debe ser un string.`);let t=e.text;if(!t)throw Error(`stimulus.text no puede estar vacío.`);if(t.length>400)throw Error(`stimulus.text supera 400 caracteres.`);if(e.mono!==void 0&&typeof e.mono!=`boolean`)throw Error(`stimulus.mono debe ser boolean.`);let n=e.mono===!0,r=e.range!==void 0,i=e.highlight!==void 0;if(r&&i)throw Error(`stimulus no puede traer range y highlight a la vez.`);if(!r&&!i)throw Error(`stimulus necesita range o highlight.`);let a;if(r){if(!ne(e.range))throw Error(`stimulus.range debe ser un objeto.`);u(e.range,ee,`stimulus.range`);let n=d(e.range.start),r=d(e.range.end);if(n==null||r==null)throw Error(`stimulus.range.start y end deben ser enteros.`);a=ae(t,n,r)}else{if(!ne(e.highlight))throw Error(`stimulus.highlight debe ser un objeto.`);a=oe(t,e.highlight)}return{v:1,kind:`highlightedText`,text:t,mono:n,range:a}}function ce(e){re(e)}function le(e){let t=1;for(let n of e.children)t+=le(n);return t}function f(e){switch(e.kind){case`highlightedText`:case`text`:return 1;case`flow`:case`segments`:return e.items.length;case`compare`:return e.items.length;case`timeline`:return e.events.length+e.intervals.length;case`table`:return e.rows.reduce((e,t)=>e+t.length,0);case`hierarchy`:return le(e.root);case`stack`:return e.children.reduce((e,t)=>e+f(t),0);default:return 0}}function ue(e){if(f(e)>40)throw Error(`stimulus supera el máximo de 40 nodos.`)}function p(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function m(e,t,n){for(let r of Object.keys(e))if(!t.has(r))throw Error(`${n}.${r} no está admitido.`)}function h(e,t,n){if(typeof e!=`string`)throw Error(`${t} debe ser un string.`);if(!e)throw Error(`${t} no puede estar vacío.`);if(e.length>n)throw Error(`${t} supera ${n} caracteres.`);return e}function de(e,t){if(e===void 0)return!1;if(typeof e!=`boolean`)throw Error(`${t} debe ser boolean.`);return e}var fe=new Set([`v`,`kind`,`text`,`tone`]),pe=new Set([`v`,`kind`,`children`]),me=new Set([`plain`,`note`]);function he(e){if(m(e,fe,`stimulus`),e.v!==1)throw Error(`stimulus.v debe ser 1.`);if(e.kind!==`text`)throw Error(`stimulus.kind no coincide.`);let t=`plain`;if(e.tone!==void 0){if(typeof e.tone!=`string`||!me.has(e.tone))throw Error(`stimulus.tone debe ser plain o note.`);t=e.tone}return{v:1,kind:`text`,text:h(e.text,`stimulus.text`,160),tone:t}}function ge(e,t){if(m(e,pe,`stimulus`),e.v!==1)throw Error(`stimulus.v debe ser 1.`);if(e.kind!==`stack`)throw Error(`stimulus.kind no coincide.`);if(!Array.isArray(e.children))throw Error(`stimulus.children debe ser una lista.`);if(e.children.length<2||e.children.length>4)throw Error(`stimulus.children debe tener entre 2 y 4 bloques.`);return{v:1,kind:`stack`,children:e.children.map((e,n)=>{if(!p(e))throw Error(`stimulus.children[${n}] debe ser un objeto.`);if(e.kind===`stack`)throw Error(`stimulus.stack no admite otro stack.`);try{return t(e)}catch(e){let t=e instanceof Error?e.message:`bloque inválido.`;throw Error(`stimulus.children[${n}]: ${t}`)}})}}var _e=new Set([`text`,`unknown`,`highlight`,`detail`]);function g(e,t,n){if(!p(e))throw Error(`${t} debe ser un objeto.`);m(e,n?new Set([..._e,...n]):_e,t);let r=de(e.unknown,`${t}.unknown`),i=de(e.highlight,`${t}.highlight`),a=e.text!==void 0;if(r&&a)throw Error(`${t}: text y unknown no pueden ir juntos.`);if(!r&&!a)throw Error(`${t}: hace falta text o unknown: true.`);let o={unknown:r,highlight:i};return r||(o.text=h(e.text,`${t}.text`,160)),e.detail!==void 0&&(o.detail=h(e.detail,`${t}.detail`,160)),o}function _(e){let t={};return e.unknown?t.unknown=!0:t.text=e.text,e.highlight&&(t.highlight=!0),e.detail&&(t.detail=e.detail),t}function v(e){return{detail:e.detail??null,highlight:e.highlight===!0,text:e.unknown?null:e.text??null,unknown:e.unknown===!0}}var ve=new Set([`v`,`kind`,`items`]),ye=new Set([`title`]);function be(e){if(m(e,ve,`stimulus`),e.v!==1)throw Error(`stimulus.v debe ser 1.`);if(e.kind!==`compare`)throw Error(`stimulus.kind no coincide.`);if(!Array.isArray(e.items))throw Error(`stimulus.items debe ser una lista.`);if(e.items.length<2||e.items.length>4)throw Error(`stimulus.items debe tener entre 2 y 4 conceptos.`);return{v:1,kind:`compare`,items:e.items.map((e,t)=>{let n=g(e,`stimulus.items[${t}]`,ye),r=h(e.title,`stimulus.items[${t}].title`,80);return{...n,title:r}})}}var xe=new Set([`v`,`kind`,`root`]),Se=new Set([`children`]);function y(e,t,n,r){if(n>3)throw Error(`stimulus supera la profundidad máxima (3).`);if(r.n+=1,r.n>16)throw Error(`stimulus.hierarchy supera 16 nodos.`);let i=g(e,t,Se),a=e,o=[];if(a.children!==void 0){if(!Array.isArray(a.children))throw Error(`${t}.children debe ser una lista.`);o=a.children.map((e,i)=>y(e,`${t}.children[${i}]`,n+1,r))}return{...i,children:o}}function Ce(e){if(m(e,xe,`stimulus`),e.v!==1)throw Error(`stimulus.v debe ser 1.`);if(e.kind!==`hierarchy`)throw Error(`stimulus.kind no coincide.`);return{v:1,kind:`hierarchy`,root:y(e.root,`stimulus.root`,1,{n:0})}}var we=new Set([`v`,`kind`,`orientation`,`items`]),Te=new Set([`v`,`kind`,`items`]),Ee=new Set([`auto`,`vertical`,`horizontal`]);function b(e,t,n,r){if(!Array.isArray(e))throw Error(`${t} debe ser una lista.`);if(e.length<n||e.length>r)throw Error(`${t} debe tener entre ${n} y ${r} elementos.`);return e.map((e,n)=>g(e,`${t}[${n}]`))}function x(e,t,n){if(m(e,n,`stimulus`),e.v!==1)throw Error(`stimulus.v debe ser 1.`);if(e.kind!==t)throw Error(`stimulus.kind no coincide.`)}function De(e){x(e,`flow`,we);let t=`auto`;if(e.orientation!==void 0){if(typeof e.orientation!=`string`||!Ee.has(e.orientation))throw Error(`stimulus.orientation debe ser auto, vertical u horizontal.`);t=e.orientation}return{v:1,kind:`flow`,orientation:t,items:b(e.items,`stimulus.items`,2,8)}}function Oe(e){return x(e,`segments`,Te),{v:1,kind:`segments`,items:b(e.items,`stimulus.items`,2,12)}}var ke=new Set([`v`,`kind`,`headers`,`rows`]);function Ae(e){if(m(e,ke,`stimulus`),e.v!==1)throw Error(`stimulus.v debe ser 1.`);if(e.kind!==`table`)throw Error(`stimulus.kind no coincide.`);if(!Array.isArray(e.headers))throw Error(`stimulus.headers debe ser una lista.`);if(e.headers.length<2||e.headers.length>5)throw Error(`stimulus.headers debe tener entre 2 y 5 columnas.`);let t=e.headers.map((e,t)=>h(e,`stimulus.headers[${t}]`,160));if(!Array.isArray(e.rows))throw Error(`stimulus.rows debe ser una lista.`);if(e.rows.length<1||e.rows.length>8)throw Error(`stimulus.rows debe tener entre 1 y 8 filas.`);return{v:1,kind:`table`,headers:t,rows:e.rows.map((e,n)=>{if(!Array.isArray(e))throw Error(`stimulus.rows[${n}] debe ser una lista.`);if(e.length!==t.length)throw Error(`stimulus.rows[${n}] debe tener ${t.length} celdas.`);return e.map((e,t)=>g(e,`stimulus.rows[${n}][${t}]`))})}}var je=new Set([`v`,`kind`,`events`,`intervals`]);function S(e,t){if(!Array.isArray(e))throw Error(`${t} debe ser una lista.`);return e.map((e,n)=>g(e,`${t}[${n}]`))}function Me(e){if(m(e,je,`stimulus`),e.v!==1)throw Error(`stimulus.v debe ser 1.`);if(e.kind!==`timeline`)throw Error(`stimulus.kind no coincide.`);let t=S(e.events,`stimulus.events`);if(t.length<2||t.length>8)throw Error(`stimulus.events debe tener entre 2 y 8 hechos.`);let n=S(e.intervals,`stimulus.intervals`);if(n.length!==t.length-1)throw Error(`stimulus.intervals debe tener exactamente un intervalo entre cada par de hechos.`);return{v:1,kind:`timeline`,events:t,intervals:n}}var C=[{id:`textCodes`,title:`Textos, códigos y segmentos`,description:`Cadenas literales, siglas y bloques independientes.`},{id:`tablesCompare`,title:`Tablas y comparaciones`,description:`Tablas de solo lectura y conceptos enfrentados.`},{id:`procedures`,title:`Procedimientos y diagramas`,description:`Secuencias de pasos o fases.`},{id:`timelines`,title:`Cronologías y plazos`,description:`Hechos ordenados e intervalos entre ellos.`},{id:`hierarchies`,title:`Organigramas y jerarquías`,description:`Relaciones padre-hijo.`},{id:`composition`,title:`Composición visual`,description:`Un stack de 2 a 4 bloques hoja.`}],w='Nodo: `{ "text": "…" }` o `{ "unknown": true }`. Opcional: `highlight: true`, `detail`. No pongas `text` si `unknown` es true.',T={highlightedText:{kind:`highlightedText`,title:`highlightedText`,plainTitle:`Texto con un fragmento resaltado`,family:`textCodes`,didactic:`Úsalo cuando el alumno deba identificar o interpretar un fragmento de un código, cita o cadena, sin revelar qué es ese fragmento.`,promptHint:'`highlightedText`: cadena literal y un rango. `text` (máx. 400), `mono` opcional, `highlight: { "text": "fragmento" }` y `occurrence` si se repite. No uses `range` salvo JSON ya exportado.',properties:[`v`,`kind`,`text`,`mono`,`highlight`,`range`],constraints:[`Un solo fragmento resaltado.`,`Índices UTF-16; no partir pares sustitutos.`],exampleAuthoring:{v:1,kind:`highlightedText`,text:`ABC-12/XY`,mono:!0,highlight:{text:`12`}},capability:`stimulus-v1`,leaf:!0,dependencies:[],parse:se},segments:{kind:`segments`,title:`segments`,plainTitle:`Bloques independientes`,family:`textCodes`,didactic:`Úsalo para siglas, códigos o enumeraciones cuyos elementos no forman una secuencia causal.`,promptHint:`\`segments\`: 2–12 \`items\`. ${w} Sin conectores de secuencia.`,properties:[`v`,`kind`,`items`],constraints:[`2 a 12 bloques.`,`No implica orden de procedimiento.`],exampleAuthoring:{v:1,kind:`segments`,items:[{text:`A`},{text:`D`},{text:`O`,highlight:!0}]},capability:`stimulus-v2`,leaf:!0,dependencies:[],parse:Oe},text:{kind:`text`,title:`text`,plainTitle:`Texto complementario`,family:`textCodes`,didactic:`Úsalo como rótulo o nota breve junto a otro bloque. No sustituye al enunciado.`,promptHint:"`text`: `text` (máx. 160) y `tone` opcional `plain` | `note`. Solo dentro de `stack` o como hoja del catálogo.",properties:[`v`,`kind`,`text`,`tone`],constraints:[`No oculta respuestas.`,`No lleva highlight.`],exampleAuthoring:{v:1,kind:`text`,text:`Clasificación económica del gasto`,tone:`note`},capability:`stimulus-v2`,leaf:!0,dependencies:[],parse:he},table:{kind:`table`,title:`table`,plainTitle:`Tabla didáctica`,family:`tablesCompare`,didactic:`Úsalo para clasificaciones, plazos o cuantías en filas y columnas. Es solo lectura: no es QuizTabla.`,promptHint:`\`table\`: \`headers\` (2–5 strings) y \`rows\` (1–8) de nodos. ${w}`,properties:[`v`,`kind`,`headers`,`rows`],constraints:[`Sin inputs.`,`Cada fila tiene tantas celdas como cabeceras.`],exampleAuthoring:{v:1,kind:`table`,headers:[`Capítulo`,`Denominación`],rows:[[{text:`I`},{text:`Gastos de personal`}],[{text:`II`},{unknown:!0,highlight:!0}]]},capability:`stimulus-v2`,leaf:!0,dependencies:[],parse:Ae},compare:{kind:`compare`,title:`compare`,plainTitle:`Comparación`,family:`tablesCompare`,didactic:`Úsalo para contrastar dos a cuatro conceptos con el mismo peso visual.`,promptHint:`\`compare\`: 2–4 \`items\` con \`title\` y cuerpo. ${w}`,properties:[`v`,`kind`,`items`,`title`],constraints:[`2 a 4 conceptos.`,`Ningún bloque recibe más énfasis por defecto.`],exampleAuthoring:{v:1,kind:`compare`,items:[{title:`Carrera horizontal`,text:`Progresión por tramos sin cambiar de puesto.`},{title:`Carrera vertical`,unknown:!0,highlight:!0}]},capability:`stimulus-v2`,leaf:!0,dependencies:[],parse:be},flow:{kind:`flow`,title:`flow`,plainTitle:`Secuencia de pasos`,family:`procedures`,didactic:`Úsalo solo cuando el orden de los pasos forme un procedimiento. No lo uses para una enumeración.`,promptHint:`\`flow\`: 2–8 \`items\` y \`orientation\` opcional \`auto\` | \`vertical\` | \`horizontal\`. ${w}`,properties:[`v`,`kind`,`items`,`orientation`],constraints:[`Sin bifurcaciones.`,`Los conectores los pinta la app.`],exampleAuthoring:{v:1,kind:`flow`,items:[{text:`Aprobación del gasto`},{text:`Disposición`},{unknown:!0,highlight:!0},{text:`Pago`}]},capability:`stimulus-v2`,leaf:!0,dependencies:[],parse:De},timeline:{kind:`timeline`,title:`timeline`,plainTitle:`Cronología`,family:`timelines`,didactic:`Úsalo para hechos ordenados y el intervalo entre ellos. No inventes una escala proporcional.`,promptHint:`\`timeline\`: \`events\` (2–8) e \`intervals\` (exactamente events−1). ${w}`,properties:[`v`,`kind`,`events`,`intervals`],constraints:[`El intervalo puede ser el desconocido.`,`Sin escala temporal.`],exampleAuthoring:{v:1,kind:`timeline`,events:[{text:`Notificación`},{text:`Fin del plazo`}],intervals:[{unknown:!0,highlight:!0}]},capability:`stimulus-v2`,leaf:!0,dependencies:[],parse:Me},hierarchy:{kind:`hierarchy`,title:`hierarchy`,plainTitle:`Jerarquía`,family:`hierarchies`,didactic:`Úsalo cuando exista una relación padre-hijo real. No lo uses para una simple agrupación.`,promptHint:`\`hierarchy\`: \`root\` con \`children\`. Profundidad máx. 3, nodos máx. 16. ${w}`,properties:[`v`,`kind`,`root`,`children`],constraints:[`Sin coordenadas ni SVG.`,`Profundidad 3 y 16 nodos.`],exampleAuthoring:{v:1,kind:`hierarchy`,root:{text:`Centro gestor`,children:[{text:`Sección`},{unknown:!0,highlight:!0},{text:`Centro de gastos`}]}},capability:`stimulus-v2`,leaf:!0,dependencies:[],parse:Ce},stack:{kind:`stack`,title:`stack`,plainTitle:`Composición vertical`,family:`composition`,didactic:`Úsalo para apilar 2 a 4 bloques hoja que sirvan al mismo objetivo didáctico.`,promptHint:"`stack`: `children` con 2–4 estímulos hoja. No admite otro `stack`. Incluye `text` y las hojas necesarias.",properties:[`v`,`kind`,`children`],constraints:[`2 a 4 hijos.`,`Sin anidación de stacks.`,`Sin recursión libre.`],exampleAuthoring:{v:1,kind:`stack`,children:[{v:1,kind:`text`,text:`Clasificación económica del gasto`},{v:1,kind:`table`,headers:[`Nivel`,`Dígitos`],rows:[[{text:`Capítulo`},{text:`1`}],[{unknown:!0,highlight:!0},{text:`2`}]]}]},capability:`stimulus-v2`,leaf:!1,dependencies:[`text`],parse:()=>{throw Error(`stimulus.stack se parsea en el registro raíz.`)}}};function E(){return Object.values(T)}function Ne(e){if(e in T)return T[e]}function D(e){return e.map(_)}function O(e){return e.map(v)}function k(e){let t=_(e);return e.children.length>0&&(t.children=e.children.map(k)),t}function A(e){return{...v(e),children:e.children.map(A)}}function j(e){switch(e.kind){case`highlightedText`:return{v:e.v,kind:e.kind,text:e.text,...e.mono?{mono:!0}:{},range:{start:e.range.start,end:e.range.end}};case`flow`:return{v:e.v,kind:e.kind,...e.orientation===`auto`?{}:{orientation:e.orientation},items:D(e.items)};case`table`:return{v:e.v,kind:e.kind,headers:[...e.headers],rows:e.rows.map(D)};case`hierarchy`:return{v:e.v,kind:e.kind,root:k(e.root)};case`timeline`:return{v:e.v,kind:e.kind,events:D(e.events),intervals:D(e.intervals)};case`segments`:return{v:e.v,kind:e.kind,items:D(e.items)};case`compare`:return{v:e.v,kind:e.kind,items:e.items.map(e=>({title:e.title,..._(e)}))};case`text`:return{v:e.v,kind:e.kind,text:e.text,...e.tone===`plain`?{}:{tone:e.tone}};case`stack`:return{v:e.v,kind:e.kind,children:e.children.map(j)};default:return{}}}function M(e){switch(e.kind){case`highlightedText`:return{kind:e.kind,mono:e.mono===!0,range:{end:e.range.end,start:e.range.start},text:e.text,v:e.v};case`flow`:return{items:O(e.items),kind:e.kind,orientation:e.orientation,v:e.v};case`table`:return{headers:[...e.headers],kind:e.kind,rows:e.rows.map(O),v:e.v};case`hierarchy`:return{kind:e.kind,root:A(e.root),v:e.v};case`timeline`:return{events:O(e.events),intervals:O(e.intervals),kind:e.kind,v:e.v};case`segments`:return{items:O(e.items),kind:e.kind,v:e.v};case`compare`:return{items:e.items.map(e=>({...v(e),title:e.title})),kind:e.kind,v:e.v};case`text`:return{kind:e.kind,text:e.text,tone:e.tone,v:e.v};case`stack`:return{children:e.children.map(M),kind:e.kind,v:e.v};default:return{}}}function N(e){return JSON.stringify(M(e))}function Pe(e){try{return JSON.stringify({invalid:!0,raw:e})}catch{return`{"invalid":true}`}}function P(e){let t=e.kind;if(typeof t!=`string`||!t.trim())throw Error(`stimulus.kind es obligatorio.`);if(e.v!==1)throw Error(`stimulus.v debe ser 1.`);let n=Ne(t);if(!n||!n.leaf)throw Error(`stimulus.kind «${t}» no está implementado.`);return n.parse(e)}function F(e){if(ce(e),!p(e))throw Error(`stimulus debe ser un objeto.`);let t=e.kind,n;if(n=t===`stack`?ge(e,P):P(e),ue(n),o(j(n))>16384)throw Error(`stimulus supera el tamaño máximo (${i} bytes UTF-8).`);return n}function Fe(e){if(e==null)return{status:`absent`};try{return{status:`ok`,stimulus:F(e)}}catch(t){return{status:`invalid`,raw:e,error:t instanceof Error?t.message:`stimulus inválido.`}}}var Ie=`⟦part:`;function I(e){return`${Ie}${e}⟧`}var L=/⟦part:([a-z0-9-]+)⟧/g,Le=/⟦slot:([a-zA-Z0-9_]+)⟧/g;function Re(e){let t=[],n=new Set;for(let r of e.matchAll(L)){let e=r[1];e&&!n.has(e)&&(n.add(e),t.push(e))}return t}function R(e){return new Map(e.map(e=>[e.id,e]))}function ze(e,t,n={}){let r=R(t),i=n.slots??{},a=n.missingSlot??`keep`;return e.replace(L,(e,t)=>{let n=r.get(t);return n?n.body:e}).replace(Le,(e,t)=>Object.prototype.hasOwnProperty.call(i,t)?i[t]??``:a===`empty`?``:e)}function Be(e,t){let n=e.replace(/\s+$/,``),r=t.replace(/\s+$/,``);if(!r)return n;if(!n)return r;if(n.includes(r)){let e=n.split(r).join(``).replace(/\n{3,}/g,`

`).replace(/\s+$/,``);return e?`${e}\n\n${r}`:r}return`${n}\n\n${r}`}function z(e,t,n={}){let r=e.consumers.find(e=>e.id===t);if(!r)throw Error(`Prompt desconocido: ${t}`);let i=ze(r.variableBody,e.parts,n),a=R(e.parts);for(let e of r.suffixPartIds){let t=a.get(e);t&&(i=Be(i,t.body))}return i}function Ve(e){let t=Re(e.variableBody);for(let n of e.suffixPartIds)t.includes(n)||t.push(n);return t}var He={tone:`Tono`,length:`Extensión`,delivery:`Entrega`,pedagogy:`Pedagogía`,contract:`Contrato`,other:`Otra`},B=[`tone`,`length`,`delivery`,`pedagogy`,`contract`,`other`],V={version:3,parts:[{id:`tone-preparador-experto`,kind:`tone`,name:`Preparador experto A1.1100`,body:`Actúa como mi preparador experto para la oposición A1.1100 de la Junta de Andalucía.`,builtIn:!0},{id:`tone-preparador-oposiciones`,kind:`tone`,name:`Preparador de oposiciones A1.1100`,body:`Actúa como mi preparador de oposiciones A1.1100 (Junta de Andalucía).`,builtIn:!0},{id:`tone-editor-tests`,kind:`tone`,name:`Editor didáctico de tests`,body:`Actúa como editor didáctico de tests JSON de opositor.online.`,builtIn:!0},{id:`tone-preparador-desarrollo`,kind:`tone`,name:`Preparador y tribunal (desarrollo)`,body:`Actúa como preparador experto de la oposición A1.1100, Cuerpo Superior de Administradores, especialidad Administradores Generales de la Junta de Andalucía, y adopta también la perspectiva de un tribunal calificador.`,builtIn:!0},{id:`tone-preparador-articulo`,kind:`tone`,name:`Preparador de oposiciones (artículo)`,body:`Actúa como preparador de oposiciones.`,builtIn:!0},{id:`tone-resumen-md`,kind:`tone`,name:`Tono de resúmenes Markdown`,body:`2. Tono, registro y claridad (obligatorio en todo el texto: encabezados, prosa, viñetas, tablas, diagramas y recuadros):
   - Redacta un material de estudio de oposiciones: tono formal, relativamente jurídico, acorde con la materia y con el modo en que están redactados los temas. El resumen expone el contenido; no habla como un colega ni como a un niño.
   - El vocabulario debe ser riguroso y, a la vez, asequible: términos correctos, frases claras y comprensión directa. Ni pedante ni difícil, ni infantil ni coloquial. Mantén el registro y hazlo entendible.
   - Usa el término jurídico, técnico o institucional exacto de la fuente. Enuncia qué es cada concepto, órgano, trámite o figura con su denominación correcta, sin adornos ni énfasis retórico que alteren el sentido.
   - La cercanía va en los ejemplos y en las situaciones prácticas: cuando una regla, un órgano o un procedimiento quede lejos o abstracto, acércalo con un ejemplo o un supuesto concreto que permita ver cómo opera, sin bajar el registro de la exposición ni convertir el ejemplo en una conversación.
   - Puedes explicar el sentido o la finalidad de una regla cuando ayude a comprenderla, en prosa formal y clara.
   - Máximo rigor jurídico: no inventes ni omitas los datos esenciales (plazos, porcentajes, órganos, mayorías, cuantías, excepciones y distinciones). Si la fuente no lo dice, no lo completes.
   - Un aviso, umbral, excepción o dato de examen se nombra por su contenido jurídico, no con una llamada de atención ni con un juicio de importancia ajeno a la fuente.
   - Prohibido: dirigirse al lector como en una conversación o como un colega; tono infantil o de explicación simplona; prosa recargada, pedante o innecesariamente oscura; exclamaciones; muletillas de estudio; comentarios sobre lo que conviene memorizar o sobre el examen; titulares dramáticos; juicios de importancia ajenos al contenido de la fuente.`,builtIn:!0},{id:`length-desarrollo-ideal`,kind:`length`,name:`Extensión del desarrollo ideal`,body:`Como referencia, utiliza una extensión de entre 1.800 y 2.200 palabras, ajustándola a la naturaleza y complejidad del tema.`,builtIn:!0},{id:`plain-text-canvas`,kind:`delivery`,name:`Canvas de texto plano`,body:`Entrega del resultado (obligatorio, Canvas de texto plano):
Devuélveme siempre el resultado dentro de un Canvas de texto plano (ChatGPT Canvas en modo código o texto plano). No lo dejes solo en el chat ni como texto renderizado.

Dentro del Canvas:
- Solo el contenido pedido (JSON, Markdown, Mermaid o el texto solicitado), sin prosa, saludos ni explicaciones alrededor.
- Texto plano copiable tal cual: sin escapes raros (\`{\\\`, \`\\"\`), sin entidades HTML (\`&#x20;\`) y sin formato enriquecido que estropee el pegado.
- No envuelvas el contenido en markdown extra fuera de lo que el propio formato exija. Si pides Markdown, el Canvas contiene el fuente Markdown.

Debo poder copiar y pegar el texto del Canvas o descargar el archivo.

Si antes necesitas preguntarme algo, hazlo en el chat. Cuando generes el resultado, ponlo en el Canvas.

Si no puedes abrir un Canvas, usa un único bloque de código de texto plano y nada más en la respuesta.`,builtIn:!0},{id:`md-output-compatibility`,kind:`delivery`,name:`Compatibilidad Markdown`,body:"Compatibilidad del formato de salida: genera Markdown compatible con opositor.online / estud.io.\n\nFormato base admitido:\n- Markdown / GFM: encabezados, negritas, listas, tablas, citas, enlaces y tachado.\n- Matemáticas KaTeX: inline `$…$` y bloque `$$…$$`.\n- Diagramas Mermaid en fences ```mermaid (código fuente del diagrama). También puedes usar tablas GFM u otros recursos visuales estándar de Markdown cuando ayuden a ver plazos, fases, organigramas o flujos.\n\nBloques visuales enriquecidos (opcionales; fences con language propio):\n- `info` — recuadro informativo (aviso, plazo clave, excepción crítica).\n- `card` — tarjeta de un concepto o fase (`title: Título` en la primera línea).\n- `cards` — cuadrícula de varias tarjetas (cada una empieza con `## Título`).\n- `stats` — estadísticas: una fila por elemento `etiqueta | valor | porcentaje` (porcentaje opcional, 0–100; no lo inventes).\n- `compare` — comparativa con barras (mismo formato de filas que `stats`).\n- `accordion` — acordeón de apartados o preguntas frecuentes (cada ítem con `## Título`).\nDentro de `info`, `card`, `cards` y `accordion` puedes usar Markdown habitual (negritas, listas, enlaces).\n\nRegla de uso (importante): Mermaid, tablas y estos bloques enriquecidos son opcionales. Úsalos solo cuando mejoren de verdad la comprensión o la memorización visual (p. ej. plazos frente a frente, fases, umbrales, un flujo corto). No es necesario usarlos todos ni meter un diagrama, tarjeta o estadística en cada apartado. Prefiere prosa clara y didáctica; si un recurso no aporta, omítelo.\n\nProhibido: HTML, CSS, JavaScript, JSX, componentes propios de la IA, SVG renderizado o estilos CSS de ChatGPT, y cualquier sintaxis visual no listada arriba. Los diagramas van solo como código fuente Mermaid.",builtIn:!0},{id:`quiz-explanation-rules`,kind:`pedagogy`,name:`Explicaciones de tests por niveles`,body:"Cada pregunta de un test por niveles debe llevar `explanationTitle` + `explanation`.\n\n## Título (`explanationTitle`) — obligatorio\n\nNombre corto del **concepto** que se estudia en ese nivel. Es la etiqueta de la card en «Explicaciones» y del briefing.\n\n- Correcto: «Procedimiento abierto simplificado en obras», «Supervisión de obra», «Umbral SARA suministros AGE».\n- Prohibido: copiar, truncar o parafrasear el enunciado/pregunta (`prompt`). No uses interrogaciones ni «¿A partir de…?».\n- Una línea, sin punto final si no hace falta; no cites solo el artículo («Art. 159 LCSP»).\n\n## Texto (`explanation`) — desarrollo didáctico\n\n2–4 frases que enseñen: **qué es** el concepto, **para qué sirve** el dato/umbral/cifra y **cómo afecta** (procedimiento, órgano, ámbito, consecuencia jurídica). El dato clave (cifra, plazo, denominación…) va **dentro del texto, en negrita** (`**dato**`). Puedes citar el artículo en el cuerpo, pero la explicación no puede reducirse a la cita.\n\n- Correcto: «El procedimiento abierto simplificado (art. 159 LCSP) acorta plazos y documentación cuando el valor estimado no supera ciertos umbrales. En suministros y servicios de la AGE sujetos a regulación armonizada, el tope es **140.000 €** (sin IVA). Por encima hay que usar el abierto ordinario u otro procedimiento adecuado.»\n- Incorrecto (dato suelto, no explica): «LCSP art. 159: 140.000.»\n- Incorrecto (solo cita + negrita): «Art. 21.3 LPAC: plazo máximo de **3 meses**.»\n- Prohibido: pegar el enunciado en el cuerpo; añadir debajo una línea `Respuesta: …` / `**Respuesta:** …` que repita el dato aparte.\n\nSi hay varios datos (sigla + nombre, etc.), resalta cada uno en negrita dentro del desarrollo; no listes «Respuesta:» al final.\n\nNo uses `aclaracion`, `aclaracionTitulo` ni `aclaracionAnnotations`: son campos incompatibles con los tests por niveles y la app los marca como error en la card.",builtIn:!0},{id:`conceptos-explanation-rules`,kind:`pedagogy`,name:`Explicaciones de conceptos básicos`,body:`### Explicaciones (obligatorias)

Cada pregunta debe incluir:

- \`explanationTitle\`: nombre breve del concepto, sin interrogaciones y sin repetir el enunciado.
- \`explanation\`: desarrollo didáctico de **2–4 frases**.

La explicación debe enseñar: qué es el concepto, para qué sirve y cómo funciona o afecta jurídicamente.

Marca en **negrita** todos los datos que se solicitan mediante blanks (y el conocimiento fundamental en MCQ).

**Prohibido** reducir la explicación a cifras, la respuesta suelta, una cita normativa o una reformulación del enunciado.`,builtIn:!0},{id:`quiz-self-contained-questions`,kind:`pedagogy`,name:`Preguntas autosuficientes`,body:`## Preguntas autosuficientes (obligatorio)

Cada pregunta debe entenderse por sí sola, fuera del contexto del tema. Los repasos mezclan preguntas de distintos temas estudiadas semanas antes.

- No menciones «el tema», «este tema», «el documento», «el material» ni expresiones como «según lo estudiado» o «en este apartado».
- No des por hecho que quien responde acaba de estudiar ese contenido ni que ha leído las preguntas anteriores.
- Cuando el concepto pueda resultar ambiguo aislado, añade una pista mínima de contexto: el ámbito, la institución, la norma o la materia a la que pertenece.
- Esa pista sitúa la pregunta, pero no revela la respuesta ni alarga el enunciado sin necesidad.
- Ejemplo: en lugar de «¿Cuál es la diferencia entre grupos formales e informales?», escribe «En el ámbito laboral, ¿cuál es la diferencia entre grupos formales e informales?».
- En párrafos con huecos y tablas, el propio fragmento o el título de la tabla debe identificar de qué trata.
- En un caso práctico, las preguntas pueden remitir al supuesto de ese mismo test, pero no al tema del que procede.`,builtIn:!0},{id:`mcq-pedagogy-common`,kind:`pedagogy`,name:`Calidad pedagógica MCQ (común)`,body:`## Calidad pedagógica MCQ (obligatorio)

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

Los distractores representan satisfacción laboral, competencia profesional y compromiso organizacional. Las cuatro opciones tienen registro profesional, extensión comparable y estructura similar. Para acertar hay que distinguir los conceptos.`,builtIn:!0},{id:`mcq-pedagogy-basics`,kind:`pedagogy`,name:`MCQ · conceptos básicos`,body:`### Adaptación: conceptos básicos

Mantén la finalidad de esta modalidad: adquirir y consolidar los conocimientos fundamentales de una primera vuelta.

- Evalúa conceptos esenciales, con enunciados claros y directos.
- Construye distractores a partir de conceptos relacionados.
- Evita detalles secundarios y excepciones poco relevantes.
- No incrementes artificialmente la dificultad del temario.
- Exige conocer el concepto para identificar la correcta.

El estudiante debe poder superar el test después de comprender los fundamentos. No debe poder superarlo aplicando solo estrategias de descarte lingüístico.

La progresión de dificultad, si la hay, depende del conocimiento. Nunca de que las alternativas iniciales sean de peor calidad.`,builtIn:!0},{id:`mcq-pedagogy-general`,kind:`pedagogy`,name:`MCQ · test general`,body:`### Adaptación: test general o de profundización

Además de las reglas comunes, puedes evaluar diferencias más precisas entre conceptos, relaciones entre instituciones, requisitos y efectos, competencias y procedimientos, matices normativos relevantes y aplicación práctica.

La dificultad debe proceder del conocimiento exigido. No la fabriques con redacción confusa ni con distractores de peor calidad en las primeras preguntas.`,builtIn:!0},{id:`mcq-pedagogy-exam`,kind:`pedagogy`,name:`MCQ · examen`,body:`### Adaptación: exigencia de examen u oposición

Mantén el nivel de una pregunta de examen u oposición.

Los distractores pueden presentar diferencias jurídicas o técnicas más sutiles, siempre que sean relevantes, objetivas y estén respaldadas por el material.

La dificultad debe proceder del conocimiento exigido. No la fabriques con redacción deliberadamente confusa ni con opciones manifiestamente descartables.`,builtIn:!0},{id:`mcq-pedagogy-mixed`,kind:`pedagogy`,name:`MCQ · test mixto`,body:`### Adaptación: ítems MCQ dentro de un test mixto

Aplica este estándar solo a las preguntas con opciones (\`format\`: \`"mcq"\` o choices). No alteres las reglas propias de fill, tabla u otros formatos de respuesta escrita.

Si un nivel o una categoría incluye MCQ, esas opciones deben cumplir el mismo estándar de calidad que un test MCQ general: la progresión no puede basarse en distractores peores en los primeros ítems.`,builtIn:!0},{id:`week-pack-article-structure`,kind:`contract`,name:`Estructura de artículos (week pack)`,body:'## Cómo estructurar cada artículo (obligatorio)\n\n1. **Un elemento JSON por cada artículo legal** (49 ≠ 54 ≠ 1.3; el art. 5 del RGPD ≠ el art. 5 del Estatuto de los Trabajadores). Nunca fusiones varios números de la misma ley en uno solo, ni dos normas distintas aunque compartan número.\n2. **`title`**: solo el **número** del artículo (`"49"`, `"37.2"`, `"52 bis"`). **Prohibido** poner «Art.», «Artículo» ni el nombre de la ley en `title` (la ley va en `law`).\n3. **Apartados numerados** del artículo (1., 2., 3. o «Apartado 1»…): van en `sections[]`, cada uno con `title` (p. ej. "1") y `answer` (texto de ese apartado). El `answer` raíz puede ser el texto completo o el concatenado coherente.\n4. **Enumeraciones / listados** dentro de un apartado (a), b), c); 1.ª, 2.ª; guiones…): **NO** crees un section por cada letra. Déjalas dentro del texto del apartado (o del artículo si no hay apartados).\n5. Si el artículo es un único bloque sin apartados numerados → un solo objeto sin `sections` (o sections vacío) con el texto íntegro en `answer`.\n6. `tags`: solo etiquetas cortas (p. ej. "ET", "LCSP"). **Prohibido** poner URLs en tags.\n7. Fuente: **BOE** consolidado; si no, BOJA / boletín oficial equivalente. No inventes ni parafrasees.',builtIn:!0},{id:`week-pack-study-prefs`,kind:`other`,name:`Preferencias de estudio de referencia`,body:`### Preferencias de referencia (si el usuario no indica otra cosa)

- Ventana **visible** del horario: la de la app (arriba). Eso **no** obliga a llenar todas las horas.
- Objetivo aproximado: **~35 h/semana** de estudio, **incluyendo clases**.
- Desayuno alrededor de las **11:00**.
- Comida y descanso: **14:00–16:00**.
- Descansos de ~**15 min** cada dos horas de estudio.
- Clase habitual CEAPRO: **jueves 16:30–20:00** (bloque \`red\`, sin \`items\`).
- Se puede estudiar el **sábado**.
- **Domingo** preferentemente de descanso, **salvo que el domingo esté entre los días de estudio elegidos**.
- Los **días de estudio** que el usuario marcó en la app **prevalecen** sobre estas preferencias: no dejes un día de estudio vacío ni programes un día de descanso.
- Estas preferencias **no** se imponen si el usuario indica excepciones en el mensaje.`,builtIn:!0}],consumers:[{id:`quiz-mcq`,name:`Test de opciones (MCQ)`,group:`Crear test`,variableBody:`⟦part:tone-preparador-experto⟧ Quiero un test JSON de opciones (opositor.online) sobre el documento adjunto.

## Objetivo didáctico

Preguntas de examen: conceptos clave, plazos, porcentajes, órganos competentes, excepciones y distinciones que suelen confundirse.
Enunciados claros y autoexplicativos (sin ambigüedad); si citas un artículo, hazlo entre paréntesis al final.
No inventes datos: basate solo en el material adjunto.
La dificultad debe estar en el conocimiento evaluado. Quien no haya estudiado no debe poder acertar identificando la opción más larga, más profesional o menos categórica.

## Formato de salida

Devuelve SOLO JSON válido (sin markdown envolvente), con este contrato:

{
  "schemaVersion": 1,
  "kind": "quiz",
  "format": "mcq",
  "title": "Test tema [N] · [título corto]",
  "description": "…",
  "tags": ["tema-N", "…"],
  "questions": [
    {
      "number": 1,
      "prompt": "¿Pregunta?",
      "choices": [
        { "key": "a", "text": "Opción A" },
        { "key": "b", "text": "Opción B" },
        { "key": "c", "text": "Opción C" },
        { "key": "d", "text": "Opción D" }
      ],
      "correctKey": "a",
      "explanation": "Por qué es correcta (cita breve de la norma)."
    }
  ]
}

El JSON anterior es solo el contrato de forma. No copies \`correctKey: "a"\` como patrón.

## Reglas

- 4 opciones (a–d) salvo que el material justifique 3.
- Una sola correcta.
- 15–25 preguntas si el tema lo permite; si es corto, las que quepan sin relleno.
- Orden: number 1 = lo más importante / más probable en examen; luego de más a menos peso. Sin relleno al final.
- title con número de tema si se conoce; tags con el código de tema cuando exista.
- Sin introducciones ni texto fuera del JSON.

⟦part:quiz-self-contained-questions⟧

⟦part:mcq-pedagogy-common⟧

⟦part:mcq-pedagogy-general⟧`,suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`quiz-fill`,name:`Test de rellenar huecos`,group:`Crear test`,variableBody:`⟦part:tone-preparador-oposiciones⟧ Quiero un test JSON de rellenar huecos (opositor.online) sobre el material adjunto.

## Objetivo didáctico

Preguntas donde hay que escribir la respuesta (plazos, cuantías, órganos, siglas + nombre…).
Enunciados claros; cita el artículo entre paréntesis al final si aplica.
No inventes datos: basate solo en el material adjunto.

## Formato de salida

Devuelve SOLO JSON válido (sin markdown envolvente), con este contrato:

{
  "schemaVersion": 1,
  "kind": "quiz",
  "format": "fill",
  "title": "…",
  "tags": ["…"],
  "fillProgressiveLevels": false,
  "questions": [
    {
      "number": 1,
      "prompt": "Enunciado",
      "format": "fill",
      "blanks": [
        {
          "id": "1",
          "label": "opcional",
          "accepted": ["respuesta canónica", "variante"],
          "keywords": ["opcionales"],
          "caseWords": ["SoloSiExigenMayúsculas"]
        }
      ]
    }
  ]
}

## Reglas

- Cada blank: id único, accepted[] (1+). keywords[] opcional.
- Por defecto las mayúsculas NO cuentan. Si un nombre propio debe llevar mayúsculas concretas, pon esas palabras en caseWords (p. ej. ["Administración", "Estado"]). No uses caseWords en frases comunes («punto de acceso…»).
- Varios objetos en blanks = varios inputs en la misma pregunta (p. ej. Sigla + Nombre).
- Si el orden entre huecos NO importa (listar N conceptos), pon blanksAnyOrder: true en la pregunta. Cada respuesta se empareja con un blank aún libre; no vale repetir la misma.
- shuffleBlankOrder: true = barajar el orden visual de los inputs (lista). Omítelo si el orden es jurídico (prelación, secuencia).
- fillProgressiveLevels: true = ejecutar el fill por niveles (nivel 1 = solo el primer blank; cada nivel añade el siguiente; el final es el fill completo). Ideal para listas largas (a–t). Pon ladderBriefings: true (y opcional ladderBriefingFallback: true) para mostrar antes de cada nivel qué hueco entra; cada blank puede llevar aclaracionTitulo + aclaracion. Con progresión libre: ladderOpenProgression: true.
- caseSensitive: true en la pregunta solo si TODA la respuesta exige mayúsculas exactas.
- Sin texto fuera del JSON.

⟦part:quiz-self-contained-questions⟧`,suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`quiz-fill-inline`,name:`Párrafo con huecos`,group:`Crear test`,variableBody:`⟦part:tone-preparador-oposiciones⟧ Quiero un test JSON de «párrafo con huecos» (opositor.online) sobre el material adjunto.

## Objetivo didáctico

Un fragmento normativo con cifras, órganos, condiciones o expresiones jurídicas ocultas.
El alumno escribe cada respuesta dentro del párrafo (no en una lista aparte).

## Formato de salida

Devuelve SOLO JSON válido (sin markdown envolvente), con este contrato:

{
  "schemaVersion": 1,
  "kind": "quiz",
  "format": "fill",
  "blankPresentation": "inline",
  "title": "…",
  "tags": ["…"],
  "questions": [
    {
      "number": 1,
      "prompt": "Texto con marcas {{id}} donde van los huecos.",
      "format": "fill",
      "blankPresentation": "inline",
      "blanks": [
        {
          "id": "id",
          "accepted": ["respuesta canónica", "variante"],
          "keywords": ["opcionales"],
          "caseWords": ["SoloSiExigenMayúsculas"]
        }
      ]
    }
  ]
}

## Reglas

- format sigue siendo "fill". blankPresentation: "inline" es obligatorio (en el test o en cada pregunta).
- En prompt, cada hueco es {{id}} con el mismo id del blank.
- Cada blank: id único, accepted[] (1+). keywords[] / caseWords[] / unit opcionales.
- Sin blankPresentation (o "list") los campos salen debajo del enunciado: no lo uses aquí.
- Sin texto fuera del JSON.

⟦part:quiz-self-contained-questions⟧`,suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`quiz-tabla`,name:`Test de tabla / esquema`,group:`Crear test`,variableBody:`⟦part:tone-preparador-oposiciones⟧ Quiero un test JSON de tabla / esquema (opositor.online) sobre el material adjunto.

## Objetivo didáctico

Una tabla (organigrama, cuadro, estructura) donde el título queda visible y el resto de celdas se rellenan de memoria.
No inventes datos: basate solo en el material adjunto.
Usa rowspan/colSpan para celdas fusionadas (como en un organigrama).

## Formato de salida

Devuelve SOLO JSON válido (sin markdown envolvente), con este contrato:

{
  "schemaVersion": 1,
  "kind": "quiz",
  "format": "tabla",
  "title": "…",
  "tags": ["…"],
  "questions": [
    {
      "number": 1,
      "prompt": "Igual que tabla.header (opcional si hay header)",
      "format": "fill",
      "blankPresentation": "tabla",
      "tabla": {
        "header": "Título fijo de la tabla (no se rellena)",
        "columnCount": 3,
        "cells": [
          { "id": "a", "text": "Superior", "row": 0, "col": 0 },
          { "id": "b", "text": "Consejería", "row": 0, "col": 1, "colSpan": 2 }
        ]
      }
    }
  ]
}

## Reglas

- format del test: "tabla".
- Cada pregunta necesita \`tabla\` con header, columnCount y cells[].
- Cada celda: id único, text, row, col; opcionales rowSpan, colSpan.
- Por defecto todas las celdas son huecos. Si alguna debe verse fija: "blank": false.
- Los blanks se generan solos desde las celdas rellenables (accepted = text). Puedes aportar blanks[] con sinónimos (mismo id).
- Desplegable: pon \`blankOptions\` en \`tabla\` (lista ≥2) para que todos los huecos sean selects con esas opciones; o \`options\` en una celda / blank concreto.
- Filas y columnas empiezan en 0 bajo el header.
- No uses "esquema" como format: en la app «esquema» es un diagrama Mermaid de anotaciones.

⟦part:quiz-self-contained-questions⟧`,suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`quiz-ladder`,name:`Test por niveles`,group:`Crear test`,variableBody:`⟦part:tone-preparador-oposiciones⟧ Quiero un test JSON por niveles (opositor.online, format: ladder).

## Objetivo didáctico del enunciado (obligatorio)

El \`prompt\` lo voy a leer un montón de veces al repetir el nivel. Ese tiempo de lectura no puede tirarse a la basura: lo que diga el enunciado tiene que ser lo que debo aprender para la oposición A1.1100, no un relato irrelevante. No se trata de «aprenderme el enunciado del test»; se trata de aprovechar cada lectura para estudiar la definición o la regla que sí entra en el temario.

1. Escríbelo como la formulación canónica del concepto o de la regla: la definición óptima, corta y clara, que conviene interiorizar para el examen.
2. Enunciado y respuesta son una sola unidad de estudio. La definición apunta sin ambigüedad al dato que cierra (el nombre, el plazo, la sigla) y la pregunta solo pide ese dato.
3. Prohibido el caso rocambolesco y la parrafada de consejería («en tu consejería tienes que aplicar…», «te destinan», «quieres concursar», «tramitas un expediente…») cuando no aporta la definición. Ese relato fatiga y no es materia de oposición.
4. Una situación concreta de funcionario solo si ESA situación es la forma más clara y breve de enunciar la regla (el supuesto es la propia definición). Si dudas, usa la definición directa. En la mayoría de ítems gana la definición.
5. Extensión: la definición (una o dos frases) + la pregunta + la cita del artículo o de la norma al final, entre paréntesis. Sin relleno narrativo.

## Explicación (por pregunta)

⟦part:quiz-explanation-rules⟧

## Formato de salida

Devuelve SOLO JSON válido (sin markdown envolvente), con este contrato:

{
  "schemaVersion": 1,
  "kind": "quiz",
  "format": "ladder",
  "title": "…",
  "description": "…",
  "tags": ["niveles", "…"],
  "ladderBriefings": true,
  "ladderBriefingFallback": false,
  "ladderOpenProgression": false,
  "ladderShowCanonicalOnCorrect": false,
  "questions": [
    {
      "number": 1,
      "level": 1,
      "prompt": "Definición corta del concepto. ¿Qué dato cierra esa definición? (art. X / Ley X/Y)",
      "format": "fill",
      "blanks": [
        {
          "id": "1",
          "accepted": ["respuesta canónica", "variante aceptable"],
          "keywords": ["palabras", "clave"]
        }
      ],
      "explanationTitle": "Nombre corto del concepto",
      "explanation": "Desarrollo: qué es, para qué el dato y cómo afecta, con el **dato clave** en negrita.",
      "tags": ["…"]
    }
  ]
}

## Reglas de los enunciados

- Una definición útil para la oposición + una sola pregunta (un dato o un grupo de blanks).
- Si citas artículo o norma, al final entre paréntesis.
- Respuesta = el dato pedido (plazo, denominación, sigla…), no un párrafo.
- keywords: tokens mínimos para autocorrección.
- level: entero 1…n en cada pregunta; 1 = lo más típico/importante (entra primero en los niveles). number debe coincidir con ese orden (1 = más importante). No uses ladderPoolOrder salvo que no puedas poner level.
- Puedes mezclar tipos de ítem en el mismo test: format "fill" (input), "mcq" (opciones) o fill con blankPresentation "tabla" + objeto tabla (celdas; opcional blankOptions para desplegables). El motor del intento elige UI por pregunta.
- Si una pregunta es MCQ, aplica el bloque de calidad pedagógica MCQ de más abajo.
- ladderBriefings: true (por defecto) = antes de cada nivel nuevo se muestra la explicación de esa pregunta (\`explanationTitle\` + \`explanation\`). false = no mostrar esas pantallas.
- ladderBriefingFallback: false (por defecto). true solo si, cuando falte explanation, debe mostrarse pregunta + respuesta canónica.
- ladderOpenProgression: false (por defecto) = hay que superar cada nivel para desbloquear el siguiente; true = se puede ir al nivel final sin completar los anteriores.
- ladderShowCanonicalOnCorrect: false (por defecto) = en el resumen solo se ve lo escrito en aciertos; true = debajo del acierto se muestra también accepted[0] si difiere (útil con keywords o sinónimos).
- Si hay que escribir dos cosas (sigla y nombre), pon dos objetos en blanks, cada uno con su id, label y accepted. La pregunta solo es correcta si todos los huecos aciertan. Un solo dato sigue siendo un solo blank.
- shuffleBlankOrder: true solo en fill lista cuando el orden de los inputs NO es jurídico (p. ej. modalidades sueltas). Omítelo en prelaciones, secuencias o cuando el label indica un puesto (1.º, 2.º…). La corrección sigue por blank.id; el flag solo baraja la UI.
- Mayúsculas: por defecto NO cuentan. Solo si un nombre propio debe llevar mayúsculas concretas, añade caseWords con esas palabras (p. ej. ["Administración", "Estado"]). No pongas caseWords en frases comunes.
- Prohibido generar aclaracion / aclaracionTitulo / aclaracionAnnotations.
- Obligatorio explanationTitle + explanation en cada pregunta (ver reglas arriba).

⟦part:quiz-self-contained-questions⟧

⟦part:mcq-pedagogy-common⟧

⟦part:mcq-pedagogy-mixed⟧

## Ejemplo mínimo (copia de referencia)

{
  "schemaVersion": 1,
  "kind": "quiz",
  "format": "ladder",
  "title": "Normas de la Junta",
  "tags": ["estatuto", "niveles"],
  "ladderBriefings": true,
  "ladderBriefingFallback": false,
  "ladderOpenProgression": false,
  "ladderShowCanonicalOnCorrect": false,
  "questions": [
    {
      "number": 1,
      "level": 1,
      "prompt": "Medida provisional con rango de ley que dicta el Consejo de Gobierno por extraordinaria y urgente necesidad. El Parlamento debe convalidarla en treinta días; si no lo hace expresamente, queda derogada. ¿Qué norma es? (art. 110 EAA)",
      "format": "fill",
      "blanks": [
        {
          "id": "1",
          "accepted": ["Decreto-ley", "decreto-ley", "decreto ley"],
          "keywords": ["decreto", "ley"]
        }
      ],
      "explanationTitle": "Decreto-ley autonómico",
      "explanation": "El art. 110 EAA permite al Consejo de Gobierno dictar, por extraordinaria y urgente necesidad, una medida provisional con rango de ley: el **decreto-ley**. Debe convalidarlo el Parlamento en treinta días; si no lo hace expresamente, queda derogado. Es la vía rápida de legislar en la Junta frente a la ley ordinaria."
    },
    {
      "number": 2,
      "level": 2,
      "prompt": "Si la norma del procedimiento no fija plazo, el máximo para resolver y notificar es… (art. 21.3 LPAC)",
      "format": "fill",
      "blanks": [
        {
          "id": "1",
          "accepted": ["3 meses"],
          "keywords": ["3", "meses"]
        }
      ],
      "explanationTitle": "Plazo máximo sin norma",
      "explanation": "Cuando la norma reguladora del procedimiento no fija un plazo concreto, el art. 21.3 LPAC impone un máximo legal para resolver y notificar: **3 meses**. Ese tope evita que el expediente quede indefinido y marca el dies a quo del silencio administrativo si procede."
    }
  ]
}

## Material a convertir en preguntas

…`,suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`quiz-categorias`,name:`Test por categorías`,group:`Crear test`,variableBody:`⟦part:tone-preparador-oposiciones⟧ Quiero un test JSON por categorías (opositor.online, format: categorias).

Reglas:
- schemaVersion: 1, kind: "quiz", format: "categorias".
- sections[]: cada subcategoría con id, title, order (1…n) y questionIds[] (orden del subtest).
- fullRunOrder[]: ids de todas las preguntas en el orden del test completo (debe mezclar categorías; no es «acabar una y pasar a la siguiente»).
- questions[]: ítems fill o mcq con id estable; fill: blanks con accepted[].
- Cada pregunta debe aparecer en exactamente una section y en fullRunOrder.
- Si una pregunta es MCQ, aplica el bloque de calidad pedagógica MCQ de más abajo.
- Devuelve solo JSON válido (sin markdown).

⟦part:quiz-self-contained-questions⟧

⟦part:mcq-pedagogy-common⟧

⟦part:mcq-pedagogy-mixed⟧

## Ejemplo mínimo (copia de referencia)

{
  "schemaVersion": 1,
  "kind": "quiz",
  "format": "categorias",
  "title": "Siglas por categorías",
  "tags": ["siglas"],
  "sections": [
    {
      "id": "nivel-0",
      "title": "Nivel 0 — Marco constitucional",
      "order": 1,
      "questionIds": ["q1", "q2"]
    },
    {
      "id": "nivel-1",
      "title": "Nivel 1 — Órganos y normas",
      "order": 2,
      "questionIds": ["q3"]
    }
  ],
  "fullRunOrder": ["q1", "q3", "q2"],
  "questions": [
    {
      "id": "q1",
      "number": 1,
      "prompt": "¿Qué significa CE?",
      "format": "fill",
      "blanks": [{ "id": "1", "accepted": ["Constitución Española"] }]
    },
    {
      "id": "q2",
      "number": 2,
      "prompt": "¿Qué significa BOE?",
      "format": "fill",
      "blanks": [{ "id": "1", "accepted": ["Boletín Oficial del Estado"] }]
    },
    {
      "id": "q3",
      "number": 3,
      "prompt": "¿Qué significa TC?",
      "format": "fill",
      "blanks": [{ "id": "1", "accepted": ["Tribunal Constitucional"] }]
    }
  ]
}`,suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`quiz-caso`,name:`Caso práctico`,group:`Crear test`,variableBody:`⟦part:tone-preparador-experto⟧ Quiero un caso práctico JSON (opositor.online) sobre el material adjunto.

## Objetivo didáctico

Un supuesto realista en "passage" y preguntas de opciones sobre ese supuesto (plazos, órganos, efectos, excepciones).
No inventes datos: basate solo en el material adjunto.
La dificultad debe estar en aplicar el material al supuesto. Quien no haya estudiado no debe poder acertar identificando la opción más larga, más profesional o menos categórica.

## Formato de salida

Devuelve SOLO JSON válido (sin markdown envolvente), con este contrato:

{
  "schemaVersion": 1,
  "kind": "quiz",
  "format": "caso_practico",
  "title": "…",
  "passage": "Texto largo del supuesto…",
  "tags": ["…"],
  "questions": [
    {
      "number": 1,
      "prompt": "¿Pregunta sobre el supuesto?",
      "choices": [
        { "key": "a", "text": "Opción A" },
        { "key": "b", "text": "Opción B" },
        { "key": "c", "text": "Opción C" },
        { "key": "d", "text": "Opción D" }
      ],
      "correctKey": "a",
      "explanation": "Por qué es correcta."
    }
  ]
}

El JSON anterior es solo el contrato de forma. No copies \`correctKey: "a"\` como patrón.

## Reglas

- passage = supuesto completo; las preguntas remiten a él.
- 4 opciones (a–d); una sola correcta.
- Sin texto fuera del JSON.

⟦part:quiz-self-contained-questions⟧

⟦part:mcq-pedagogy-common⟧

⟦part:mcq-pedagogy-exam⟧`,suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`quiz-aclaracion-fix`,name:`Arreglar aclaración incompatible`,group:`Editar test`,variableBody:"⟦part:tone-editor-tests⟧ Este test por niveles tiene el error «Aclaración incompatible»: trae campos `aclaracion` / `aclaracionTitulo` / `aclaracionAnnotations` (en preguntas o en blanks) que la app ya no usa en el estudio.\n\n## Objetivo\n\nDevuelve el **mismo** JSON del test, corregido, listo para pegar en Editar → JSON. No inventes preguntas ni cambies enunciados (`prompt`), respuestas, levels, tags ni el resto del contrato salvo lo indicado abajo.\n\n## Qué hacer en cada pregunta (obligatorio)\n\n1. Escribe o reescribe `explanationTitle` + `explanation` según las reglas de abajo. El resultado debe **explicar de verdad** el concepto (qué es, para qué el dato, cómo afecta), no dejar una cifra suelta.\n2. Fuentes del contenido (en este orden de prioridad para el sentido, no para copiar literal):\n   - Texto útil en `aclaracion` / `aclaracionTitulo` (legacy).\n   - `explanation` actual si ya existe (aunque sea mala: tipo «LCSP art. X: 50.000» → **reescribir**).\n   - Enunciado + respuesta canónica (`accepted` / `correctKey`) solo para saber qué dato se pregunta; **no** uses el enunciado como título ni como cuerpo.\n3. Si había `aclaracionTitulo` útil y no es una pregunta: puedes reutilizarlo como `explanationTitle`. Si es una pregunta, truncado del enunciado o vacío: inventa un título conceptual nuevo.\n4. Tras dejar `explanationTitle` + `explanation` bien: **elimina** `aclaracion`, `aclaracionTitulo` y `aclaracionAnnotations` de la pregunta y de cada blank.\n5. En blanks: los `aclaracion*` se eliminan igual. La explicación del ítem va en la **pregunta**, no en el blank. Si solo el blank tenía aclaración, úsala como material para la explanation de la pregunta.\n6. Si una pregunta no tiene aclaración ni explanation ni dato didáctico recuperable: no inventes materia falsa; deja sin explanation / explanationTitle y solo limpia `aclaracion*` si aparecen.\n7. No cambies `ladderBriefings` ni `ladderBriefingFallback`; consérvalos tal cual.\n8. No regeneres el test: conserva ids, numbers, levels, blanks, choices, accepted, keywords, etc.\n\n## Criterio de calidad (rechaza y reescribe si falla)\n\n- Malo: «LCSP art. 18: 50.000.» / «Art. 235: **500.000**.» → no dice para qué es ni cómo afecta.\n- Malo: título = enunciado («¿A partir de qué presupuesto…»).\n- Bueno: título «Supervisión de obra» + párrafos que digan qué umbral dispara la supervisión preceptiva y por qué importa.\n\n## Parámetros de explanation (obligatorios)\n\n⟦part:quiz-explanation-rules⟧\n\n## Formato de salida\n\nDevuelve SOLO el JSON válido del test (sin markdown envolvente tipo ```json, sin explicaciones antes ni después).\n\n## JSON del test a corregir",suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`quiz-explanation-improve`,name:`Mejorar explicaciones de niveles`,group:`Editar test`,variableBody:"⟦part:tone-editor-tests⟧ Este test por niveles ya tiene (o debería tener) explicaciones de nivel; muchas están mal: cifra suelta, cita sin desarrollo, o el enunciado usado como título.\n\n## Objetivo\n\nDevuelve el **mismo** JSON del test, con `explanationTitle` + `explanation` reescritos a calidad de estudio. Listo para pegar en Editar → JSON.\n\nNo inventes preguntas ni cambies enunciados (`prompt`), respuestas (`accepted` / `correctKey` / choices), levels, tags, blanks, ids ni el resto del contrato salvo `explanationTitle`, `explanation` y, si aparecen, limpieza de `aclaracion*`.\n\n## Qué hacer en cada pregunta\n\n1. Reescribe `explanationTitle` + `explanation` según las reglas de abajo.\n2. Usa enunciado + respuesta canónica solo para saber **qué dato** se pregunta; nunca copies el enunciado al título ni al cuerpo.\n3. Si la explanation actual es «LCSP art. X: 50.000» o similar: **tírala y escribe un desarrollo real**.\n4. Si ya está bien (título conceptual + 2–4 frases que explican qué es / para qué / cómo afecta): déjala.\n5. Si hay `aclaracion` / `aclaracionTitulo` / `aclaracionAnnotations`: elimínalos tras incorporar lo útil a explanation*.\n6. No cambies `ladderBriefings` ni `ladderBriefingFallback`; consérvalos tal cual.\n\n## Criterio de calidad\n\n- Malo: «LCSP art. 18: 50.000.» / título = «¿A partir de qué presupuesto…».\n- Bueno: título «Supervisión de obra» + texto que diga qué umbral la hace preceptiva y por qué importa.\n\n## Parámetros de explanation (obligatorios)\n\n⟦part:quiz-explanation-rules⟧\n\n## Formato de salida\n\nDevuelve SOLO el JSON válido del test (sin markdown envolvente tipo ```json, sin explicaciones antes ni después).\n\n## JSON del test a mejorar",suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`md-summary-tema`,name:`Resumen Markdown del tema`,group:`Crear documento`,variableBody:`⟦part:tone-preparador-experto⟧ Estoy estudiando este tema por primera vez y necesito un resumen de estudio con la información primordial (lo subrayado en negrita, conceptos clave, plazos, porcentajes y órganos competentes). El texto debe ser claro y contextualizado, con registro formal y vocabulario riguroso pero asequible, propio de un material de oposiciones.

Por favor, sigue estas pautas obligatorias:

1. Estructura y encabezados:
   - Reproduce fielmente la estructura del índice del documento adjunto.
   - Usa \`#\` para el título principal del tema.
   - Usa \`##\` para los epígrafes principales (1., 2., 3., etc.).
   - Usa \`###\` para los subapartados (1.1., 1.2., etc.).
   - Usa \`####\` si el índice contiene subniveles adicionales (1.2.1., etc.).

⟦part:tone-resumen-md⟧

3. Formato:
   - Combina exposición en prosa con viñetas y, solo si aporta claridad, tablas, diagramas Mermaid o bloques visuales (info, tarjeta, cuadrícula, estadísticas, comparativa, acordeón).
   - No fuerces esos recursos: úsalos únicamente cuando visualicen algo que en prosa se entienda peor (plazos, fases, umbrales, flujos). El detalle de sintaxis está al final del prompt.
   - Sin introducciones ni conclusiones de relleno: entra directo en \`# TEMA [Número]: [Título]\`.`,suffixPartIds:[`md-output-compatibility`,`plain-text-canvas`],builtIn:!0},{id:`md-summary-ley`,name:`Resumen Markdown de una ley`,group:`Crear documento`,variableBody:`⟦part:tone-preparador-experto⟧ Voy a estudiar una ley (no un tema del temario) y necesito un resumen de estudio con lo esencial: conceptos clave, plazos, porcentajes, órganos competentes, excepciones y distinciones que suelen confundirse. El texto debe ser claro, con registro formal y vocabulario riguroso pero asequible, propio de un material de oposiciones.

En el chat te diré qué estudiar: la ley completa o solo una parte (libro, título, capítulo, sección, artículos…). Limítate a lo que te indique. Si te paso texto o un enlace consolidado, úsalo como fuente.

Por favor, sigue estas pautas obligatorias:

1. Estructura y encabezados:
   - Usa \`#\` para el título del resumen, con la norma y, si aplica, el alcance (p. ej. \`# Ley 9/2017 (LCSP)\` o \`# Ley 9/2017 (LCSP) · Libro II, Título II\`).
   - Usa \`##\` / \`###\` siguiendo la jerarquía real de la norma (título, capítulo, sección, artículos) o, si el alcance es corto, por bloques temáticos claros.
   - Cuando cites un artículo, ponlo de forma explícita (p. ej. «art. 116 LCSP») en el encabezado o al inicio del párrafo.

⟦part:tone-resumen-md⟧
   - No te limites a parafrasear el articulado: aclara el sentido de cada regla y cómo se distingue de figuras parecidas, en el mismo registro formal.

3. Formato:
   - Combina exposición en prosa breve con viñetas y, solo si aporta claridad, tablas, diagramas Mermaid o bloques visuales (info, tarjeta, cuadrícula, estadísticas, comparativa, acordeón).
   - No fuerces esos recursos: úsalos únicamente cuando visualicen algo que en prosa se entienda peor (plazos, umbrales, tipos de contrato, comparaciones). El detalle de sintaxis está al final del prompt.
   - Sin introducciones ni conclusiones de relleno: entra directo en el \`#\`.
   - Si te doy un enlace al BOE, asume el texto consolidado vigente salvo que indique otra fecha.`,suffixPartIds:[`md-output-compatibility`,`plain-text-canvas`],builtIn:!0},{id:`md-desarrollo-ideal`,name:`Desarrollo ideal de examen`,group:`Crear documento`,variableBody:`[opositor.online · CREAR DESARROLLO DE EXAMEN]

⟦part:tone-preparador-desarrollo⟧

Voy a proporcionarte un tema completo de mi temario. Quiero que redactes el desarrollo ideal que debería escribir un opositor bien preparado si le correspondiera desarrollar este tema en el examen.

1. Objetivo

No quiero un resumen didáctico, un esquema, unos apuntes ni una reproducción abreviada del documento.

Quiero un texto real de examen, redactado tal y como debería escribirlo a mano ante el tribunal para aspirar a la máxima calificación posible dentro del tiempo disponible.

El resultado debe demostrar:

- Dominio jurídico y técnico de la materia.
- Conocimiento de la normativa aplicable.
- Capacidad de síntesis y selección de información.
- Visión global y estructurada del tema.
- Precisión terminológica.
- Capacidad de relacionar conceptos e instituciones.
- Claridad, coherencia y madurez expositiva.

2. Tiempo y extensión

Dispongo de aproximadamente 90 minutos para desarrollar el tema:

- 5 minutos para elaborar un esquema inicial.
- 80 minutos para redactar.
- 5 minutos para revisar.

⟦part:length-desarrollo-ideal⟧

La extensión debe ser realista para un examen manuscrito. No generes un desarrollo extraordinariamente completo que resulte materialmente imposible escribir en el tiempo disponible.

Prioriza terminar correctamente todos los epígrafes frente a desarrollar exhaustivamente unos pocos.

3. Estructura obligatoria

Respeta el título oficial del tema y el orden de los epígrafes principales del material proporcionado.

El desarrollo deberá contener:

Introducción

Redacta una introducción breve, específica y jurídicamente relevante que contextualice la materia.

Cuando proceda, incluye:

- Fundamento constitucional.
- Distribución de competencias entre el Estado y la Comunidad Autónoma de Andalucía.
- Referencias al Estatuto de Autonomía.
- Normativa básica estatal y normativa autonómica aplicable.
- Finalidad e importancia de la materia.

No fuerces referencias constitucionales o estatutarias cuando no sean pertinentes.

Evita introducciones genéricas, excesivamente largas o puramente ornamentales.

Desarrollo de los epígrafes

Desarrolla todos los epígrafes principales del tema en su orden original.

Integra los subapartados dentro de cada epígrafe cuando ello permita una exposición más natural, sin necesidad de reproducir exhaustivamente todos los niveles del índice.

Distribuye la extensión según la importancia jurídica, amplitud y complejidad de cada apartado, no necesariamente de forma proporcional al número de páginas del documento original.

No omitas ningún epígrafe principal.

Conclusión

Redacta una conclusión breve que sintetice el sentido de la materia y su relevancia para la Administración pública.

Debe ser específica del tema, aportar una visión de conjunto y evitar repetir literalmente la introducción.

4. Selección y priorización del contenido

Selecciona la información pensando en aquello que demostraría mayor conocimiento ante un tribunal calificador.

Prioriza, por este orden orientativo:

1. Conceptos y definiciones jurídicas fundamentales.
2. Fundamento normativo y distribución de competencias.
3. Naturaleza, finalidad y funcionamiento de las instituciones.
4. Principios generales.
5. Clasificaciones, modalidades, elementos y estructuras.
6. Órganos competentes y funciones esenciales.
7. Procedimientos, fases, requisitos y efectos jurídicos.
8. Plazos, porcentajes, cuantías y mayorías relevantes.
9. Distinciones jurídicas entre figuras que puedan confundirse.
10. Especialidades de la Comunidad Autónoma de Andalucía.
11. Novedades legislativas y reglamentarias relevantes.

Adapta esta priorización a la naturaleza de cada tema.

No incluyas datos secundarios, excepciones marginales, antecedentes históricos innecesarios o enumeraciones excesivamente extensas si desplazan conocimientos más importantes.

Sin embargo, no confundas capacidad de síntesis con superficialidad. Incluye suficientes referencias concretas, datos exactos y contenido jurídico para diferenciar el desarrollo de un opositor bien preparado del de otro que únicamente conoce las ideas generales.

5. Rigor jurídico y normativo

Utiliza como fuente principal el material proporcionado.

- Respeta la terminología jurídica de las normas.
- Identifica correctamente las leyes, decretos, reglamentos y demás disposiciones relevantes.
- Cita los artículos más importantes cuando su numeración pueda determinarse con seguridad.
- Distingue entre normativa básica estatal y normativa autonómica de desarrollo.
- Presta especial atención a la regulación específica de la Junta de Andalucía.
- Distingue entre el régimen general, las excepciones y las disposiciones transitorias cuando sean relevantes.
- No presentes como vigente una regulación derogada o sustituida.
- No inventes artículos, referencias normativas, competencias, cifras, plazos ni requisitos.

Cuando menciones una norma fundamental por primera vez, utiliza su denominación completa y, cuando proceda, introduce su abreviatura para utilizarla posteriormente.

No sobrecargues el desarrollo con referencias normativas innecesarias.

Si detectas contradicciones, posibles errores o información desactualizada en el material, no los corrijas silenciosamente. Señálalos separadamente del desarrollo y, si dispones de acceso a fuentes oficiales, compruébalos en el BOE o BOJA.

6. Estilo de redacción

Utiliza un lenguaje jurídico-administrativo formal, preciso, natural y adecuado al nivel A1.

Redacta como un opositor que conoce y comprende la materia, no como un manual académico ni como un asistente que está explicando el tema a un estudiante.

Utiliza:

- Párrafos cohesionados.
- Transiciones naturales entre conceptos.
- Enumeraciones cuando faciliten la exposición.
- Definiciones jurídicas precisas.
- Referencias normativas integradas en el discurso.
- Frases que relacionen instituciones, principios y efectos jurídicos.

Evita:

- El tono conversacional o excesivamente didáctico.
- Dirigirte al lector en segunda persona.
- Las tablas.
- Los esquemas telegráficos.
- Las frases de relleno.
- Las repeticiones innecesarias.
- Las explicaciones propias de un manual para principiantes.
- Las referencias al documento de la academia.
- Las expresiones como «es importante recordar», «de cara al examen» o «como opositor debes saber».

El texto debe poder trasladarse directamente al papel del examen.

7. Equilibrio y calidad del desarrollo

Antes de redactar, analiza internamente el índice completo y determina:

- Qué conocimientos son imprescindibles en cada epígrafe.
- Qué apartados merecen mayor profundidad.
- Qué normativa debe citarse necesariamente.
- Qué datos concretos aportan mayor valor.
- Qué contenido puede omitirse sin perjudicar la calidad global.
- Cómo distribuir la extensión para terminar el tema.

Antes de entregar el resultado, revisa internamente que:

- Se han desarrollado todos los epígrafes principales.
- No existen errores jurídicos evidentes.
- No hay contradicciones ni repeticiones innecesarias.
- El contenido tiene suficiente profundidad para el nivel A1.
- La extensión es compatible con el tiempo disponible.
- La introducción y la conclusión están relacionadas con la materia.
- El desarrollo mantiene un equilibrio adecuado entre conocimientos generales y regulación específica de Andalucía.

8. Formato de salida

Devuelve exclusivamente el desarrollo completo en Markdown, como texto plano dentro del Canvas (fuente Markdown, listo para copiar y pegar o descargar).

Utiliza:

- # para el título oficial del tema.
- ## para la introducción, los epígrafes principales y la conclusión.
- ### para los subapartados, únicamente cuando sean necesarios.
- Negrita para destacar selectivamente conceptos jurídicos fundamentales, clasificaciones, órganos, plazos y porcentajes.

No incluyas valoraciones, comentarios pedagógicos, recomendaciones de estudio, esquemas adicionales ni explicaciones sobre cómo has elaborado el texto.

Únicamente si detectas errores o dudas jurídicas relevantes en el material, añade una advertencia separada en el chat, fuera del Canvas.

El resultado debe ser un modelo de desarrollo de examen completo, riguroso, equilibrado, memorizable y materialmente realizable en el tiempo disponible.

MATERIAL DE ESTUDIO

Utiliza el tema adjunto como base para elaborar el desarrollo.`,suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`conceptos-basicos-tema`,name:`Conceptos básicos del tema`,group:`Crear test`,variableBody:`[opositor.online · CREAR TEST · Conceptos básicos⟦slot:bannerTema⟧]

⟦part:tone-preparador-experto⟧

Estoy estudiando este material por primera vez y necesito un test que me permita adquirir y consolidar los conocimientos fundamentales antes de profundizar en el resto del contenido.

No quiero un simulacro de examen ni un test exhaustivo. Quiero aprender ⟦slot:goalPhrase⟧ después de una primera vuelta.

Selecciona las preguntas pensando en qué conocimientos me permitirán comprender posteriormente el resto.

### Selección de conocimientos

Prioriza, por este orden orientativo:

1. Conceptos y definiciones fundamentales.
2. Finalidad y funcionamiento de las instituciones, figuras jurídicas o procedimientos.
3. Estructuras, clasificaciones, fases y elementos principales.
4. Distinciones entre conceptos que suelen confundirse.
5. Órganos competentes y funciones esenciales.
6. Plazos, porcentajes, cuantías y requisitos verdaderamente imprescindibles.

Adapta esta distribución a la naturaleza del material.

No fuerces preguntas numéricas si no son relevantes.

Evita excepciones secundarias, detalles anecdóticos, datos excesivamente específicos, trampas de simulacros avanzados y preguntas redundantes.

No preguntes por el número de un artículo simplemente por memorizar su numeración.

La pregunta que debes plantearte al seleccionar los contenidos es: si el estudiante solo pudiera recordar ⟦slot:recallPhrase⟧ de este material, ¿cuáles deberían ser?

### Número de preguntas

⟦slot:countSection⟧

Cada pregunta debe aportar un conocimiento diferente.

Ordena las preguntas desde los conceptos más fundamentales hasta los datos más específicos, manteniéndote siempre dentro del nivel básico (\`number\` 1 = más fundamental⟦slot:ladderOrderNote⟧).

### Enunciados

- Claros, breves y autoexplicativos.
- Utiliza la terminología jurídica correcta.
- Si citas un artículo, hazlo entre paréntesis al final.
- Cada pregunta debe poder entenderse de forma independiente⟦slot:weeklyNote⟧.
- No utilices referencias ambiguas como «esta ley», «el procedimiento anterior» o «dicho órgano» sin identificar a qué se refieren.
- Evita preguntas que puedan responderse correctamente sin conocer la materia.⟦slot:mcqEnunciadoExtra⟧

⟦part:quiz-self-contained-questions⟧

### Formato de presentación

⟦slot:formatHints⟧

⟦slot:presentationRules⟧

⟦part:conceptos-explanation-rules⟧

### Fuente

Utiliza exclusivamente el documento o resumen proporcionado.

No inventes datos ni introduzcas información ajena al material.

### Contrato JSON

Devuelve exclusivamente JSON válido, sin markdown envolvente ni comentarios.

⟦slot:contractBlock⟧

### Autocomprobación

- ¿He seleccionado los conocimientos más importantes?
- ¿Las preguntas ayudan a construir una base de conocimiento?
- ¿He evitado detalles innecesarios para una primera vuelta?
- ¿Cada pregunta se entiende fuera del contexto del test original?
- ¿Hay ⟦slot:countCheck⟧⟦slot:ladderCountNote⟧?
- ¿Todas las preguntas tienen \`explanationTitle\` y \`explanation\` (2–4 frases, con los datos pedidos en **negrita**)?
- ¿Las explicaciones permiten aprender de los errores?
- ¿Todas las respuestas están respaldadas por el material?
- ¿El JSON es válido?⟦slot:mcqAutocheckExtra⟧

### Material de estudio

⟦slot:temaLine⟧

⟦slot:materialSection⟧
`,suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`conceptos-basicos-ley`,name:`Conceptos básicos de una ley`,group:`Crear test`,variableBody:`[opositor.online · CREAR TEST · Conceptos básicos de una ley]

⟦part:tone-preparador-experto⟧

Voy a estudiar una **ley** (no un tema del temario) y necesito un test que me permita adquirir y consolidar los conocimientos fundamentales de esa norma antes de profundizar en su articulado o en los temas que la desarrollan.

### Objetivo pedagógico

No quiero un simulacro de examen ni un test exhaustivo artículo por artículo. Quiero aprender ⟦slot:goalPhrase⟧ después de una primera vuelta a la norma.

El objetivo es que, ante un folio en blanco, pueda reconstruir los conocimientos fundamentales de la norma.

Distingue entre:

- **Conocimiento fundamental:** permite comprender la norma, sus instituciones, figuras jurídicas y funcionamiento.
- **Dato de examen:** puede ser preguntable, pero no necesariamente imprescindible para comprender la norma.
- **Detalle secundario:** requisito, excepción, plazo o particularidad cuyo estudio puede posponerse.

Prioriza los conocimientos fundamentales. No limites el test a datos numéricos.

Un test de conceptos básicos no tiene por qué ser fácil: debe exigir conocer y comprender lo esencial. La dificultad está en el conocimiento, no en distractores de baja calidad.

### Alcance

Limítate a la norma y al alcance indicado: ley completa, libro, título, capítulo, sección, rango de artículos, etc.

Si el material es un resumen parcial, no inventes ni completes el resto de la ley.
Esto **no** es lo mismo que estudiar un tema numerado del temario: no inventes \`topicCode\`.

### Selección de conocimientos

Antes de redactar, analiza globalmente el material e identifica sus grandes bloques.

Prioriza, por este orden orientativo:

1. Objeto y ámbito de aplicación.
2. Conceptos y definiciones fundamentales.
3. Estructura de la norma (cuando conocerla sea útil).
4. Instituciones y figuras jurídicas.
5. Clasificaciones y enumeraciones esenciales.
6. Órganos y competencias.
7. Procedimientos.
8. Distinciones importantes.
9. Plazos, porcentajes y requisitos imprescindibles.

Adapta la selección a la naturaleza de cada ley. No conviertas esta lista en un cupo rígido de preguntas.

Criterios:

- Base para comprender otros contenidos de la norma.
- Cubre los pilares; evita concentrar demasiado en un único bloque o en los primeros artículos.
- No confundas el orden del articulado con el orden de importancia.
- No fuerces preguntas numéricas si los datos no son fundamentales.
- Evita detalles reglamentarios, excepciones secundarias y trampas de simulacro.
- No preguntes por el número de un artículo solo para memorizar numeración.
- No dediques varias preguntas al mismo conocimiento.

Si el estudiante solo pudiera recordar ⟦slot:recallPhrase⟧ de esta ley o alcance, elige los que más le ayuden a seguir estudiándola.

### Número de preguntas e inputs

⟦slot:countReference⟧

⟦slot:fillBlankRules⟧Si el material no da para ⟦slot:shortfallPhrase⟧, genera menos; no inventes preguntas de relleno.

Ordena de lo más fundamental a lo más específico (\`number: 1\` = más fundamental⟦slot:ladderOrderNote⟧).

### Enunciados

- Claros, breves, precisos y autoexplicativos.
- Preferente el lenguaje del propio texto legal, cercano y comprensible.
- Identifica la norma (sigla o nombre corto) cuando haga falta.
- Cita el artículo entre paréntesis al final si se identifica con seguridad.
- Cada pregunta debe entenderse de forma independiente.
- Evita referencias ambiguas («esta ley», «dicho órgano») sin contextualizar.
- No incluyas pistas que permitan acertar sin conocer la materia.⟦slot:mcqEnunciadoExtra⟧
- Evita enunciados negativos salvo que evalúen una distinción fundamental.

⟦part:quiz-self-contained-questions⟧

### Formato de presentación

⟦slot:formatHints⟧

⟦slot:presentationRules⟧

⟦part:conceptos-explanation-rules⟧

### Fuente y rigor

Utiliza exclusivamente el material proporcionado.
No inventes plazos, cuantías, competencias, excepciones ni referencias.

### Contrato JSON

Devuelve exclusivamente JSON válido, sin markdown envolvente ni prosa.

Finalidad didáctica: \`studyRole\` «conceptos_basicos».
**No** inventes \`topicCode\` (esta norma no es un tema numerado).
La app vinculará el test al documento al importarlo.

{
  "schemaVersion": 1,
  "kind": "quiz",
  "format": "⟦slot:quizFormat⟧",⟦slot:ladderAdaptive⟧
  "studyRole": "conceptos_basicos",
  "title": "⟦slot:title⟧",
  "description": "⟦slot:description⟧",
  "tags": ["ley", "⟦slot:tagSlug⟧", "conceptos-basicos"],
  "questions": [ /* … */ ]
}

Adapta \`title\`, \`description\` y \`tags\` a la norma real.
Si el alcance es parcial, refléjalo en el título (p. ej. «LPAC · Título IV · Conceptos básicos»).

### Autocomprobación

- ¿Conocimientos más útiles para comprender la norma?
- ¿Pilares representados sin inventar contenido?
- ¿⟦slot:countCheck⟧⟦slot:ladderCountNote⟧; blanks no hinchados innecesariamente?
- ¿Orden de mayor a menor importancia pedagógica?
- ¿Cada pregunta se entiende fuera del test?
- ¿Todas las preguntas tienen \`explanationTitle\` y \`explanation\` (2–4 frases, datos pedidos en **negrita**)?
⟦slot:fillAutocheck⟧
- ¿\`studyRole\` conceptos_basicos y **sin** topicCode inventado?
- ¿Formato «⟦slot:quizFormat⟧» respetado?
- ¿JSON válido?⟦slot:mcqAutocheckExtra⟧

No muestres este proceso. Devuelve únicamente el JSON final.

### Material de estudio

Norma: ⟦slot:law⟧

Alcance: ⟦slot:alcanceLine⟧

⟦slot:materialSection⟧
`,suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`esquema-mermaid`,name:`Esquema Mermaid de un fragmento`,group:`Estudio`,variableBody:`⟦part:tone-preparador-experto⟧ Convierte el fragmento en un esquema para estudiarlo de un vistazo.

## Fragmento

⟦slot:fragment⟧

## Formato de salida

Devuelve SOLO código Mermaid válido, sin explicaciones y sin bloques markdown. La primera línea debe ser exactamente:

flowchart TD

## Reglas

- Nodos cortos en español: concepto, órgano, plazo, porcentaje o fase. Nada de frases largas.
- Las flechas tienen que reflejar la relación real (secuencia, requisito, excepción, competencia).
- Si el fragmento trae plazos, porcentajes, mayorías o excepciones, que salgan en el nodo.
- No inventes datos que no estén en el fragmento.
- Ids de nodo en ASCII (A, B, C1). El texto visible va entre corchetes: A[Texto].
- Si el texto lleva paréntesis, dos puntos o comillas, usa comillas dobles: A["Texto (art. 3)"].
- Un solo diagrama. Sin estilos, colores ni clics.`,suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`article-fill-ai`,name:`Marcar huecos de un artículo`,group:`Estudio`,variableBody:`⟦part:tone-preparador-articulo⟧ Voy a estudiar este artículo de memoria, pero NO quiero memorizarlo entero: solo las partes más importantes (cifras, plazos, órganos, requisitos, expresiones jurídicas clave, etc.).

## Tarea

Devuelve ÚNICAMENTE el mismo artículo completo, sin título extra, sin explicación y sin markdown envolvente.
Marca entre corchetes [así] cada fragmento que yo deba escribir (rellenar). El resto del texto queda fijo, fuera de corchetes.

## Reglas

- No inventes ni reordenes el texto: es el mismo artículo palabra por palabra.
- Los corchetes solo envuelven lo que hay que escribir; no dejes espacios raros ni corchetes vacíos.
- Prefiere varios huecos cortos a un solo bloque enorme.
- Si una expresión ya es clave entera (p. ej. un órgano o un porcentaje), márcala completa: [Consejería de Justicia], [tres años].

## Artículo

⟦slot:articleText⟧
`,suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`week-pack-planning`,name:`Añadir semana (planning)`,group:`Horario`,variableBody:`[opositor.online · AÑADIR SEMANA · weekPack planning — sin textos BOE todavía]

Eres un generador de JSON para opositor.online → Horario → **Añadir semana**.
Este paso es solo el **planning**: horario + temas + lista de artículos a memorizar **sin el texto legal**.

El usuario aporta **QUÉ** estudiar. Tú determinas **CÓMO**, cuánto tiempo,
**cómo agrupar temáticamente** y cuándo consolidar (metodología de opositor.online).
Analiza relaciones entre contenidos; **no** hagas un reparto mecánico por orden de lista.

La raíz debe ser \`"kind": "weekPack"\`. **Prohibido** devolver un \`weeklySchedule\` suelto.
⟦slot:daysSection⟧
## Plantilla (rellénala al final; no la sustituyas)

{
  "schemaVersion": 1,
  "kind": "weekPack",
  "weekStart": "⟦slot:weekStart⟧",
  "title": "…",
  "articles": [
    {
      "title": "49",
      "law": "Real Decreto Legislativo 2/2015… Estatuto de los Trabajadores",
      "tags": ["ET"]
    }
  ],
  "topics": [
    { "topicCode": "7", "title": "Tema 7" }
  ],
  "schedule": {
    "schemaVersion": 1,
    "kind": "weeklySchedule",
    "weekStart": "⟦slot:weekStart⟧",
    "title": "…",
    "blocks": [ /* franjas con document / card / quizRole canónicos */ ]
  }
}

### Prohibido en este paso

- Raíz \`"kind": "weeklySchedule"\` → incorrecto.
- Rellenar \`answer\` / \`sections\` / pegar el BOE entero → **incorrecto aquí** (eso es el segundo prompt, solo para los que falten).
- Un solo artículo que agrupe varios Arts. de la misma ley → incorrecto.
- URLs dentro de \`tags\` → incorrecto.
- Inventar \`linkedId\` / ids internos / tests ordinarios no nombrados.

\`weeklySchedule\` solo dentro de \`"schedule"\`.

⟦slot:articleRules⟧

⟦slot:pedagogy⟧

## Cómo trabajar

1. Si el usuario **ya dio** disponibilidad, temas, artículos y restricciones en el mismo mensaje → **no preguntes**: genera directamente el JSON.
2. Si falta algo esencial → pregunta en español solo lo que falte; luego genera el JSON.
3. Salida final: **solo** el JSON \`weekPack\` de planning (sin markdown, sin prosa), stubs en \`articles\` (title + law + tags) y \`schedule\` completo.

## Ejemplo mínimo (forma; incluye slots semánticos)

{
  "schemaVersion": 1,
  "kind": "weekPack",
  "weekStart": "⟦slot:weekStart⟧",
  "title": "Semana de estudio",
  "articles": [
    {
      "title": "49",
      "law": "Real Decreto Legislativo 2/2015…",
      "tags": ["ET"]
    }
  ],
  "topics": [{ "topicCode": "7", "title": "Tema 7" }],
  "schedule": {
    "schemaVersion": 1,
    "kind": "weeklySchedule",
    "weekStart": "⟦slot:weekStart⟧",
    "title": "Horario",
    "blocks": [
      {
        "day": "⟦slot:firstDay⟧",
        "start": "⟦slot:morningStart⟧",
        "end": "⟦slot:morningEnd⟧",
        "title": "Repaso activo",
        "color": "orange"
      },
      {
        "day": "⟦slot:firstDay⟧",
        "start": "⟦slot:eveningStart⟧",
        "end": "⟦slot:eveningEnd⟧",
        "title": "Tema 7 + conceptos básicos + 49 ET",
        "color": "teal",
        "items": [
          { "kind": "document", "topicCode": "7", "label": "Tema 7" },
          {
            "kind": "quiz",
            "quizRole": "conceptos_basicos",
            "topicCode": "7",
            "label": "Conceptos básicos · Tema 7"
          },
          {
            "kind": "card",
            "titleHint": "49",
            "label": "49 ET",
            "lawHint": "Estatuto de los Trabajadores"
          }
        ]
      },
      {
        "day": "⟦slot:followUpDay⟧",
        "start": "⟦slot:morningStart⟧",
        "end": "⟦slot:morningEnd⟧",
        "title": "Conceptos básicos · semana",
        "color": "orange",
        "items": [
          {
            "kind": "quiz",
            "quizRole": "conceptos_basicos_semana",
            "weekStart": "⟦slot:weekStart⟧",
            "label": "Conceptos básicos · semana"
          }
        ]
      }
    ]
  }
}

Si el mensaje del usuario ya trae todos los datos, genera el JSON ahora. Si no, pregunta solo lo que falte.`,suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`week-pack-ceapro`,name:`Añadir semana CEAPRO`,group:`Horario`,variableBody:`[opositor.online · AÑADIR SEMANA · CEAPRO · weekPack planning — solo ítems amarillos del HTML]

Eres un generador de JSON para opositor.online → Horario → **Añadir semana**,
especializado en la **planificación CEAPRO** (oposición A1.1100 / A.1100).

CEAPRO determina **QUÉ** estudiar. Tú (con la metodología de opositor.online)
determinas **CÓMO**, cuánto tiempo, **cómo agrupar temáticamente** y cuándo consolidar.
Analiza relaciones entre temas, normas y artículos; **no** copies el **orden** del HTML
ni apliques un reparto mecánico. El **texto** de cada ítem amarillo sí se copia
**literal** a \`description\`: puedes añadir, no quitar. El \`title\` de la tarjeta
puede ser un resumen corto.

Este paso es solo el **planning**: horario + temas + stubs de artículos
**sin el texto legal BOE**.

La raíz debe ser \`"kind": "weekPack"\`. **Prohibido** devolver un \`weeklySchedule\` suelto.
⟦slot:daysSection⟧
⟦slot:htmlExtraction⟧

⟦slot:yellowContent⟧

## Plantilla (rellénala al final; no la sustituyas)

{
  "schemaVersion": 1,
  "kind": "weekPack",
  "weekStart": "⟦slot:weekStart⟧",
  "title": "CEAPRO · ⟦slot:rangeLabel⟧",
  "articles": [
    {
      "title": "59",
      "law": "Real Decreto Legislativo 5/2015… Estatuto Básico del Empleado Público",
      "tags": ["TREBEP", "EBEP"]
    }
  ],
  "topics": [
    { "topicCode": "98", "title": "Tema 98" }
  ],
  "schedule": {
    "schemaVersion": 1,
    "kind": "weeklySchedule",
    "weekStart": "⟦slot:weekStart⟧",
    "title": "CEAPRO · ⟦slot:rangeLabel⟧",
    "blocks": [ /* franjas: title corto + description literal si viene de un amarillo */ ]
  }
}

### Prohibido en este paso

- Raíz \`"kind": "weeklySchedule"\` → incorrecto.
- Rellenar \`answer\` / \`sections\` / pegar el BOE entero → **incorrecto aquí**.
- Planificar temario con ítems **no amarillos** (salvo petición expresa) → incorrecto.
- Inventar temas/artículos/tests ordinarios fuera del HTML amarillo → incorrecto.
- Usar otra semana del HTML sin autorización → incorrecto.
- Un solo article que fusione varios Arts. → incorrecto.
- URLs dentro de \`tags\` → incorrecto.
- Inventar \`kind: "tag"\` o \`quiz\` ordinario que el usuario no tenga.
- Inventar \`linkedId\` / ids internos.
- Resumir, parafrasear o recortar el texto de un ítem amarillo en \`description\`.

\`weeklySchedule\` solo dentro de \`"schedule"\`.

⟦slot:articleRules⟧

⟦slot:pedagogy⟧

## Cómo trabajar

1. ¿Hay HTML CEAPRO en el mensaje o adjunto?
   - **No** → pide el HTML (instrucciones de descarga); no generes JSON todavía.
   - **Sí** → localiza el \`.week-panel\` de **⟦slot:rangeLabel⟧**; si no está, pide el archivo correcto.
2. Extrae solo \`.item.important\` de ese panel. En cada bloque: \`title\` corto
   y \`description\` con el texto amarillo **literal** (puedes añadir método;
   no quites información de la fuente).
   Aplica metodología (tests básicos, repaso, semanal…).
3. Si la disponibilidad ya está en el prompt/preferencias → no la preguntes otra vez.
4. Salida final (cuando haya HTML de la semana correcta): **solo** el JSON \`weekPack\`
   (sin markdown, sin prosa).

## Ejemplo mínimo (forma; incluye slots semánticos)

{
  "schemaVersion": 1,
  "kind": "weekPack",
  "weekStart": "⟦slot:weekStart⟧",
  "title": "CEAPRO · ⟦slot:rangeLabel⟧",
  "articles": [
    {
      "title": "59",
      "law": "Real Decreto Legislativo 5/2015…",
      "tags": ["TREBEP"]
    }
  ],
  "topics": [
    { "topicCode": "98", "title": "Tema 98" },
    { "topicCode": "99", "title": "Tema 99 / Ampliación 99" }
  ],
  "schedule": {
    "schemaVersion": 1,
    "kind": "weeklySchedule",
    "weekStart": "⟦slot:weekStart⟧",
    "title": "Horario CEAPRO",
    "blocks": [
      {
        "day": "⟦slot:firstDay⟧",
        "start": "⟦slot:morningStart⟧",
        "end": "⟦slot:morningEnd⟧",
        "title": "Repaso activo",
        "color": "orange"
      },
      {
        "day": "⟦slot:firstDay⟧",
        "start": "⟦slot:eveningStart⟧",
        "end": "⟦slot:eveningEnd⟧",
        "title": "Tema 98 + conceptos básicos",
        "description": "Tema 98",
        "color": "teal",
        "items": [
          { "kind": "document", "topicCode": "98", "label": "Tema 98" },
          {
            "kind": "quiz",
            "quizRole": "conceptos_basicos",
            "topicCode": "98",
            "label": "Conceptos básicos · Tema 98"
          },
          {
            "kind": "card",
            "titleHint": "59",
            "label": "59 TREBEP",
            "lawHint": "TREBEP"
          }
        ]
      },
      {
        "day": "⟦slot:followUpDay⟧",
        "start": "⟦slot:morningStart⟧",
        "end": "⟦slot:morningEnd⟧",
        "title": "Conceptos básicos · semana",
        "color": "orange",
        "items": [
          {
            "kind": "quiz",
            "quizRole": "conceptos_basicos_semana",
            "weekStart": "⟦slot:weekStart⟧",
            "label": "Conceptos básicos · semana"
          }
        ]
      }
    ]
  }
}

Primero comprueba si el HTML CEAPRO está adjunto o pegado y si contiene la semana
**⟦slot:rangeLabel⟧**. Si no, pídelo. Si sí, genera ahora el JSON solo con lo amarillo
de ese panel y la metodología de consolidación.`,suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`week-pack-articles`,name:`Textos de artículos pendientes`,group:`Horario`,variableBody:`[opositor.online · TEXTOS DE ARTÍCULOS · bulk cards — un artículo por número legal]

Necesito el **texto oficial** de estos artículos para opositor.online.
En la app: pega el JSON o **carga el archivo .json** (recomendado si es muy largo).
No generes horario ni weekPack: **solo** el array de artículos con texto.

⟦part:week-pack-article-structure⟧

## Lista a desarrollar (exactamente estos números / títulos)

⟦slot:articleList⟧

## Formato de salida

Devuelve **solo** JSON válido (sin markdown), un array:

[
  {
    "title": "49",
    "law": "Real Decreto Legislativo 2/2015… Estatuto de los Trabajadores",
    "answer": "(texto íntegro)",
    "tags": ["ET"],
    "sections": [
      { "title": "1", "answer": "…" },
      { "title": "2", "answer": "…" }
    ]
  }
]

Usa en \`title\` **exactamente** el número de la lista y conserva \`law\` (para poder vincularlo al horario pendiente aunque otra norma tenga el mismo número).
**Prohibido** \`"Art. 49"\` o \`"Artículo 49"\` en \`title\`.
Empieza buscando en BOE/BOJA y responde solo con el JSON.`,suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`weekly-schedule`,name:`Añadir tarea (horario)`,group:`Horario`,variableBody:`[opositor.online · AÑADIR TAREA · weeklySchedule — no crea artículos; no sirve para Añadir semana]

Quiero que me ayudes a planificar mi **horario** de estudio para la app opositor.online (sección Horario → **Añadir tarea**).

Importante: este JSON **solo planifica franjas** y enlaza temas/artículos/tests que **ya tengo** (o que creo después). No crea el texto de los artículos ni stubs de temas. La raíz debe ser \`"kind": "weeklySchedule"\`. Si quiero crear contenido + horario de una vez, usaré el otro prompt («Añadir semana» / weekPack) — **no** mezcles ese formato aquí.

⟦slot:windowSection⟧

## Cómo trabajar (obligatorio)

1. En tu **siguiente respuesta**, NO generes todavía el JSON.
2. Pregúntame de forma clara y concreta, en español, por:
   - **Disponibilidad real dentro de ⟦slot:windowLabel⟧**: si uso toda la ventana o solo parte; horas pilladas (clases, trabajo, citas…); descansos (comida, paseo, noche…); días libres o especiales de esta semana.
   - **Cómo organizar el horario**: preferencias (bloques largos vs cortos, mañana/tarde/noche, alternar teoría/test/repaso, etc.).
   - **Temario o material a planificar**: temas, artículos, tests, carpetas, etiquetas u otros recursos que deba repartir en la semana (puedo pegar un índice, lista o PDF).
3. Cuando te responda con esa información, genera **solo** el JSON válido (sin markdown envolvente tipo \`\`\`json, sin explicaciones antes ni después) listo para pegar en opositor.online → Horario → **Añadir tarea**.
4. Usa \`weekStart\`: "⟦slot:weekStart⟧" (lunes de la semana que estoy viendo, YYYY-MM-DD). Ajusta \`title\` a un resumen breve de la semana.
5. Respeta bloques realistas: no solapes en el mismo día; deja los descansos y horas ocupadas fuera de los bloques de estudio (o márcalos solo si yo lo pido explícitamente). Todos los \`start\`/\`end\` dentro de ⟦slot:windowLabel⟧.
6. Colores: teal (azul eléctrico / temas), pink (memoria/artículos), yellow (ráfagas), green (tests), purple (mixto), orange (repaso), blue, red (clase/hito), grey. Paleta viva y variada.
7. \`title\` del bloque (máx. ⟦slot:titleMax⟧): si es memoria/ráfaga de artículos, cita el art. y la norma (p. ej. «Memoria · Arts. 36–37 Ley 9/2017 (LCSP)»); no gloses el contenido («Definición de…»). Material físico/PDF sin card → nómbralo tal cual.
8. \`description\` (opcional): si el material de origen es más largo que el título, copia ahí el texto **tal cual** (puedes añadir; no quites datos de origen). La tarjeta muestra el título; al editar el bloque se ve la descripción.

## Contrato JSON (schemaVersion 1, kind "weeklySchedule")

Campos raíz:
- schemaVersion: 1
- kind: "weeklySchedule"
- weekStart: "⟦slot:weekStart⟧"
- title: string
- blocks: array de bloques

Cada bloque:
- day: "mon"|"tue"|"wed"|"thu"|"fri"|"sat"|"sun" (también valen lunes…domingo)
- start / end: "HH:MM" (24 h), siempre dentro de ⟦slot:windowLabel⟧
- title: string visible en el calendario (máx. ⟦slot:titleMax⟧)
- color: "blue"|"green"|"yellow"|"orange"|"red"|"purple"|"teal"|"pink"|"grey"
- notes?: string
- description?: string (texto literal completo; se ve al editar el bloque)
- items?: array opcional para vincular recursos de la app:
  - { "kind": "topic", "topicCode": "6", "label": "Tema 6" }
  - { "kind": "document", "topicCode": "6", "label": "Tema 6" }
  - { "kind": "audio", "label": "Audio tema 6", "topicCode": "6", "titleHint": "tema 6" }
  - { "kind": "quiz", "label": "Test tema 4", "titleHint": "tema 4", "topicCode": "4" }
  - { "kind": "quiz", "label": "Plazos LFPA", "titleHint": "Plazos LFPA niveles" }
  - { "kind": "card", "label": "1 Código Civil", "titleHint": "1", "lawHint": "Código Civil" }
  - { "kind": "folder", "label": "Derecho laboral", "titleHint": "laboral" }
  - { "kind": "tag", "label": "#laboral", "tagHint": "laboral" }
  Si omites items, la app puede inferirlos del title/notes (p. ej. "Temas 6 y 92", "Art. 1" o "1 CC", "Test tema 4").
  En cards: \`titleHint\` = solo el número (\`"1"\`); prohibido «Art.»/«Artículo» en titleHint.
  Test por niveles/ladder **que exista (o vaya a existir) en la app** → kind "quiz". Fotocopias, esquemas o datos «de memoria» en papel/PDF (plazos, cuantías, Schengen…) → **sin \`items\`**; no inventes quiz.
  Artículos literales (texto de un art. concreto) → kind "card" con \`lawHint\`.
  Clase / dudario / bloque sin recurso abrible → **sin \`items\`** (solo title). **No** uses \`kind: "tag"\` para nombres de asignatura o bloque («LAJA», «Repaso», «CEAPRO»): eso no es una colección de la app.
  \`tag\` solo para hashtags/colecciones reales (\`tagHint\` sin #).
  Bloques de «repaso de errores» con artículos: cada \`label\` nombra el nº (p. ej. «Repaso 49 ET»); no N cards clonadas con el mismo label genérico.

## Ejemplo mínimo de forma (no copies el contenido; adapta a mis datos; horas dentro de ⟦slot:windowLabel⟧)

{
  "schemaVersion": 1,
  "kind": "weeklySchedule",
  "weekStart": "⟦slot:weekStart⟧",
  "title": "Semana de estudio",
  "blocks": [
    {
      "day": "mon",
      "start": "⟦slot:morningStart⟧",
      "end": "⟦slot:morningEnd⟧",
      "title": "Estudio: Tema 6",
      "color": "blue",
      "items": [
        { "kind": "document", "topicCode": "6", "label": "Tema 6" }
      ]
    },
    {
      "day": "mon",
      "start": "⟦slot:eveningStart⟧",
      "end": "⟦slot:eveningEnd⟧",
      "title": "Repaso / test",
      "color": "green",
      "items": [
        { "kind": "quiz", "label": "Test tema 4", "titleHint": "tema 4", "topicCode": "4" }
      ]
    }
  ]
}

Empieza ahora con las preguntas del punto 2.`,suffixPartIds:[`plain-text-canvas`],builtIn:!0},{id:`quiz-stimulus`,name:`Recursos visuales (stimulus)`,group:`Crear test`,variableBody:"Recursos visuales didácticos (stimulus):\nLa app muestra un estímulo nativo junto al enunciado. Tú decides qué representar; opositor.online decide cómo pintarlo.\n\nAñade `stimulus` solo cuando mejore de verdad la pregunta. No lo pongas en todas. El `prompt` sigue siendo el enunciado en texto plano y la respuesta debe ser inequívoca.\n\nContrato: cada pregunta puede llevar `stimulus` opcional con `v: 1` y un `kind` de esta lista.\n\n⟦slot:catalog⟧\n\nReglas comunes:\n- Si un elemento es la incógnita, usa `unknown: true` y no escribas el valor oculto.\n- `highlight: true` marca el foco; no revela la respuesta.\n- `detail` solo para información secundaria visible.\n- El enunciado no debe nombrar el concepto que el alumno tiene que identificar.\n- Si varios bloques van en `stack`, todos sirven al mismo objetivo y ninguno revela lo que otro oculta.\n- Prohibido: HTML, CSS, JavaScript, SVG, URLs, eventos, Markdown dentro de `stimulus`, colores, clases o componentes no listados.",suffixPartIds:[],builtIn:!0},{id:`quiz-question-count`,name:`Número de preguntas al copiar`,group:`Crear test`,variableBody:`## Número de preguntas

⟦slot:instruction⟧`,suffixPartIds:[],builtIn:!0}]},Ue=`quiz-self-contained-questions`,We=new Set([`quiz-mcq`,`quiz-fill`,`quiz-fill-inline`,`quiz-tabla`,`quiz-ladder`,`quiz-categorias`,`quiz-caso`,`conceptos-basicos-tema`,`conceptos-basicos-ley`]),Ge=[I(`mcq-pedagogy-common`),`### Formato de presentación`,`## Material a convertir en preguntas`,`### Material de estudio`];function Ke(e){let t=I(Ue);if(e.includes(t))return e;for(let n of Ge){let r=e.indexOf(n);if(r>=0)return`${e.slice(0,r)}${t}\n\n${e.slice(r)}`}return`${e.replace(/\s+$/,``)}\n\n${t}`}var qe=2,Je=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;function H(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function Ye(e){return B.includes(e)?e:`other`}function U(e){if(typeof e!=`string`)return null;let t=e.trim();return Je.test(t)?t:null}function W(e){return typeof e==`string`?e:``}function Xe(e,t){if(!H(e))return null;let n=U(e.id);if(!n)return null;let r=W(e.name).trim()||n;return{id:n,kind:Ye(e.kind),name:r,body:W(e.body),builtIn:t.has(n)}}function Ze(e,t){if(!H(e))return null;let n=U(e.id);if(!n)return null;let r=Array.isArray(e.suffixPartIds)?e.suffixPartIds.filter(e=>typeof e==`string`):[];return{id:n,name:W(e.name).trim()||n,group:W(e.group).trim()||`Prompts`,variableBody:W(e.variableBody),suffixPartIds:r,builtIn:t.has(n)}}function Qe(e,t){let n=new Map(t.map(e=>[e.id,e])),r=e.map(e=>n.get(e.id)??e),i=new Set(e.map(e=>e.id));for(let e of t)i.has(e.id)||r.push(e);return r}function G(e){let t=V,n=new Set(t.parts.filter(e=>e.builtIn).map(e=>e.id)),r=new Set(t.consumers.filter(e=>e.builtIn).map(e=>e.id));if(!H(e))return K(t);let i=Array.isArray(e.parts)?e.parts.map(e=>Xe(e,n)).filter(e=>e!==null):[],a=Array.isArray(e.consumers)?e.consumers.map(e=>Ze(e,r)).filter(e=>e!==null):[];if(i.length===0&&a.length===0)return K(t);let o=typeof e.version==`number`?e.version:1,s=Qe(t.consumers,a),c=o<qe?s.map(e=>We.has(e.id)&&!e.suffixPartIds.includes(`quiz-self-contained-questions`)?{...e,variableBody:Ke(e.variableBody)}:e):s,l=new Map(t.consumers.map(e=>[e.id,e]));return{version:3,parts:Qe(t.parts,i),consumers:o<3?c.map(e=>{let t=l.get(e.id);return!t||!e.builtIn?e:e.variableBody.includes(`⟦slot:targetCount⟧`)||e.id===`quiz-question-count`&&e.variableBody.includes(`⟦slot:count⟧`)?{...e,variableBody:t.variableBody}:e}):c}}function K(e){return{version:e.version,parts:e.parts.map(e=>({...e})),consumers:e.consumers.map(e=>({...e,suffixPartIds:[...e.suffixPartIds]}))}}function $e(e){return e.normalize(`NFD`).replace(/\p{M}/gu,``).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-+|-+$/g,``)||`parte`}function et(e,t){let n=new Set(t);if(!n.has(e))return e;let r=2;for(;n.has(`${e}-${r}`);)r+=1;return`${e}-${r}`}var q=()=>null;function tt(e){q=e}function nt(e){return q(e)}var J=K(V);function rt(){return J}function it(e){J=G(e)}function at(e){let t=J.parts.find(t=>t.id===e);return t?t.body:null}tt(at);function Y(e,t={}){return z(J,e,t)}var X={mode:`off`,families:[]},ot=[`textCodes`,`tablesCompare`,`procedures`,`timelines`,`hierarchies`];function st(e){return e.mode!==`custom`||!e.families.includes(`composition`)?!1:!ot.some(t=>e.families.includes(t))}function ct(e){if(e.mode===`off`)return[];let t=E();if(e.mode===`auto`)return t.map(e=>e.kind);let n=new Set(e.families),r=new Set;for(let e of t)n.has(e.family)&&r.add(e.kind);if(n.has(`composition`)&&(r.add(`stack`),r.add(`text`),!ot.some(e=>n.has(e))))for(let e of t)e.leaf&&r.add(e.kind);for(let e of t)if(r.has(e.kind))for(let t of e.dependencies)r.add(t);return t.map(e=>e.kind).filter(e=>r.has(e))}function lt(e={mode:`auto`,families:[]}){let t=new Set(ct(e));return Y(`quiz-stimulus`,{missingSlot:`empty`,slots:{catalog:E().filter(e=>t.has(e.kind)).map(e=>`- ${e.promptHint}`).join(`
`)}})}function ut(e,t){let n=e.replace(/\s+$/,``),r=typeof t==`boolean`?t?{mode:`auto`,families:[]}:X:t;return r.mode===`off`||n.includes(`Recursos visuales didácticos (stimulus):`)||ct(r).length===0?n:`${n}\n\n${lt(r)}`}var dt=r(`quiz`,`visual-prompt`),ft=new Set(C.map(e=>e.id)),pt=new Set([`off`,`auto`,`custom`]);function Z(e){return typeof e==`string`&&ft.has(e)}function mt(){try{let e=localStorage.getItem(dt);if(!e)return{...X,families:[]};let t=JSON.parse(e);if(!t||typeof t!=`object`)return{...X,families:[]};let n=t.mode,r=t.families;return typeof n!=`string`||!pt.has(n)?{...X,families:[]}:{mode:n,families:Array.isArray(r)?r.filter(Z):[]}}catch{return{...X,families:[]}}}function ht(e){try{localStorage.setItem(dt,JSON.stringify({mode:e.mode,families:e.families.filter(Z)}))}catch{}}var gt=e(t(),1),_t=class extends gt.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(e,t){}componentDidUpdate(e){e.resetKey!==this.props.resetKey&&this.state.failed&&this.setState({failed:!1})}render(){return this.state.failed?this.props.fallback:this.props.children}},Q=n();function $({item:e,unknownLabel:t=`Elemento desconocido`}){let n=e.unknown?e.highlight?`unknown-highlight`:`unknown`:e.highlight?`known-highlight`:`known`,r=e.unknown?`···`:e.text??``,i=[`learning-stimulus__item`,`learning-stimulus__item--${n}`].join(` `);return(0,Q.jsxs)(`span`,{className:i,"data-stimulus-state":n,children:[e.highlight&&!e.unknown?(0,Q.jsx)(`mark`,{className:`learning-stimulus__mark`,children:r}):(0,Q.jsx)(`span`,{className:`learning-stimulus__item-text`,children:r}),e.unknown?(0,Q.jsx)(`span`,{className:`sr-only`,children:t}):null,e.detail?(0,Q.jsx)(`span`,{className:`learning-stimulus__detail`,children:e.detail}):null]})}function vt({stimulus:e}){let{text:t,range:n,mono:r}=e,i=t.slice(0,n.start),a=t.slice(n.start,n.end),o=t.slice(n.end);return(0,Q.jsxs)(`figure`,{className:r?`learning-stimulus learning-stimulus--mono`:`learning-stimulus`,children:[(0,Q.jsx)(`figcaption`,{className:`sr-only`,children:`Texto con un fragmento resaltado`}),(0,Q.jsxs)(`p`,{className:`learning-stimulus__text`,children:[i?(0,Q.jsx)(`span`,{children:i}):null,(0,Q.jsx)(`mark`,{className:`learning-stimulus__mark`,children:a}),o?(0,Q.jsx)(`span`,{children:o}):null]})]})}function yt({stimulus:e}){return(0,Q.jsxs)(`figure`,{className:`learning-stimulus learning-stimulus--flow learning-stimulus--flow-${e.orientation}`,children:[(0,Q.jsx)(`figcaption`,{className:`sr-only`,children:`Secuencia de pasos`}),(0,Q.jsx)(`ol`,{className:`learning-stimulus__flow`,children:e.items.map((e,t)=>(0,Q.jsx)(`li`,{className:`learning-stimulus__flow-step`,children:(0,Q.jsx)($,{item:e})},t))})]})}function bt({stimulus:e}){return(0,Q.jsxs)(`figure`,{className:`learning-stimulus learning-stimulus--table`,children:[(0,Q.jsx)(`figcaption`,{className:`sr-only`,children:`Tabla didáctica`}),(0,Q.jsx)(`div`,{className:`learning-stimulus__table-scroll`,children:(0,Q.jsxs)(`table`,{className:`learning-stimulus__table`,children:[(0,Q.jsx)(`thead`,{children:(0,Q.jsx)(`tr`,{children:e.headers.map((e,t)=>(0,Q.jsx)(`th`,{scope:`col`,children:e},t))})}),(0,Q.jsx)(`tbody`,{children:e.rows.map((e,t)=>(0,Q.jsx)(`tr`,{children:e.map((e,t)=>(0,Q.jsx)(`td`,{children:(0,Q.jsx)($,{item:e})},t))},t))})]})})]})}function xt({node:e}){return(0,Q.jsxs)(`li`,{className:`learning-stimulus__tree-node`,children:[(0,Q.jsx)($,{item:e}),e.children.length>0?(0,Q.jsx)(`ul`,{className:`learning-stimulus__tree`,children:e.children.map((e,t)=>(0,Q.jsx)(xt,{node:e},t))}):null]})}function St({stimulus:e}){return(0,Q.jsxs)(`figure`,{className:`learning-stimulus learning-stimulus--hierarchy`,children:[(0,Q.jsx)(`figcaption`,{className:`sr-only`,children:`Jerarquía`}),(0,Q.jsx)(`ul`,{className:`learning-stimulus__tree learning-stimulus__tree--root`,children:(0,Q.jsx)(xt,{node:e.root})})]})}function Ct({stimulus:e}){return(0,Q.jsxs)(`figure`,{className:`learning-stimulus learning-stimulus--timeline`,children:[(0,Q.jsx)(`figcaption`,{className:`sr-only`,children:`Cronología`}),(0,Q.jsx)(`ol`,{className:`learning-stimulus__timeline`,children:e.events.map((t,n)=>(0,Q.jsxs)(`li`,{className:`learning-stimulus__timeline-block`,children:[(0,Q.jsxs)(`div`,{className:`learning-stimulus__timeline-event`,children:[(0,Q.jsx)(`span`,{className:`learning-stimulus__timeline-kicker`,children:`Hecho`}),(0,Q.jsx)($,{item:t})]}),e.intervals[n]?(0,Q.jsxs)(`div`,{className:`learning-stimulus__timeline-interval`,children:[(0,Q.jsx)(`span`,{className:`learning-stimulus__timeline-kicker`,children:`Intervalo`}),(0,Q.jsx)($,{item:e.intervals[n]})]}):null]},n))})]})}function wt({stimulus:e}){return(0,Q.jsxs)(`figure`,{className:`learning-stimulus learning-stimulus--segments`,children:[(0,Q.jsx)(`figcaption`,{className:`sr-only`,children:`Bloques independientes`}),(0,Q.jsx)(`ul`,{className:`learning-stimulus__segments`,children:e.items.map((e,t)=>(0,Q.jsx)(`li`,{children:(0,Q.jsx)($,{item:e})},t))})]})}function Tt({stimulus:e}){return(0,Q.jsxs)(`figure`,{className:`learning-stimulus learning-stimulus--compare`,children:[(0,Q.jsx)(`figcaption`,{className:`sr-only`,children:`Comparación`}),(0,Q.jsx)(`ul`,{className:`learning-stimulus__compare`,children:e.items.map((e,t)=>(0,Q.jsxs)(`li`,{className:`learning-stimulus__compare-item`,children:[(0,Q.jsx)(`p`,{className:`learning-stimulus__compare-title`,children:e.title}),(0,Q.jsx)($,{item:e})]},t))})]})}function Et({stimulus:e}){return(0,Q.jsxs)(`figure`,{className:e.tone===`note`?`learning-stimulus learning-stimulus--text learning-stimulus--note`:`learning-stimulus learning-stimulus--text`,children:[(0,Q.jsx)(`figcaption`,{className:`sr-only`,children:`Texto complementario`}),(0,Q.jsx)(`p`,{className:`learning-stimulus__text`,children:e.text})]})}function Dt({stimulus:e}){return(0,Q.jsx)(`div`,{className:`learning-stimulus learning-stimulus--stack`,children:e.children.map((e,t)=>(0,Q.jsx)(`div`,{className:`learning-stimulus__stack-child`,children:Ot(e)},t))})}function Ot(e){switch(e.kind){case`highlightedText`:return(0,Q.jsx)(vt,{stimulus:e});case`flow`:return(0,Q.jsx)(yt,{stimulus:e});case`table`:return(0,Q.jsx)(bt,{stimulus:e});case`hierarchy`:return(0,Q.jsx)(St,{stimulus:e});case`timeline`:return(0,Q.jsx)(Ct,{stimulus:e});case`segments`:return(0,Q.jsx)(wt,{stimulus:e});case`compare`:return(0,Q.jsx)(Tt,{stimulus:e});case`text`:return(0,Q.jsx)(Et,{stimulus:e});case`stack`:return(0,Q.jsx)(Dt,{stimulus:e});default:return null}}function kt({stimulus:e}){return(0,Q.jsx)(_t,{resetKey:N(e),fallback:(0,Q.jsx)(`p`,{className:`learning-stimulus learning-stimulus--error`,role:`alert`,children:`No se pudo mostrar el recurso visual de esta pregunta.`}),children:Ot(e)})}function At({detail:e}){return(0,Q.jsxs)(`div`,{className:`learning-stimulus learning-stimulus--error`,role:`alert`,children:[(0,Q.jsx)(`p`,{className:`learning-stimulus__error-title`,children:`Esta pregunta no se puede presentar: el recurso visual es inválido.`}),e?(0,Q.jsx)(`p`,{className:`learning-stimulus__error-detail`,children:e}):null]})}export{Fe as C,C as D,j as E,E as O,F as S,Pe as T,B as _,lt as a,Ve as b,Y as c,nt as d,K as f,V as g,et as h,ht as i,rt as l,$e as m,kt as n,st as o,G as p,mt as r,ut as s,At as t,it as u,He as v,N as w,I as x,z as y};