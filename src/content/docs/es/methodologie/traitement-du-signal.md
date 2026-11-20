---
title: Procesamiento de la señal
description: De la serie R-R bruta a las métricas temporales y espectrales.
sidebar:
  order: 2
---

HRV Explorer no produce ninguna puntuación propietaria: cada etapa de cálculo sigue un método publicado.

## Cadena de procesamiento

1. Adquisición o importación de los intervalos R-R.
2. Detección y corrección de artefactos con umbrales adaptativos, en cinco intensidades, para obtener la serie N-N.
3. Cálculo de las métricas temporales sobre la ventana seleccionada.
4. Estimación espectral mediante el método de Welch.
5. Comparación con las normas demográficas procedentes de una tabla consolidada.

## Corrección de artefactos

Se proponen cinco intensidades manuales: Ninguno, Bajo, Medio, Alto, Muy alto. El nivel elige el umbral de corrección aplicado a los latidos aberrantes; no modifica la tendencia fisiológica.

El nivel «automático», inspirado en Lipponen & Tarvainen (2019), **no se expone**: solo se proponen las intensidades manuales, para no presentar como conforme un algoritmo que no lo es.

## Análisis espectral

- Método de Welch, ventana de Hamming.
- Remuestreo cúbico a 4 Hz.
- Espectro representado de 0 a 0,50 Hz.
- Picos LF y HF marcados automáticamente.
- Bandas por defecto: VLF 0,00–0,04, LF 0,04–0,15, HF 0,15–0,40, VHF 0,40–0,50 Hz.

Los cortes de banda son ajustables y se ofrecen preajustes estandarizados. La potencia integrada de un rango libre utiliza la misma rejilla espectral que las potencias de banda, con interpolación en los extremos.

## Respiración

Cuando una Polar H10 proporciona los datos brutos, la respiración se estima mediante el acelerómetro, con repliegue sobre la modulación de amplitud de la onda R. Después, el espectro respiratorio se contrasta con la banda LF.

:::note
Una grabación de menos de cuatro minutos da una resolución espectral reducida: la interfaz lo indica y la distinción LF/VLF resulta menos fiable.
:::
