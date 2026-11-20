---
title: Espectro de Welch
description: Leer la densidad espectral de potencia y localizar los picos LF y HF.
sidebar:
  order: 7
---

El espectro ocupa la pestaña **Dominio frecuencial**. Representa la densidad espectral de potencia (DSP, en `ms²/Hz`) calculada mediante el método de Welch, con ventana de Hamming y remuestreo cúbico a 4 Hz.

## Ejes y bandas

- **Eje horizontal**: frecuencia de 0,00 a 0,50 Hz, graduada cada 0,10 Hz.
- **Eje vertical**: amplitud de la DSP, ajustada al máximo observado.
- Las áreas coloreadas delimitan cuatro bandas:

| Banda | Intervalo estándar |
| --- | --- |
| VLF | 0,00 – 0,04 Hz |
| LF | 0,04 – 0,15 Hz |
| HF | 0,15 – 0,40 Hz |
| VHF | 0,40 – 0,50 Hz |

## Picos dominantes

La aplicación marca automáticamente el máximo de la banda LF (punto verde, «LF Peak X.XX Hz») y el de la banda HF (punto azul, «HF Peak X.XX Hz»). Los picos siguen los cortes de bandas si los modificas.

## Grabaciones cortas

Por debajo de **256 segundos** (menos de 4 minutos), una insignia señala una resolución espectral reducida, con un texto emergente que explica la dificultad para distinguir LF y VLF.

## Cursor de inspección

Al pasar el cursor, una línea vertical, un punto sobre la curva y una cápsula indican la banda, la frecuencia y la DSP en el punto señalado.

:::note
El espectro de la VRC y el espectro respiratorio son dos paneles distintos, con su propia segmentación. No confundas sus menciones de duración.
:::
