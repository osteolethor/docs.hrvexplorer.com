---
title: Inspector de bandas
description: Abrir el panel de descubrimiento, relanzar un escaneo y leer la señal.
sidebar:
  order: 2
---

El inspector es un panel lateral dedicado al descubrimiento de las bandas cercanas. Muestra la señal y la batería de cada dispositivo detectado.

## Abrir y cerrar el panel

- Botón específico en la barra de herramientas.
- Atajo de teclado: `⌥⌘I` en macOS (equivalente en Windows según el menú).
- En Android, el botón específico de la barra de herramientas abre el inspector.
- Hacer clic en el estado de conexión también abre el inspector cuando no hay ninguna banda conectada.

## Apertura automática

Si se detecta una banda desconocida y no hay ninguna banda favorita al alcance, el inspector se abre solo —una sola vez por sesión de búsqueda— para señalar su presencia.

## Contenido de la lista

Para cada banda detectada:

- la estrella de banda favorita;
- el nombre emitido;
- la potencia de la señal en dBm;
- el nivel de batería cuando está disponible;
- el botón «Conectar» o el indicador de desconexión.

El botón de actualización relanza un escaneo; está desactivado durante una búsqueda en curso o si el Bluetooth está desactivado.

## Estados vacíos

| Situación | Mensaje |
| --- | --- |
| Bluetooth desactivado | Invitación a activarlo |
| Búsqueda en curso | «Buscando bandas…» con el consejo de humedecer los electrodos |
| Búsqueda terminada sin dispositivo | Icono de corazón tachado y botón «Reintentar» |

:::note
La señal mostrada es el RSSI, una medida de potencia de radio. Varía con la distancia y el entorno, no con la calidad fisiológica de la señal cardíaca. Para esta última, consulta la [calidad de la señal](/es/acquisition/qualite-du-signal/).
:::
