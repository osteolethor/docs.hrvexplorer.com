---
title: Calidad de la señal
description: Detectar los artefactos y las pérdidas de contacto de los electrodos durante la grabación.
sidebar:
  order: 8
---

Durante una grabación, la aplicación evalúa la calidad de la señal en bruto desde los primeros latidos (a partir de 5 intervalos) y señala las anomalías sin esperar al final de la sesión.

## La insignia de alerta

En la barra de filtro superior:

- **Ninguna anomalía**: indicador rojo y texto «Adquisición en curso…».
- **Anomalías detectadas**: icono triangular de advertencia, naranja para una anomalía moderada, rojo para una anomalía grave.
- **Texto**: `X artefacto(s) detectado(s) (Y,Y %) • Adquisición en curso…`, con una variante compacta si la ventana es reducida.

## Qué hacer cuando aparece la alerta

1. Comprueba el contacto de los electrodos y la correa.
2. Pide a la persona que permanezca inmóvil y respire con normalidad.
3. Si la alerta persiste, detén y reinicia la grabación en lugar de corregir una señal duraderamente degradada.

Una señal limpia vale más que una corrección agresiva: los artefactos se tratarán de todos modos, y se documentarán, en la fase de análisis.

:::caution
El control en directo se refiere a la señal en bruto. No prejuzga la calidad de la serie N-N tras la corrección: una insignia verde no garantiza una medición aprovechable, y una insignia naranja no la invalida.
:::
