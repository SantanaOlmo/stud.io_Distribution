import{c as e,s as t}from"./learningUi-C7sSP1Ar.js";import{t as n}from"./plainTextCanvasOutput-BvfF6YOv.js";var r=`# TEMA 6: Título oficial del tema

## Introducción

Breve contextualización jurídica con fundamento normativo y competencias cuando proceda.

## 1. Primer epígrafe principal

Desarrollo de examen con **conceptos jurídicos**, normativa aplicable y datos concretos.

## 2. Segundo epígrafe principal

…

## Conclusión

Síntesis breve y específica del tema para la Administración pública.
`;function i(){return e(`md-desarrollo-ideal`)}i();function a(){return e(`md-summary-tema`)}a();function o(){return e(`md-summary-ley`)}o();function s(e,t){let r=t.trim();return n(r?`${e.trim()}

## Ejemplo Markdown mínimo (copia de referencia)

\`\`\`markdown
${r}
\`\`\`
`:e.trim())}var c=`# TEMA 6: Título oficial del tema

## 1. Primer epígrafe principal

Explicación didáctica con **conceptos clave**, plazos y órganos competentes.

### 1.1. Subapartado

- Punto esencial de examen
- Dato concreto (plazo, porcentaje, mayoría…)

## 2. Segundo epígrafe principal

…`;function l(e){return e===`summary`?c:e===`desarrollo_ideal`?r:``}function u(){return e(`quiz-caso`)}u();function d(){return e(`quiz-categorias`)}d();function f(){return e(`quiz-fill-inline`)}f();function p(){return e(`quiz-fill`)}p();function m(){return e(`quiz-ladder`)}m();function h(){return e(`quiz-mcq`)}h();function g(){return e(`quiz-tabla`)}g();function _(e){return e?.visualPrompt?e.visualPrompt:e?.allowVisualResources===!0}function v(e,r,i){let a=t(e.trim(),_(i)),o=r.trim();return n(o?`${a}

## Ejemplo JSON mínimo (copia de referencia)

${o}
`:a)}var y=`{
  "schemaVersion": 1,
  "kind": "quiz",
  "format": "mcq",
  "title": "Tema ejemplo",
  "tags": ["ejemplo"],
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
      "correctKey": "a"
    }
  ]
}`,b=`{
  "schemaVersion": 1,
  "kind": "quiz",
  "format": "fill",
  "title": "Consejerías y órganos",
  "tags": ["andalucia"],
  "questions": [
    {
      "number": 1,
      "prompt": "Indica las 13 consejerías",
      "format": "fill",
      "blanksAnyOrder": true,
      "blanks": [
        { "id": "1", "label": "1", "accepted": ["Presidencia"] },
        { "id": "2", "label": "2", "accepted": ["Hacienda"] },
        { "id": "3", "label": "3", "accepted": ["Educación"] }
      ]
    },
    {
      "number": 2,
      "prompt": "Denominación completa de la AGE",
      "format": "fill",
      "blanks": [
        {
          "id": "1",
          "accepted": ["Administración General del Estado"],
          "caseWords": ["Administración", "General", "Estado"]
        }
      ]
    }
  ]
}`,x=`{
  "schemaVersion": 1,
  "kind": "quiz",
  "format": "fill",
  "blankPresentation": "inline",
  "title": "Art. 153.4 LCSP · penalidad",
  "tags": ["LCSP", "153"],
  "questions": [
    {
      "number": 1,
      "prompt": "Se le exigirá el importe del {{cuantia}} del {{base}}, {{iva}}, en concepto de penalidad. (art. 153.4 LCSP)",
      "format": "fill",
      "blankPresentation": "inline",
      "blanks": [
        {
          "id": "cuantia",
          "accepted": ["3 por ciento", "3 %", "3%"]
        },
        {
          "id": "base",
          "accepted": ["presupuesto base de licitación"]
        },
        {
          "id": "iva",
          "accepted": ["IVA excluido"],
          "caseWords": ["IVA"]
        }
      ]
    }
  ]
}`,S=`{
  "schemaVersion": 1,
  "kind": "quiz",
  "format": "ladder",
  "title": "Plazos Ley 39/2015",
  "tags": ["39/2015", "plazos"],
  "ladderBriefings": true,
  "ladderBriefingFallback": false,
  "ladderOpenProgression": false,
  "ladderShowCanonicalOnCorrect": false,
  "questions": [
    {
      "number": 1,
      "level": 1,
      "prompt": "Si la norma del procedimiento no fija plazo, el máximo para resolver y notificar es… (art. 21.3 LPAC)",
      "format": "fill",
      "blanks": [
        {
          "id": "1",
          "accepted": ["3 meses"],
          "keywords": ["3", "meses"]
        }
      ],
      "explanation": "Art. 21.3 LPAC: plazo máximo de **3 meses** si la norma no fija otro."
    },
    {
      "number": 2,
      "level": 2,
      "prompt": "Puerta común de entrada a la información, los servicios y los trámites de una Administración. No es una sede concreta. ¿Sigla y nombre? (art. 7 RD 203/2021)",
      "format": "fill",
      "blanks": [
        { "id": "sigla", "label": "Sigla", "accepted": ["PAGe"] },
        {
          "id": "nombre",
          "label": "Nombre",
          "accepted": ["punto de acceso general electrónico"]
        }
      ],
      "explanation": "Art. 7 RD 203/2021: **PAGe** = **punto de acceso general electrónico**."
    },
    {
      "number": 3,
      "level": 3,
      "prompt": "Conjunto de órganos de la Administración del Estado. ¿Denominación completa? (mayúsculas en Administración, General y Estado)",
      "format": "fill",
      "blanks": [
        {
          "id": "1",
          "accepted": ["Administración General del Estado"],
          "caseWords": ["Administración", "General", "Estado"]
        }
      ],
      "explanation": "Denominación oficial: **Administración General del Estado**."
    }
  ]
}`,C=`{
  "schemaVersion": 1,
  "kind": "quiz",
  "format": "caso_practico",
  "title": "Caso práctico ejemplo",
  "passage": "Texto largo del supuesto…",
  "tags": ["ejemplo"],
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
      "correctKey": "a"
    }
  ]
}`,w=`{
  "schemaVersion": 1,
  "kind": "quiz",
  "format": "tabla",
  "title": "Estructura básica de la Administración de la Junta",
  "tags": ["junta", "organizacion"],
  "questions": [
    {
      "number": 1,
      "prompt": "ÓRGANOS QUE INTEGRAN LA ESTRUCTURA BÁSICA DE LA ADMINISTRACIÓN DE LA JUNTA (Bajo la superior dirección del Consejo de Gobierno)",
      "format": "fill",
      "blankPresentation": "tabla",
      "tabla": {
        "header": "ÓRGANOS QUE INTEGRAN LA ESTRUCTURA BÁSICA DE LA ADMINISTRACIÓN DE LA JUNTA (Bajo la superior dirección del Consejo de Gobierno)",
        "columnCount": 3,
        "cells": [
          { "id": "superior", "text": "Superior", "row": 0, "col": 0 },
          { "id": "consejeria", "text": "Consejería", "row": 0, "col": 1, "colSpan": 2 },
          { "id": "directivos", "text": "Directivos", "row": 1, "col": 0, "rowSpan": 7 },
          { "id": "centrales", "text": "Centrales", "row": 1, "col": 1, "rowSpan": 4 },
          { "id": "vice", "text": "Viceconsejería", "row": 1, "col": 2 },
          { "id": "sg", "text": "Secretaría general", "row": 2, "col": 2 },
          { "id": "sgt", "text": "Secretaría general técnica", "row": 3, "col": 2 },
          { "id": "dg", "text": "Dirección general", "row": 4, "col": 2 },
          { "id": "perifericos", "text": "Periféricos", "row": 5, "col": 1, "rowSpan": 3 },
          { "id": "del-gob", "text": "Delegación del Gobierno de la Junta de Andalucía", "row": 5, "col": 2 },
          { "id": "del-prov", "text": "Delegación provincial de la consejería", "row": 6, "col": 2 },
          { "id": "del-terr", "text": "Delegación territorial", "row": 7, "col": 2 }
        ]
      }
    }
  ]
}`,T=`{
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
}`,E={mcq:y,fill:b,ladder:S,categorias:T,caso_practico:C,tabla:w},D=[y,b,x,S,T,C,w];export{i as _,g as a,p as c,u as d,c as f,a as g,o as h,v as i,f as l,s as m,x as n,h as o,l as p,D as r,m as s,E as t,d as u};