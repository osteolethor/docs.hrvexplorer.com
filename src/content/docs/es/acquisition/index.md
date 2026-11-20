---
title: Adquisición
description: Conectar una banda pectoral Bluetooth LE, grabar los intervalos R-R y supervisar la calidad de la señal.
sidebar:
  label: Vista general
  order: 0
---

La adquisición directa conecta HRV Explorer con una banda pectoral Bluetooth LE y graba los intervalos R-R en tiempo real, con guardado automático de la sesión.

## Recorrido de adquisición

1. [Conectar una banda pectoral](/es/acquisition/ceinture-ble/) — emparejamiento, estado de conexión, batería.
2. [Recorrer el inspector](/es/acquisition/inspecteur-ceintures/) — descubrimiento, señal, escaneo manual.
3. [Designar una banda favorita](/es/acquisition/ceinture-favorite/) — conexión automática al iniciar.
4. [Leer el monitor en tiempo real](/es/acquisition/moniteur-temps-reel/) — ventana deslizante de 45 segundos y BPM instantáneo.
5. [Grabar una sesión](/es/acquisition/enregistrement/) — cuenta atrás, guardado, repliegue de carpeta.
6. [Elegir una duración o grabar sin fin](/es/acquisition/duree-et-mode-continu/).

## Control de calidad

- [Calidad de la señal](/es/acquisition/qualite-du-signal/) — detección de artefactos y desconexiones en directo.
- [Notificaciones de fin](/es/acquisition/notifications/) — confirmación del guardado y apertura de la carpeta.

## Respiración

Con una Polar H10, la banda también proporciona el acelerómetro y el ECG en bruto necesarios para estimar la [frecuencia respiratoria](/es/acquisition/respiration/).

## Buenas prácticas

Una señal limpia vale más que un filtrado agresivo. Antes de grabar, comprueba que la banda está correctamente humedecida, que la correa está ajustada sin dificultar la respiración y que la persona permanece inmóvil durante toda la ventana de medición.

Si aun así aparecen artefactos, se tratarán en la fase de análisis —nunca antes—, para conservar el rastro de la señal en bruto.

:::note
El modo directo y el modo análisis no deben confundirse: consulta [Directo y análisis](/es/acquisition/direct-et-analyse/) para entender cuándo se calculan las métricas.
:::
