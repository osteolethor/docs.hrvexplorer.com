---
title: Conectar una banda pectoral
description: Emparejar una banda pectoral Bluetooth LE y seguir su estado de conexión.
sidebar:
  order: 1
---

HRV Explorer utiliza el perfil Bluetooth estándar de frecuencia cardíaca (GATT `0x180D`): puede usarse cualquier banda que lo exponga. La Polar H10 es la referencia, en particular para la extracción de la respiración.

## Qué ocurre al iniciar

Si el Bluetooth de tu dispositivo está activado, la búsqueda se inicia automáticamente. La barra de herramientas indica el estado de forma continua:

- **Indicador verde**: hay una banda conectada.
- **Indicador gris**: no hay ninguna banda conectada.
- **Etiqueta**: «Buscando bandas…», «Conectado a Polar H10…», «Desconectado» o «Bluetooth desactivado».
- **Batería**: el porcentaje se muestra en cuanto la banda lo transmite; el icono se pone en rojo por debajo del 20 %.

## Conectar

1. Humedece los electrodos de la banda y colócala correctamente.
2. Espera a que la banda aparezca en el inspector y haz clic en «Conectar».
3. Comprueba que el indicador se pone verde y que se muestra el nivel de batería.

## Desconectar

Pasa el cursor sobre el indicador de conexión: se transforma en una cruz. Un clic desconecta la banda. En Android, toca el indicador para obtener el mismo efecto. Si no hay ninguna banda conectada, ese mismo clic abre el inspector.

## Si se interrumpe la conexión

Una desconexión involuntaria activa un intento de reconexión automática con la última banda conocida. Si el Bluetooth de tu dispositivo está desactivado, la aplicación muestra una pantalla específica y reanuda el escaneo en cuanto se reactiva, sin reiniciar.

:::tip
Una banda que no aparece suele ser casi siempre una banda seca. Humedece los electrodos antes de relanzar un escaneo.
:::
