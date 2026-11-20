---
title: Normas demográficas
description: Origen de los umbrales, interpolación y condiciones de validez.
sidebar:
  order: 3
---

Los indicadores normativos no se basan en un único estudio. La tabla de referencia consolida varias publicaciones.

## Fuentes

- **Sammito & Böckelmann (2016)** — valores de referencia RMSSD y SDNN para 20–59 años.
- **Voss et al. (2015)** — influencia de la edad y del sexo; contribución a las franjas 60–74 años.
- **Dantas et al. (2018), cohorte ELSA-Brasil** — potencia HF y franja 60–74 años.
- **Nunan et al. (2010)** — revisión sistemática de los valores normales; potencia HF de los 20–34 años y `meanRR`.

## Construcción de los umbrales

Las franjas publicadas no coinciden con las siete franjas de edad de la aplicación (`18-24` a `75+`). Los percentiles se **interpolan linealmente** y después se **acotan** en los extremos, sin extrapolación.

Se necesitan dos conversiones:

- la potencia HF, publicada en `ln(ms²)`, se reconvierte mediante exponenciación y se reparte entre los dos sexos;
- la frecuencia cardíaca media se deriva de `meanRR` publicado (`FC = 60000 / meanRR`).

El detalle métrica por métrica figura en [Interpretación](/es/interpretation/#una-tabla-consolidada-no-una-sola-fuente).

## Condiciones de validez

- **Postura**: los valores de referencia se establecen en decúbito supino.
- **Duración**: ventana de cinco minutos.
- **Población**: adultos en buena condición; no se trata de umbrales de alerta.
- **Bandas**: la potencia HF solo está calibrada en los límites Task Force 0,15–0,40 Hz.

:::caution
Una medición sentada o de pie sigue siendo analizable, pero la comparación con los indicadores solo es plenamente válida en decúbito supino, sobre una ventana de cinco minutos.
:::
