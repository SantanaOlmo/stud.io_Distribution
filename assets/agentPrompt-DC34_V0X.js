import{Et as e,Ot as t,d as n,jt as r,kt as i,t as a}from"./store-Ds_HmiXG.js";import{s as o}from"./calc-DLSbxrdO.js";import"./studyHours-ciREmkZF.js";import{c as s,d as c}from"./learningUi-DFufyJa9.js";import{et as l}from"./index-BpEtoXov.js";function u(e){return`${String(Math.max(0,Math.min(24,Math.round(e)))).padStart(2,`0`)}:00`}function d(e){let t=e?{dayStartHour:e.dayStartHour,dayEndHour:e.dayEndHour}:(()=>{let e=n();return{dayStartHour:e.dayStartHour,dayEndHour:e.dayEndHour}})(),r=Number.isFinite(t.dayStartHour)?t.dayStartHour:a.dayStartHour,i=Number.isFinite(t.dayEndHour)?t.dayEndHour:a.dayEndHour,o=u(r),s=u(i);return{dayStartHour:r,dayEndHour:i,start:o,end:s,label:`${o}–${s}`}}function f(e){let t=Math.max(1,e.dayEndHour-e.dayStartHour),n=e.dayStartHour,r=Math.min(e.dayEndHour,n+Math.min(2,t)),i=e.dayEndHour,a=Math.max(e.dayStartHour,i-Math.min(2,t));return{morningStart:u(n),morningEnd:u(r),eveningStart:u(a),eveningEnd:u(i)}}function p(e){return`## Mi ventana de estudio (obligatorio)

En opositor.online mi **horario visible** va de **${e.start} a ${e.end}** (lo configuro en Mi perfil → Estadísticas; la rejilla de la home solo muestra esa franja).
- Coloca **todos** los bloques de estudio con \`start\` ≥ ${e.start} y \`end\` ≤ ${e.end}.
- No pongas bloques fuera de esa ventana: no los veré bien en la app.
- Al preguntarme, confirma si estudio **todo** ese rango o solo subfranjas (p. ej. solo tardes), y anota excepciones del día (clases, trabajo, etc.).`}var m={mon:`lun`,tue:`mar`,wed:`mié`,thu:`jue`,fri:`vie`,sat:`sáb`,sun:`dom`},h={mon:`L`,tue:`M`,wed:`X`,thu:`J`,fri:`V`,sat:`S`,sun:`D`},g={mon:`lunes`,tue:`martes`,wed:`miércoles`,thu:`jueves`,fri:`viernes`,sat:`sábado`,sun:`domingo`};function _(e){let t=r(e);return t?`${String(t.getDate()).padStart(2,`0`)}/${String(t.getMonth()+1).padStart(2,`0`)}/${String(t.getFullYear()).slice(-2)}`:e}function v(e,t){let n=_(e),r=_(t);return n===r?n:`${n} al ${r}`}function y(e,t){return e<t?-1:+(e>t)}function b(e,n){if(e.length===0)return null;let a=[...e].sort(y),s=a[0],c=a[a.length-1],l=r(s);return l?{rangeStart:s,rangeEnd:c,weekStart:i(o(l,n)),dayKeys:a.map(e=>{let n=r(e);return t(n.getDay())})}:null}function x(t,n){let a=r(t);if(!a)return null;let s=i(o(a,n));return b(e(s,n).map(i),n)}function S(e,t,n){let a=r(e),s=r(t);if(!a||!s||i(o(a,n))!==i(o(s,n)))return null;let c=y(e,t)<=0?e:t,l=y(e,t)<=0?t:e,u=[],d=r(c),f=r(l);for(;d<=f;)u.push(i(d)),d.setDate(d.getDate()+1);return b(u,n)}function C(e,t){let n=(new Date(e,t,1).getDay()+6)%7,r=new Date(e,t,1-n),a=[];for(let e=0;e<42;e++){let n=new Date(r);n.setDate(r.getDate()+e),a.push({key:i(n),inMonth:n.getMonth()===t,date:n})}return a}function w(e){return e.map(e=>`\`${e}\` (${m[e]})`).join(`, `)}function T(e,t){let n=r(e),a=r(t);if(!n||!a||y(e,t)>0)return[];let o=[],s=new Date(n);for(;s<=a;)o.push(i(s)),s.setDate(s.getDate()+1);return o}function E(e){let n=r(e);if(!n)return null;let i=t(n.getDay());return{dateKey:e,dayKey:i,letter:h[i],nameEs:g[i],dayOfMonth:n.getDate()}}function D(e){return T(e.rangeStart,e.rangeEnd).map(E).filter(e=>e!==null)}function O(e,t){let n=new Set(t),r=D(e).map(e=>e.dayKey).filter(e=>n.has(e));return r.length===0?null:{...e,dayKeys:r}}function k(e,t=`sat`){return!e||e.length===0?t:e.includes(`sat`)?`sat`:e[e.length-1]??t}function A(e,t,n){let r=new Date(e,t+n,1);return{year:r.getFullYear(),monthIndex:r.getMonth()}}function j(e,t){return new Date(e,t,1).toLocaleDateString(`es-ES`,{month:`long`,year:`numeric`})}function M(e,t,n){return`${n} ${_(e)} (\`${e}\`, \`${t}\`)`}function N(e,t){let n=t?.dayKeys;if(!t||!n||n.length===0)return`
## Días a planificar

- \`weekStart\` del JSON: \`${e}\` (no lo cambies).
`;let r=t.rangeStart,i=t.rangeEnd,a=v(r,i),o=D({rangeStart:r,rangeEnd:i}),s=new Set(n),c=o.filter(e=>s.has(e.dayKey)),l=o.filter(e=>!s.has(e.dayKey)),u=c.length>0?c.map(e=>`  - ${M(e.dateKey,e.dayKey,e.nameEs)}`).join(`
`):`  - ${w(n)}`,d=l.length===0?`- Días de descanso en esa ventana: **ninguno** (estudia todos los días de la ventana).`:`- Días de **descanso** en esa ventana (cero bloques):\n${l.map(e=>`  - ${M(e.dateKey,e.dayKey,e.nameEs)}`).join(`
`)}`;return`
## Días a planificar

- Ventana elegida: **${a}** (\`${r}\` → \`${i}\`).
- \`weekStart\` del JSON: \`${e}\` (no lo cambies).
- El usuario **eligió explícitamente** estos **${c.length||n.length} días de estudio**. Úsalos **todos**:
${u}
- \`day\` permitidos: ${w(n)}.
${d}
- **Obligatorio:** cada día de estudio debe tener bloques de estudio. **Prohibido** omitir uno para «encajar» el temario en menos jornadas.
- **Prohibido** crear bloques en días de descanso o fuera de la ventana.
- Esta elección **prevalece** sobre preferencias por defecto de sábado/domingo u otros días de descanso.
`}function P(e){return`## Ventana visible vs disponibilidad efectiva

En opositor.online la **rejilla visible** va de **${e.start} a ${e.end}** (Mi perfil → Estadísticas).
- Todos los bloques deben caber en esa ventana: \`start\` ≥ ${e.start} y \`end\` ≤ ${e.end}.
- Que la rejilla muestre ${e.label} **no** significa que deban ocuparse todas esas horas.
- Usa la **disponibilidad real** del usuario si ya está en el mensaje, perfil o preferencias.
- Si la disponibilidad **ya se conoce**, **no** preguntes de nuevo por ella.
- Si falta información esencial o hay incompatibilidad tareas/tiempo, pregunta **solo** lo necesario.
- **No** amplíes unilateralmente la jornada ni inventes franjas fuera de ${e.label}.

${c(`week-pack-study-prefs`)??`### Preferencias de referencia (si el usuario no indica otra cosa)

- Ventana **visible** del horario: la de la app (arriba). Eso **no** obliga a llenar todas las horas.
- Objetivo aproximado: **~35 h/semana** de estudio, **incluyendo clases**.
- Desayuno alrededor de las **11:00**.
- Comida y descanso: **14:00–16:00**.
- Descansos de ~**15 min** cada dos horas de estudio.
- Clase habitual CEAPRO: **jueves 16:30–20:00** (bloque \`red\`, sin \`items\`).
- Se puede estudiar el **sábado**.
- **Domingo** preferentemente de descanso, **salvo que el domingo esté entre los días de estudio elegidos**.
- Los **días de estudio** que el usuario marcó en la app **prevalecen** sobre estas preferencias: no dejes un día de estudio vacío ni programes un día de descanso.
- Estas preferencias **no** se imponen si el usuario indica excepciones en el mensaje.`}`}function F(e){return`## Agrupación temática inteligente (obligatoria)

La app aporta contenidos, restricciones, preferencias y el contrato JSON.
**Tú** analizas el significado de temas, normas, artículos y conocimientos,
identificas relaciones y diseñas la semana de forma pedagógicamente coherente.
**Prohibido** un reparto mecánico por orden de lista o por numeración de temas.

### 1. Analiza el conjunto antes de repartir franjas

Antes de colocar bloques horarios, mira **todos** los contenidos importantes de la semana.
Identifica relaciones entre: temas, lecturas normativas, artículos de memoria,
esquemas, fotocopias/materiales complementarios importantes, tests y conceptos específicos.
Agrupa lo relacionado para estudiarlo preferentemente el **mismo día** o en
**jornadas consecutivas**.
${e.contentSource===`ceapro`?`**No** distribuyas los contenidos siguiendo el orden del HTML de CEAPRO.
El orden de aparición en el documento **no** es el orden pedagógico.`:`**No** distribuyas los contenidos solo por el orden en que el usuario los listó
si otro orden temático es más coherente.`}

### 2. Materia predominante de cada jornada

Procura que cada jornada tenga **una materia jurídica/temática predominante**
(p. ej. función pública, contratación, procedimiento administrativo, organización
administrativa, gestión económico-financiera, laboral, igualdad, UE, constitucional,
administración electrónica — u otras que encajen con los contenidos reales).
Cuando puedas, **una materia por jornada**. Si hay que combinar, que sean afines y
**como máximo dos** contextos temáticos nuevos en el mismo día.
No fuerces la regla si choca con obligaciones de la fuente o con la disponibilidad.

### 3. Temas + legislación + artículos el mismo día

Siempre que sea posible, programa lectura normativa y memoria de artículos el
**mismo día** que los temas relacionados. Orientación (no inventar contenido):
- Función pública → TREBEP, Ley 5/2023 y sus artículos
- Contratación → LCSP, plazos/cuantías y artículos de contratación
- Procedimiento administrativo → Ley 39/2015 y artículos
- Organización administrativa → Ley 40/2015, Ley 9/2007
- Gasto público → TRLGHP, contabilidad, documentos presupuestarios
- Relaciones laborales → ET y laboral relacionada
- Igualdad → normativa de igualdad y arts. constitucionales/estatutarios afines

${e.contentSource===`ceapro`?`Estos ejemplos solo orientan relaciones. **No** añadas contenidos que CEAPRO
no haya marcado como importantes ni que el usuario no haya pedido.`:`Estos ejemplos solo orientan relaciones. **No** añadas temas, leyes ni artículos
que el usuario no haya aportado o pedido.`}
Si un artículo es de otra materia que los temas del día, muévelo a una jornada más afín.

### 4. Orden pedagógico dentro de cada materia

No basta agrupar: ordena para que unos conocimientos faciliten los siguientes.
Prioridad orientativa:
1. Marco general y conceptos fundamentales
2. Estructura y organización
3. Funcionamiento y procedimientos
4. Normativa relacionada
5. Artículos y datos concretos a memorizar
6. Tests y consolidación

Si un tema es base de otro, el introductorio **antes**. **No** ordenes solo por número de tema.

### 5. Reducir cambios innecesarios de contexto

Evita jornadas que salten entre materias ajenas (p. ej. gasto → Estatuto de Autonomía →
artículos de igualdad → PRL). Redistribuye entre días aprovechando relaciones.
Si no puedes evitar mezclar, agrupa cada materia en **bloques consecutivos** y usa
descansos largos (sobre todo la comida) para separar cambios grandes de contexto.

### 6. Excepción: recuperación activa y repetición espaciada

La agrupación temática rige el **aprendizaje nuevo**, lectura comprensiva y memorización inicial.
**No** impide que los repasos mezclen materias: repaso diario/SRS, errores, test semanal
de conceptos básicos, tests transversales, simulacros — pueden ser deliberadamente mixtos.
Aprendizaje inicial → coherencia temática. Consolidación → recuperación variada y distinguir conceptos.

### 7. Equilibrio de carga cognitiva

No concentres toda una materia densa en un solo día si sobrecarga.
Varios temas densos y relacionados → **jornadas consecutivas** con continuidad temática
(p. ej. lun fundamentos FP; mar planificación/selección; mié provisión/carrera/situaciones).
Dentro de cada materia, alterna comprensión, recuperación activa y memorización.

### 8. Análisis previo (interno; no lo vuelques en la salida)

Antes del JSON definitivo, haz internamente:
1. Extraer contenidos importantes de la semana
2. Identificar la materia de cada uno
3. Detectar relaciones tema–ley–artículo
4. Detectar conocimientos previos necesarios
5. Agrupar por bloques temáticos
6. Distribuir bloques en los días disponibles
7. Incorporar tests básicos, repasos y descansos
8. Comprobar carga diaria y semanal
9. Reducir cambios innecesarios de contexto
10. Generar el weekPack

**No** muestres este análisis en la salida final: solo el JSON (o una pregunta imprescindible).`}function I(e){let{weekStart:t,window:n,contentSource:r}=e;return`## Metodología de estudio (opositor.online)
${r===`ceapro`?`
### Contenido académico vs metodología

La regla «solo ítems amarillos» afecta al **temario/legislación/memoria** que viene de CEAPRO.
**No** impide programar actividades pedagógicas sobre esos mismos contenidos:
tests de conceptos básicos, repasos activos, test semanal, corrección de errores,
bloques de consolidación, descansos y (si aplica) repaso automático.
Esas actividades **no** son temario inventado ni recursos fantasma prohibidos.
`:`
### Contenido académico vs metodología

No inventes temario, leyes ni tests ordinarios que el usuario no haya nombrado.
Sí debes programar la **metodología** sobre el material aportado: conceptos básicos,
repaso activo, consolidación semanal, memoria, lectura normativa y descansos.
`}
### Contexto pedagógico (primera vuelta)

El estudiante puede estar en la **primera vuelta** al temario.
Objetivo principal: construir base, comprender conceptos fundamentales y
conservarlos con **recuperación activa** — no dominar todos los detalles en una sesión.
Prefiere **resúmenes didácticos Markdown**, esquemas y definiciones; también tiene el PDF original.
**No** presupongas lectura íntegra de documentos de 40–60 páginas por sesión.
Método principal de estudio inicial: **lectura comprensiva del resumen**.

### Distribución orientativa del tiempo (~35 h/semana, con clases)

- **40 %** comprensión de temas nuevos (~14 h)
- **25 %** tests básicos, repasos activos y consolidación (~8 h 45 min)
- **15 %** memorización de artículos (~5 h 15 min)
- **10 %** lectura normativa (~3 h 30 min)
- **10 %** clases CEAPRO (~3 h 30 min)

No son restricciones rígidas: adapta a dificultad, carga amarilla/importante, clases y disponibilidad.
**Evita** dedicar casi todo el tiempo solo a contenidos nuevos.

### Estados de la materia (elige el método, no solo el título del bloque)

Distingue **qué** hay que estudiar de **cómo** trabajarlo:

**Materia nueva**
- Lectura comprensiva del resumen (o del material disponible).
- Consulta de esquemas y definiciones.
- Test de conceptos básicos (MCQ / fill / ladder / ladder adaptativo).
- Corrección y comprensión de errores.

**Materia estudiada anteriormente**
- Recuperación activa inicial (escribir / recordar sin releer entero).
- Detección de conocimientos olvidados.
- Lectura **selectiva** de lo fallado o confuso.
- Refuerzo con fill o Ladder adaptativo cuando exista el test.

**Materia consolidada**
- Repaso de mantenimiento breve.
- Recuperación de errores / puntos débiles.
- Ampliación progresiva solo si cabe.

**No** conviertas automáticamente toda lectura normativa en sesión de lectura pasiva.
Si CEAPRO (u otra fuente) asigna una ley **ya estudiada**, puedes usar parte de esa
franja para conceptos fundamentales mediante escritura y recuperación activa,
conservando el **contenido obligatorio** de la fuente pero adaptando el método.

### Estudio inicial de cada tema nuevo (~90–120 min, test básico incluido)

Orientativo (materia nueva):
- 5–10 min: visión general
- 45–60 min: lectura comprensiva del resumen
- 5–15 min: esquemas / definiciones / recuperación sin consultar
- 15–20 min: test de conceptos básicos
- 10–15 min: corrección y comprensión de errores

Adapta a la dificultad. **No** cuentes dos veces el tiempo del test básico:
si el test va en bloque aparte, su duración forma parte del total del aprendizaje inicial.
Objetivo: fundamentos, no «terminar todas las páginas».

### Conceptos básicos individuales (temas planificados)

Por **cada \`topicCode\` distinto** cuyo estudio esté planificado (una sola vez aunque
haya ampliación NV, varias sesiones o «Ampliación N»):
- Reserva **15–20 min**, color \`green\`, preferentemente **después** de la sesión de estudio más adecuada.
- Ítem canónico:
  \`{ "kind": "quiz", "quizRole": "conceptos_basicos", "topicCode": "<código>", "label": "Conceptos básicos · Tema <N>" }\`
- El test **puede no existir aún**: no inventes \`linkedId\`, ids de preguntas ni estados.
  La app lo vinculará al crearlo (\`studyRole\` del quiz = \`conceptos_basicos\`).
- **No** dupliques el test por ampliaciones o sesiones repetidas del mismo código.
- Tema 99 y «Ampliación 99» → mismo \`topicCode: "99"\`, **un** test básico; puedes
  reservar sesiones distintas de estudio para ambos materiales (no borres la ampliación
  al deduplicar el código).

**Alcance del repaso semanal (importante):** el compuesto
\`conceptos_basicos_semana\` agrega solo conceptos básicos de **temas** (\`topicCode\`).
**No** incluyas automáticamente tests básicos de leyes, PDFs sueltos u otros documentos
sin código de tema. Para legislación planificada en la semana, usa un bloque aparte
con título tipo «Conceptos básicos · legislación» **sin** meter leyes históricas
no planificadas. La app puede componer el semanal de legislación solo con
\`documentIds\` explícitos ya vinculados. Diferencia: CB temas · CB legislación ·
otros CB · «Repaso de hoy» (SRS).

### Repaso activo diario

Reserva **20–30 min** al **comienzo** de cada jornada de estudio (si cabe).
Prioriza: lo del día anterior, fallos, semanas previas, pendiente de consolidar,
y (si hubiera SRS) lo que el sistema seleccione.
El horario **reserva tiempo**; **no** elijas a mano las preguntas concretas.

**«Repaso de hoy» (SRS real):** reserva **20–30 min** al **comienzo** de cada
jornada de estudio (si cabe), color \`orange\`, **sin \`items\`** (la app abre el
repaso con \`selectToday\` / composición dinámica). Título exacto preferente:
«Repaso de hoy». El horario **solo reserva el tiempo**; al abrir el bloque la
app genera o reanuda la sesión del día calendario actual (no reescribe días
pasados). **No** inventes \`quizRole\` ni ids internos para el SRS.
Si un test transversal ya está en el SRS, **no** lo programes completo cada día.
No obligues a releer todos los temas anteriores.

### Memorización de artículos

Sesiones preferentes **30–45 min**. Combina: recuperación de anteriores, comprensión de nuevos,
huecos / memorización activa, corrección. Evita varias horas seguidas solo de memoria.
Cuando puedas, agrupa artículos ligados a los temas del día.
Conserva **todos** los artículos importantes de la fuente; si no caben, **pregunta** prioridades
(no los elimines en silencio).
Stubs: \`title\` solo número; \`law\`; \`tags\` cortos; un article por número **y norma**
(el 5 del RGPD no es el 5 del Estatuto); \`card\` con el mismo \`titleHint\` + \`lawHint\`.
${r===`ceapro`?"El `title` de la tarjeta puede ser un resumen corto (máx. 80).\nLa `description` del bloque conserva **literal** el texto amarillo\n(incluida la norma, el tema o el documento de donde sale).\nPuedes **añadir** en `description`; **prohibido** quitar, resumir o parafrasear.":"En el `title` del bloque puedes citar números (p. ej. «Memoria · 39.2–5 TREBEP»)\nsin glosar de más. Si el material de origen es más largo, ponlo en `description`."}
**No** confundas artículos con DT, fotocopias, esquemas u otros «de memoria» → esos van
en bloques **sin** \`items\` (o mecanismos realmente soportados), no como stubs de artículo.

### Lectura normativa

Sesiones **30–45 min** centradas en partes prioritarias de las normas indicadas.
No asumas que una ley entera se comprende o memoriza en ese tiempo.
Prioriza: estructura, artículos importantes, conceptos clave, nexo con temas de la semana.
Agrupa materias afines (función pública → TREBEP / Ley 5/2023; contratación → LCSP;
gasto → presupuesto/contabilidad; laboral → ET) para menos cambios de contexto.

Si la norma es **nueva**: lectura comprensiva selectiva + (si procede) crear/hacer
conceptos básicos de la ley en franja aparte (sin meterla en el semanal de temas).
Si la norma es **ya estudiada**: prioriza recuperación activa / fill / ladder adaptativo
sobre relectura íntegra; la lectura pasa a ser selectiva tras detectar olvidos.
${r===`ceapro`?`No añadas normas que CEAPRO no haya marcado como importantes, salvo petición expresa.`:`No añadas normas que el usuario no haya indicado, salvo petición expresa.`}

### Tests transversales

El usuario puede tener tests de leyes, siglas, plazos LPAC/LCSP, cuantías, clasificaciones, etc.
- **No** los programes todos cada día.
- Si estuvieran en un SRS futuro, el mantenimiento ordinario iría en el repaso diario.
- Si no: rotalos en la semana (~20–30 min/sesión) solo si el usuario los **nombra** o
  están en su catálogo del mensaje. \`quiz\` + \`titleHint\` = **nombre exacto**.
- **No** inventes nombres ni referencias.
- Tests ladder: límite temporal de sesión; no hace falta terminar todos los niveles en un día.

### Consolidación semanal (obligatoria si hay temas de estudio)

Al **final de la semana** (último día de estudio del rango, tras el temario nuevo):
bloque(s) con color \`orange\` e ítem:
\`{ "kind": "quiz", "quizRole": "conceptos_basicos_semana", "weekStart": "${t}", "label": "Conceptos básicos · semana" }\`
La app genera el test semanal a partir de los CB **con \`topicCode\`** de los temas
planificados; **no** hace falta un JSON aparte de ChatGPT.
**No** auto-incluyas CB de leyes/documentos sin tema: evitaría un semanal inabarcable
y duplicaría preguntas. Una ampliación futura exigirá criterios explícitos de inclusión.
Tiempo: ~15 preguntas/tema × ~40 s + **25 %** corrección.
Ej.: 4 temas ≈ 50 min; 5 ≈ 65; 7 ≈ 90; 10 ≈ 125.
Si es largo, varias sesiones con el **mismo** ítem \`conceptos_basicos_semana\`.
Preferente el sábado si es el último día de estudio. **No** domingos de descanso.
Refuerzo extra solo si cabe.

### Organización orientativa de una jornada (ejemplo, no plantilla rígida)

Día ordinario con dos temas nuevos (~6 h efectivas):
- 09:00–09:30 repaso activo
- 09:30–10:40 tema nuevo 1 → 10:40–11:00 conceptos básicos 1
- 11:00–11:30 desayuno
- 11:30–12:40 tema nuevo 2 → 12:40–13:00 conceptos básicos 2
- 13:00–13:15 descanso → 13:15–14:00 memoria de artículos
- 14:00–16:00 comida/descanso
- 16:00–16:45 lectura normativa → 16:45–17:15 transversal (si procede)
- 17:15–17:30 descanso → 17:30–18:00 corrección/refuerzo

Adapta a nº de temas, dificultad, artículos, clases y disponibilidad.
**No** es obligatorio llenar toda la ventana ${n.label}.

### Organización orientativa de la semana

- Lun–mié: avance de temario + consolidación diaria
- Jueves: menor carga de nuevos si hay clase CEAPRO
- Viernes: avance + recuperación de anteriores
- Sábado: consolidación semanal, errores, pendientes
- Domingo: descanso (salvo indicación expresa)

El último día de estudio **no** debería ser solo contenidos nuevos.

### Prioridades si no cabe todo

1. Clases y contenidos prioritarios de la fuente
2. Comprensión de fundamentos
3. Tests básicos individuales
4. Tiempo razonable de repaso activo
5. Artículos importantes (repartir; no borrar en silencio)
6. Lectura normativa selectiva
7. Reducir secundarios / tests redundantes
8. Evitar elaborar materiales adicionales innecesarios

**No** elimines sistemáticamente los repasos lo primero.
Si prioridades e incompatibilidad con el tiempo: **pregunta** antes de generar el JSON.`}function L(e){let{weekStart:t,window:n,rangeLabel:r}=e;return`## Horario y contrato de bloques

- Solo días de estudio: ${e.allowedDaysLabel??`el rango **${r}**`}.
- Cada día de estudio debe tener bloques; no omitas ninguno.
- Colores: \`teal\` (temas), \`pink\` (memoria/artículos), \`yellow\` (ráfagas), \`green\` (tests),
  \`purple\` (mixto), \`orange\` (repaso / semanal), \`blue\` (secundario), \`red\` (clase/hito), \`grey\` (neutro).
  Paleta viva; evita pintar casi todo del mismo color.
- Bloques dentro de ${n.label}; sin solapes ni cruce de medianoche.
  \`start\`/\`end\` solo \`"HH:MM"\` con dígitos; **prohibido** placeholders (\`"13:?"\`).
- \`title\` del bloque: máx. 80 caracteres (texto de la tarjeta).${e.contentSource===`ceapro`?` Resumen de qué toca; puedes añadir método («Memoria ·», «Tema 53 ·»).`:` Memoria de artículos: cita números (p. ej. «Memoria · 39.2–5 TREBEP»).`}
- \`description\` del bloque: opcional, texto largo. ${e.contentSource===`ceapro`?`Si el bloque sale de uno o varios ítems **amarillos**, \`description\`
  **copia el texto literal TAL CUAL** de cada uno (fuente, tema, documento, ley,
  paréntesis). Puedes añadir; **prohibido** quitar, resumir o parafrasear.
  Si agrupas varios amarillos, incluye el texto literal de **cada** uno.`:`Úsala cuando el título corto no baste para saber qué estudiar o de dónde sale.`}
- Cada \`card\`: \`titleHint\` = \`title\` del stub (solo número) + \`lawHint\`.
- Documentos: \`topicCode\` = el de \`topics[]\`.
- En \`articles[].title\` / \`titleHint\`: **prohibido** «Art.» / «Artículo».

### Qué poner en \`items\`

- Estudio de tema/PDF → \`document\` + \`topicCode\`
- Artículo a memorizar → \`card\` + \`titleHint\` + \`lawHint\`
- Conceptos básicos por tema → \`quiz\` + \`quizRole": "conceptos_basicos"\` + \`topicCode\`
  (**excepción** a «no inventar tests»; referencia anticipada)
- Conceptos básicos semanal (temas) → \`quiz\` + \`quizRole": "conceptos_basicos_semana"\` + \`weekStart": "${t}"\`
- Conceptos básicos semanal (legislación planificada) → \`quiz\` + \`quizRole": "conceptos_basicos_semana_legis"\` + \`weekStart": "${t}"\` (solo documentos de la semana; la app resuelve CB por \`documentIds\` vinculados)
- Otro test real (o que el usuario vaya a importar) → \`quiz\` + \`titleHint\` = **nombre exacto**
- Fotocopias, esquemas, cuadros, «de memoria» sin artículo legal → **omite \`items\`**; el \`title\` nombra el material${e.contentSource===`ceapro`?" y `description` copia **literal** el texto amarillo":``}
- Lectura de norma sin tema numerado → **omite \`items\`**; el \`title\` nombra la norma concreta${e.contentSource===`ceapro`?" y `description` copia **literal** el texto amarillo":``}
- Clase / dudario / bloque sin recurso abrible → **omite \`items\`**
- **Prohibido** inventar \`kind: "tag"\` con etiquetas de temario («LAJA», «Repaso», «CEAPRO»)
- \`tag\` solo si hay colección/hashtag real (\`tagHint\` sin #)
- Repaso de errores con artículos: cada card con label distinto; no N clones con el mismo label

### Prohibido inventar recursos ordinarios

No inventes tests con \`titleHint\` inventado, documentos/cards fantasma, tags CEAPRO, \`linkedId\`,
ids de preguntas/intentos ni estados internos.
**Excepción explícita:** \`quizRole\` \`conceptos_basicos\` / \`conceptos_basicos_semana\`
(la app los resuelve). Bloques de repaso activo / consolidación **sin** ítems inventados están bien.`}function R(e){let{weekStart:t,window:n,rangeLabel:r,contentSource:i}=e;return`## Autocomprobación obligatoria (antes del JSON)

${i===`ceapro`?"- ¿Todo el temario/legislación/memoria sale de ítems amarillos del panel correcto (sin mezclar semanas)?\n- ¿Cada bloque que sale de un amarillo tiene en `description` el texto **TAL CUAL** (se puede añadir; no se ha quitado fuente, tema, documento ni ley)?\n- ¿He conservado ampliaciones aunque el `topicCode` esté deduplicado?\n- ¿He evitado añadir temario inventado?":`- ¿El temario/artículos salen de lo que aportó el usuario (sin inventar)?`}
- ¿He analizado todos los contenidos **antes** de distribuirlos (no solo el orden de la fuente)?
- ¿He agrupado los temas relacionados y situado lecturas/artículos junto a su materia cuando cabía?
- ¿He respetado un orden pedagógico lógico (no solo numeración de temas)?
- ¿He evitado cambios innecesarios de contexto y sobrecargar una sola jornada con materia densa?
- ¿Existe una distribución temática **más coherente** que la que estoy proponiendo?
- ¿Cada \`topicCode\` de estudio tiene su test \`conceptos_basicos\` (sin duplicar por ampliación)?
- ¿Hay \`conceptos_basicos_semana\` con \`weekStart\` = \`${t}\` si hay temas de estudio, tras el temario nuevo?
- ¿He mantenido los repasos diarios y el semanal?
- ¿Artículos importantes incluidos, cada uno con stub, sin \`answer\`/textos legales?
- ¿Lecturas normativas importantes incluidas (sin inventar normas)?
- ¿Clases y descansos respetados? ¿Disponibilidad efectiva (no solo la rejilla)?
- ¿Suma de tiempos razonable? ¿Sin solapes? ¿Bloques dentro de ${n.label}?
- ¿Todos los \`day\` son días de estudio (${e.allowedDaysLabel??`rango ${r}`}) y **cada** día de estudio tiene bloques?
- ¿Cero recursos ordinarios inventados? ¿Referencias anticipadas solo con \`quizRole\` canónico?
- ¿Raíz \`kind\` === \`"weekPack"\`? ¿\`schedule.kind\` === \`"weeklySchedule"\`?

Si todo es correcto → **solo** el JSON válido (sin markdown envolvente ni prosa; **sin** volcar el análisis temático).
Si falta la fuente, la semana no encaja o hay incompatibilidad esencial → **pregunta** antes de generar.`}function z(e){return[P(e.window),F(e),I(e),L(e),R(e)].join(`

`)}function B(e,t,n){let r=d(t),i=f(r),a=n?.rangeStart??e,o=n?.rangeEnd??e,c=n?.dayKeys,u=v(a,o),p=N(e,n),m=z({weekStart:e,window:r,rangeLabel:u,allowedDaysLabel:c&&c.length>0?w(c):void 0,contentSource:`user`}),h=c?.[0]??`mon`,g=k(c);return s(`week-pack-planning`,{missingSlot:`empty`,slots:{weekStart:e,daysSection:p,articleRules:l(),pedagogy:m,firstDay:h,followUpDay:g,morningStart:i.morningStart,morningEnd:i.morningEnd,eveningStart:i.eveningStart,eveningEnd:i.eveningEnd}})}function V(e){return`## Fuente obligatoria: HTML de Planificación CEAPRO

El usuario debe aportarte el **HTML** de «Planificación de estudio semanal» (CEAPRO).

### Si el usuario **aún no** ha subido / pegado ese HTML

1. **No inventes** la semana ni generes JSON.
2. Pídele en español que adjunte o pegue el HTML.
3. Dónde está:
   - Entra en **Planificación de estudio semanal** (portal CEAPRO).
   - Sitúate en la **pestaña de la semana** que quiere subir
     (p. ej. «14–20 DIC · ACTUAL»).
   - Pulsa **«Descargar HTML»**.
   - Adjunta ese \`.html\` (o pégalo) **junto con este prompt**.
4. Cuando tengas el HTML, continúa.

### Si el HTML **ya** está en el mensaje / adjunto

Úsalo como única fuente del **contenido académico** de la semana.
No completes con temario inventado.

### Extracción correcta (el archivo puede traer varias semanas)

El HTML descargado **puede contener varias semanas completas**, aunque el nombre
del archivo solo mencione una. **No** extraigas todos los amarillos del documento
de golpe.

Procedimiento obligatorio:

1. Localiza los paneles \`.week-panel\`.
2. Identifica el panel cuyo **encabezado y rango de fechas** coincidan con la
   semana solicitada (**${e}** / \`weekStart\` del JSON).
3. Extrae **exclusivamente** los contenidos de ese panel.
4. **No** uses automáticamente \`.current-week\` o \`.print-active\` si no
   coinciden con el rango solicitado.
5. **No** mezcles contenidos de semanas distintas.
6. **No** uses el nombre del archivo como única referencia temporal.
7. Ignora CSS, JavaScript, imágenes en base64 y elementos de navegación.
8. Contenido importante: elementos \`.item.important\` (fondo amarillo).
   La estrella ★ puede generarse solo con CSS — **no** dependas de encontrar
   el carácter «★» en el HTML.
9. Si el rango solicitado **no** está en el HTML → informa al usuario y pide
   el archivo correcto. **Prohibido** generar un weekPack con otra semana
   sin autorización expresa.`}function H(){return'## Solo lo amarillo (importante) del panel seleccionado\n\nIncluye en el planning **solo** los ítems `.item.important` del panel de la\nsemana solicitada, salvo que el usuario diga explícitamente lo contrario.\n\nClasifica:\n\n| Sección CEAPRO | Qué hacer en el weekPack |\n|---|---|\n| **Temas a estudiar** | `topics[]` + bloques `document` (`topicCode` = nº del tema). `title` corto; `description` = texto amarillo literal |\n| **Legislación** | Lectura normativa: bloque **sin** `items` inventados; `title` corto; `description` = texto amarillo **literal** |\n| **Artículos de memoria** | Stubs en `articles[]` + `card` con `titleHint` numérico y `lawHint`. `title` corto; `description` = texto amarillo completo (norma incluida) |\n| **Otros conocimientos de memoria** | Fotocopias, esquemas, plazos, DT… → bloque **sin** `items`. `title` corto; `description` = texto amarillo **literal** |\n| **Esquemas** | Bloque sin `items` o prioriza el tema. `title` corto; `description` literal del amarillo |\n| **Tests importantes** | Solo si el usuario tiene (o nombrará) ese test: `quiz` + `titleHint` exacto; si no, bloque sin `items` o omite el recurso inventado |\n| **Casos prácticos importantes** | Bloque sin `items` inventados (o `quiz` solo con nombre real) |\n\n### Temas, NV y ampliaciones\n\n- Identifica temas por `topicCode` (nº CEAPRO, p. ej. `"99"`).\n- Indicaciones «NV», «Ampliación», etc. se conservan en títulos/notas si ayudan\n  a identificar el material, pero **no** generan códigos distintos.\n- Ejemplo: «Tema 99» y «Ampliación 99» → ambos `topicCode: "99"`.\n  Puedes reservar **sesiones distintas** de estudio; un **único** test de\n  conceptos básicos activo para ese código.\n- **No** elimines la ampliación de la planificación al deduplicar el código.\n\n«Tema a esquematizar: N» del badge → puedes priorizar ese tema en el horario\nsi está entre los amarillos.\n\n### Título corto + descripción literal (obligatorio)\n\nLa **tarjeta** del horario muestra `title` (máx. 80): un resumen de qué toca.\nAl editar el bloque, el drawer muestra `description`: ahí va la info completa.\n\nDe cada `.item.important` que programes:\n- `title`: resumen corto (puedes añadir método: «Memoria ·», «Tema 53 ·»).\n- `description`: **copia el texto amarillo TAL CUAL**.\n\n- **Puedes añadir** en `description` (método, agrupación).\n- **Prohibido quitar, resumir, parafrasear o acortar** el amarillo en\n  `description`. Conserva paréntesis, documentos, temas, leyes, artículos,\n  DA/DT e instrucciones de la fuente.\n- Incorrecto: `description` = «17 + 28» o «Porcentajes mínimos de votos…»\n  si el amarillo decía más (p. ej. el documento 12 o la ley completa).\n- Correcto: `title`: «Memoria · Mesas de las tres cámaras»;\n  `description`: «Composición de las Mesas del Congreso, del Senado y del\n  Parlamento de Andalucía.»\n- Correcto: `title`: «Memoria · % mínimo de votos»;\n  `description`: «Porcentaje mínimo de votos para obtener representación\n  (Usad el documento 12, PORCENTAJE MÍNIMO DE VOTOS PARA OBTENER\n  REPRESENTACIÓN subido a la plataforma)».\n- Si un bloque agrupa varios amarillos, `description` incluye el texto\n  literal de **cada** uno (puedes separarlos con salto de línea).\n- `articles[].title` sigue siendo **solo el número**; `law` el nombre oficial\n  **completo**. El detalle de la fuente va en `description`, no se pierde\n  al crear el stub.'}function U(e,t,n){let r=d(t),i=f(r),a=n?.rangeStart??e,o=n?.rangeEnd??e,c=n?.dayKeys,u=v(a,o),p=N(e,n),m=z({weekStart:e,window:r,rangeLabel:u,allowedDaysLabel:c&&c.length>0?w(c):void 0,contentSource:`ceapro`}),h=c?.[0]??`mon`,g=k(c);return s(`week-pack-ceapro`,{missingSlot:`empty`,slots:{weekStart:e,rangeLabel:u,daysSection:p,htmlExtraction:V(u),yellowContent:H(),articleRules:l(),pedagogy:m,firstDay:h,followUpDay:g,morningStart:i.morningStart,morningEnd:i.morningEnd,eveningStart:i.eveningStart,eveningEnd:i.eveningEnd}})}function W(e,t){let n=d(t),r=f(n);return s(`weekly-schedule`,{missingSlot:`empty`,slots:{weekStart:e,windowLabel:n.label,windowSection:p(n),titleMax:`80`,morningStart:r.morningStart,morningEnd:r.morningEnd,eveningStart:r.eveningStart,eveningEnd:r.eveningEnd}})}export{D as a,x as c,O as d,C as i,j as l,U as n,S as o,B as r,v as s,W as t,A as u};