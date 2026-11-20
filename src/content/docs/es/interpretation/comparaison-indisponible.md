---
title: Comparación no disponible
description: Entender un indicador atenuado y la insignia «Sin calibrar».
sidebar:
  order: 2
---

Un indicador puede seguir mostrándose sin reclamar ningún rango de referencia. Es el caso cuando la comparación no es fiable.

## Cuándo ocurre

- La **potencia HF** se calcula fuera de los límites de la Task Force 0,15–0,40 Hz, por ejemplo con un preajuste de bandas no estándar.
- La duración de la medición es demasiado corta para calibrar la métrica.

## Lo que ves

- La barra sigue dibujada, pero **atenuada** (opacidad reducida).
- El cursor adopta un color **neutro**, sin estado.
- Aparece una **insignia de advertencia** junto al título de la métrica. Al pasar el cursor, muestra «Sin calibrar» y el motivo completo.
- Las etiquetas numéricas —por debajo, norma esperada, por encima— están **ocultas**: no se reclama ningún rango.

Por tanto, el indicador no se sustituye por un mensaje: el valor medido sigue posicionado en la barra, pero sin calibración.

## En la exportación

El informe PDF imprime la barra atenuada y la insignia «Sin calibrar». El motivo no figura en él: la exportación no es interactiva y no abre ninguna información emergente.

:::tip
Para restablecer la calibración de la potencia HF, vuelve a cortes compatibles con la Task Force (0,04 / 0,15 / 0,40 Hz) en la pestaña Dominio frecuencial.
:::
