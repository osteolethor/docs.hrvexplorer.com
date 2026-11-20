---
title: Monitor en tiempo real
description: Seguir los intervalos R-R y el ritmo cardíaco instantáneo durante la adquisición.
sidebar:
  order: 4
---

El monitor directo muestra los intervalos R-R transmitidos por la banda en una ventana deslizante de **45 segundos**, junto con el ritmo cardíaco instantáneo.

## El tacograma deslizante

- Cada latido es un punto, unido en línea quebrada.
- El eje horizontal no muestra ninguna marca temporal: la ventana conserva de forma continua los últimos 45 segundos.
- El eje vertical se ajusta automáticamente a los valores observados, con un margen de respiración del 20 % (mínimo 15 ms). Sin datos, se fija en 600–900 ms.

## La insignia BPM

En la parte superior derecha del gráfico, el valor instantáneo se calcula en cada latido: `60 000 / último intervalo`. El icono de ECG late al ritmo observado. Si no se recibe ningún latido, la insignia muestra «— bpm».

## Durante la espera

Mientras no se recibe ningún intervalo, aparece un mensaje «Esperando datos…» en el centro del gráfico.

:::note
El monitor directo no calcula métricas: muestra el flujo. El análisis empieza cuando se graba una sesión o se selecciona un archivo — consulta [Directo y análisis](/es/acquisition/direct-et-analyse/).
:::
