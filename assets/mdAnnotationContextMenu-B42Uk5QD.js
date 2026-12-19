import{i as e}from"./rolldown-runtime-COiEfhsA.js";import{i as t,t as n}from"./react-C-U61RdZ.js";import{t as r}from"./Icon-DQkthRFw.js";import{t as i}from"./Ventana--nwwi3IA.js";import{t as a}from"./copyText-DGk7Uv8F.js";import{a as o,i as s,n as c,o as l}from"./scope-DhZzB7Z1.js";import{mt as u}from"./index-DC_umG_L.js";import{t as d}from"./Textarea-6lMQJjE6.js";var f=e(t(),1);function p(e){let t=e.trim();return u(`Actúa como mi preparador experto para la oposición A1.1100 de la Junta de Andalucía. Convierte el fragmento en un esquema para estudiarlo de un vistazo.

## Fragmento

${t}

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
- Un solo diagrama. Sin estilos, colores ni clics.`)}var m=n();function h({kind:e,initial:t,quote:n,onClose:o,onSave:s}){let[c,l]=(0,f.useState)(t);(0,f.useEffect)(()=>l(t),[t]);let u=e===`definition`?t.trim()?`Editar definición`:`Añadir definición`:t.trim()?`Editar esquema`:`Añadir esquema`;return(0,m.jsxs)(i,{title:u,onClose:o,confirmLabel:`Guardar`,onConfirm:()=>s(c),confirmDisabled:!c.trim(),headerLeft:e===`esquema`?(0,m.jsx)(`button`,{type:`button`,className:`btn btn--ghost btn--icon btn--muted ventana__no-autofocus`,"aria-label":`Copiar prompt`,title:`Copiar prompt`,onClick:()=>void a(p(n),`Prompt copiado.`),children:(0,m.jsx)(r,{name:`cognition`})}):void 0,children:[(0,m.jsxs)(`p`,{className:`field__hint`,style:{marginTop:0},children:[`Texto: «`,n.length>80?`${n.slice(0,80)}…`:n,`»`]}),(0,m.jsxs)(`label`,{className:`field`,children:[(0,m.jsx)(`span`,{className:`field__label`,children:e===`definition`?`Definición`:`Código del esquema`}),(0,m.jsx)(d,{rows:e===`definition`?5:12,value:c,onChange:e=>l(e.target.value),spellCheck:e===`definition`,autoFocus:!0,placeholder:e===`definition`?`Párrafos, **negrita**, listas con - …`:`flowchart TD
  A-->B`})]})]})}function g(e,t,n){return e.find(e=>e.quote===t&&l(e)&&c(e,n))||(e.find(e=>e.quote===t&&!l(e)&&c(e,n))??null)}function _(e,t,n){let r=g(e,t,n);return{quote:t,occurrence:n,existing:r,activeHere:!!(r&&c(r,n))}}function v(e){let t=e.existing?s(e.existing):{id:e.newId,quote:e.quote},n=e.value.trim();return e.kind===`definition`?{...t,id:t.id||e.newId,quote:e.quote,definition:n,...t.esquema?{esquema:t.esquema}:{}}:{...t,id:t.id||e.newId,quote:e.quote,esquema:n,...t.definition?{definition:t.definition}:{}}}function y(e,t){return o(e,t)}function b(e){return{id:e.id,quote:e.quote}}function x(e,t,n){let r=n?.includeEsquema===!0,i=!!(e.existing?.definition&&e.activeHere),a=[];return i?a.push({id:`definition`,label:`Editar definición`,icon:`info`,onSelect:()=>t.onEditDefinition(l(e.existing)?`here`:`global`)}):a.push({id:`definition`,label:`Añadir definición`,icon:`info`,submenu:[{id:`definition-global`,label:`En todas las coincidencias`,description:`Este y el resto de documentos`,onSelect:()=>t.onEditDefinition(`global`)},{id:`definition-here`,label:`Solo en esta aparición`,description:`Únicamente el texto seleccionado`,onSelect:()=>t.onEditDefinition(`here`)}]}),r&&t.onEditEsquema&&a.push({id:`esquema`,label:e.existing?.esquema?`Editar esquema`:`Añadir esquema`,icon:`stack`,onSelect:t.onEditEsquema}),e.existing&&e.activeHere&&a.push({id:`remove-here`,label:`Quitar en esta aparición`,icon:`close`,onSelect:t.onRemoveHere}),e.existing&&a.push({id:`remove-all`,label:n?.removeAllLabel??(e.existing.definition&&!l(e.existing)?`Quitar definición en todos los documentos`:`Quitar en todas las apariciones`),icon:`delete`,onSelect:t.onRemoveAll}),a}export{_ as a,x as i,b as n,h as o,y as r,v as t};