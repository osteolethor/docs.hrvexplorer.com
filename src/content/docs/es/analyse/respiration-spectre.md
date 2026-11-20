---
title: Espectro respiratorio
description: Mostrar el análisis respiratorio y su influencia en la banda LF.
sidebar:
  order: 10
---

El análisis respiratorio es **opcional**. Se activa en las preferencias, pestaña Avanzado, con la casilla «Mostrar la información sobre la respiración», desmarcada por defecto.

## Qué muestra la casilla

Una sola casilla controla dos elementos de la pestaña Dominio frecuencial:

1. el **espectro respiratorio**, segundo panel bajo el espectro de la VRC;
2. la **tarjeta de síntesis**, en la columna de la derecha, bajo la potencia total.

Desmarcada, la pestaña solo muestra un gráfico, que ocupa toda la altura, sin ninguna mención respiratoria.

La preferencia es global y persistente. Solo controla la visualización: la coherencia se calcula y se guarda en la cabecera `# Respiration*` en cada grabación, independientemente de la casilla. Si la marcas más tarde, se muestran valores ya calculados.

## Tarjeta de síntesis

| Veredicto | Condición |
| --- | --- |
| Ninguna influencia respiratoria detectable en la banda LF | Energía respiratoria en LF < 10 % |
| Influencia respiratoria detectada en la banda LF | Energía presente y vínculo > umbral 95 % |
| Energía respiratoria presente en LF, sin vínculo lineal detectable | Energía presente y vínculo ≤ umbral 95 % |
| Medición no concluyente | Menos de 4 segmentos, o valores de una versión anterior |

Tres cifras acompañan al veredicto: frecuencia respiratoria, energía respiratoria en LF (%) y vínculo respiración–RR en LF.

El umbral de significación no se muestra: el veredicto lo codifica. El umbral del 10 % sobre la energía es una convención de visualización, y el porcentaje exacto sigue visible.

Los títulos son **descriptivos, nunca valorativos**: la ausencia de influencia respiratoria no es ni buena ni mala, y no se utiliza ningún semáforo verde o rojo.

## Persistencia y portabilidad

Las curvas del espectro respiratorio se escriben en la cabecera del archivo R-R, además de los valores numéricos. Tras reiniciar —o en otro equipo donde solo se haya copiado el archivo `RR_*.txt`— el panel se vuelve a mostrar sin recálculo.

Un archivo sin bloque de curvas (importación o versión anterior) muestra el resumen numérico y un mensaje alternativo.

:::note
El espectro respiratorio tiene su propia segmentación (64 o 128 s), distinta de la del espectro de la VRC. Cada panel lleva su propia mención. El marcador de frecuencia del panel respiratorio procede del analizador respiratorio, la misma fuente que la tarjeta de síntesis.
:::
