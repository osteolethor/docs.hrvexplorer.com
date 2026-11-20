---
title: Tacograma R-R
description: Leer la serie completa, localizar los artefactos e inspeccionar un latido.
sidebar:
  order: 2
---

El tacograma muestra la serie completa del registro o del archivo importado.

## Lectura del gráfico

- **Eje horizontal**: tiempo acumulado de la sesión, en segundos o en formato `MM:SS` según la escala.
- **Eje vertical**: duración del intervalo R-R en milisegundos.
- Los latidos sucesivos se unen mediante una línea continua.

## Latidos anómalos

Los latidos identificados como artefactos o corregidos por el filtro se muestran en un color distinto. Siguen visibles: la corrección no oculta el punto en el que la señal se perdió.

## Inspección al pasar el cursor

Pasa el cursor sobre el trazado para leer las coordenadas exactas de un latido: tiempo acumulado e intervalo en milisegundos.

## Ventana de análisis

Cuando hay una [ventana de análisis](/es/analyse/fenetre-analyse/) activa, los latidos situados fuera de ella pasan a gris atenuado; la zona seleccionada conserva sus colores. El contexto sigue siendo legible sin competir con la zona analizada.

:::note
El tacograma del modo directo es distinto: se trata de una ventana deslizante de 45 segundos, descrita en [Monitor en tiempo real](/es/acquisition/moniteur-temps-reel/).
:::
