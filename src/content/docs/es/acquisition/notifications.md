---
title: Notificaciones de fin
description: Recibir un aviso del guardado de una grabación y abrir la carpeta generada.
sidebar:
  order: 7
---

Una notificación del sistema confirma el final de una grabación, incluso cuando la aplicación está en primer plano.

## Notificación de éxito

- Título: «Grabación R-R guardada».
- Cuerpo: el nombre del archivo generado, por ejemplo `RR_2026-10-10_15-30-00.txt`.
- Sonido: el sonido predeterminado del sistema.
- Visualización: banner inmediato.

## Acción al hacer clic

Hacer clic en la notificación abre la **carpeta de destino** en el Finder (macOS), el Explorador de archivos (Windows) o el gestor de archivos (Android). El archivo de texto en sí no se abre: lo que se muestra es la carpeta.

## Notificaciones de fallo

Dos casos activan una alerta:

- «Fallo de la grabación»;
- «Carpeta de grabación inaccesible», con mención del repliegue a «Descargas».

Si el sistema operativo no puede registrar las notificaciones del sistema, las alertas de la aplicación toman el relevo.

:::note
Si las notificaciones del sistema están desactivadas para la aplicación en los ajustes del dispositivo, los banners no aparecen. Las alertas internas de la aplicación siguen visibles.
:::
