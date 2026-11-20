---
title: Metodología
description: Procesamiento de la señal, fuentes de las normas y límites de la herramienta.
sidebar:
  label: Vista general
  order: 0
---

HRV Explorer reivindica cálculos respaldados por los consensos publicados, sin puntuación propietaria ni fórmula opaca. Esta sección documenta qué se hace, con qué referencias y qué no pretende hacer la herramienta.

## Principios

- Los intervalos R-R brutos se conservan; la corrección de artefactos produce una serie N-N distinta.
- Cada métrica la calcula el motor compartido, sobre la ventana activa.
- Las normas proceden de una tabla consolidada multifuente, interpolada a las franjas de edad de la aplicación.
- Ningún dato de medición se envía a un servicio de terceros.

## Para profundizar

- [Procesamiento de la señal](/es/methodologie/traitement-du-signal/) — cadena de cálculo, filtrado, espectro y respiración.
- [Normas demográficas](/es/methodologie/normes-demographiques/) — fuentes, interpolación y condiciones de validez.

## Otras referencias

- **Task Force ESC/NASPE (1996)** — estándares de medición de la VFC y límites de las bandas espectrales.
- **Laborde et al. (2017)** — recomendaciones metodológicas y lista de comprobación de los factores de confusión.
- **Tarvainen et al. (2014)** — implementación de referencia del análisis espectral.

## Límites asumidos

La herramienta no sustituye ni a un electrocardiograma ni a la evaluación de un profesional. No proporciona conclusiones automáticas y no envía ningún dato a un servicio de terceros. Las normas publicadas describen poblaciones en buena condición: no constituyen umbrales de alerta.

Una evaluación de la VFC se interpreta en tendencia, sobre mediciones repetidas en condiciones comparables — no sobre un valor aislado.
