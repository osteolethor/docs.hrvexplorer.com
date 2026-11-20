---
title: Corrección de los artefactos
description: Elegir la intensidad del filtro aplicado a los latidos aberrantes.
sidebar:
  order: 5
---

El selector de la barra superior ajusta la intensidad de corrección de los latidos anómalos. Se ofrecen cinco niveles, con umbrales tanto más estrictos cuanto mayor es la corrección.

| Nivel | Umbral de corrección |
| --- | --- |
| Ninguno | Ningún latido interpolado, señal bruta conservada |
| Bajo | 0,35 s |
| Medio | 0,25 s |
| Alto | 0,15 s |
| Muy alto | 0,05 s |

El recálculo es inmediato: el tacograma, las métricas temporales, el espectro y los indicadores se actualizan en cuanto cambia el nivel.

## Insignia de estado

- **Filtro «Ninguno»**: insignia verde si la señal está limpia, naranja o roja en presencia de anomalías, con el número de artefactos y su porcentaje.
- **Filtro activo**: insignia verde con una marca de verificación, que indica el número de artefactos corregidos y su porcentaje.

## Memorización

El nivel elegido se memoriza por documento. No figura en la cabecera del archivo R-R: se conserva al [volver a abrir el archivo de origen](/es/import/relecture-fichier-source/).

## Durante la adquisición

El selector aparece atenuado en modo directo y durante una grabación: la corrección se ajusta a posteriori, sobre la sesión analizada.

:::caution
Una corrección demasiado agresiva regulariza artificialmente la señal y puede sobrestimar la variabilidad vagal. Compara varias intensidades antes de fijar un ajuste.
:::

:::note
Existe un sexto nivel, «Automático», en el motor, pero no está expuesto: su comportamiento no se considera suficientemente fiel a la publicación de referencia. Todo documento heredado de ese nivel vuelve a «Ninguno».
:::
