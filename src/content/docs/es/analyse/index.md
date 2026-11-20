---
title: Análisis
description: Seleccionar una ventana, filtrar los artefactos y calcular las métricas VFC.
sidebar:
  label: Vista general
  order: 0
---

El análisis transforma una serie de intervalos R-R brutos en una serie **N-N** utilizable y, a continuación, calcula las métricas temporales y frecuenciales. Todo se recalcula con cada cambio de ventana, de filtro o de documento.

## Recorrido de análisis

1. [Organización del espacio](/es/analyse/espace-de-travail/) — tacograma, métricas y dos dominios.
2. [Tacograma R-R](/es/analyse/chronogramme/) — serie completa, artefactos, inspección.
3. [Marcadores](/es/analyse/marqueurs/) — anotar un instante y exportarlo.
4. [Ventana de análisis](/es/analyse/fenetre-analyse/) — restringir los cálculos a una porción estable.
5. [Corrección de los artefactos](/es/analyse/filtrage-artefacts/) — cinco intensidades de filtrado.
6. [Métricas temporales](/es/analyse/metriques-temporelles/) — Mean RR, Mean HR, SDNN, RMSSD, pNN50.

## Dominio frecuencial

- [Espectro de Welch](/es/analyse/spectre-welch/) — densidad espectral y picos LF/HF.
- [Cortes espectrales](/es/analyse/coupures-spectrales/) — límites de las bandas y ajustes predefinidos.
- [Intervalo espectral](/es/analyse/plage-spectrale/) — potencia integrada de una banda libre.
- [Espectro respiratorio](/es/analyse/respiration-spectre/) — análisis respiratorio opcional.

## Distinguir R-R y N-N

Un intervalo **R-R** es una medida bruta, tal como se registró. Un intervalo **N-N** es un intervalo normal, conservado tras eliminar los latidos ectópicos y los artefactos. Todas las métricas publicadas deben calcularse sobre la serie N-N: es lo que hace HRV Explorer, y por eso siempre se muestra el número de latidos corregidos.

:::caution
Una corrección demasiado agresiva fabrica una señal artificialmente regular y sobrestima la variabilidad vagal. Compara varias intensidades antes de fijar un ajuste.
:::

:::note
Con un ajuste predefinido de bandas no estándar (respiración resonante, por ejemplo), la potencia HF queda fuera de los límites Task Force 0,15–0,40 Hz: el indicador correspondiente muestra «No calibrado».
:::
