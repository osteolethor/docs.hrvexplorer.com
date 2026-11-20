---
title: Directo y análisis
description: Entender el paso del flujo en tiempo real al espacio de análisis.
sidebar:
  order: 10
---

La aplicación funciona según dos modos, y el paso de uno a otro es automático.

## Modo directo

Activo mientras no haya ninguna sesión seleccionada.

- Se muestran el monitor deslizante de 45 segundos y la insignia de BPM instantáneo.
- Las pestañas de análisis invitan a iniciar una grabación.
- El selector de filtro de artefactos está atenuado.
- Las tarjetas de métricas muestran guiones de espera.

## Modo análisis

Activo en cuanto se selecciona un documento en la barra lateral o termina una grabación.

- El tacograma muestra la serie completa, con su marca temporal real.
- Las cinco tarjetas de métricas muestran los valores calculados.
- Las pestañas de análisis se vuelven interactivas: espectro, indicadores normativos, informe.
- El selector de filtro de artefactos se activa y recalcula el análisis en cada cambio.

## Volver al directo

En modo análisis, el botón de grabación deja paso a «Nueva adquisición». Un clic deselecciona el documento y restablece el espacio al monitor directo, sin desconectar la banda.

:::tip
La grabación de una sesión importa y analiza automáticamente el archivo generado: no tienes que seleccionarlo manualmente.
:::
