---
title: Eliminar una referencia
description: Quita un documento de la lista o mueve su archivo a la papelera.
sidebar:
  order: 4
---

Dos acciones distintas, cada una precedida de un aviso. Afectan a toda la selección actual.

## `⌫` — quitar de la lista

La referencia o las referencias desaparecen de la barra lateral. **El archivo permanece intacto en el disco** y puede volver a importarse más tarde.

El mensaje de aviso nombra el archivo cuando la selección es única e indica solo el número cuando hay más.

## `⌥⌫` — mover a la papelera

El archivo o los archivos se mueven a la papelera del sistema y después se retiran sus referencias. La operación es reversible desde el Finder (macOS) o la Papelera (Windows, `Mayús+Supr`).

## Casos particulares

- **Demostraciones**: `⌫` las quita de la lista; `⌥⌫` solo retira la referencia, ya que el archivo incluido con la aplicación nunca se mueve. La alerta lo precisa.
- **Archivo ya ausente o sin copia en el disco**: la referencia se retira, y la alerta lo señala.
- **Fallo al mover a la papelera**: la línea permanece en la lista, se procesan los demás archivos de la selección y una alerta enumera los fallos.
- **Demostraciones retiradas**: no vuelven a aparecer en el siguiente inicio. Una transición de licencia completa → modo gratuito las reinserta.

## Otros puntos de entrada

La cruz al pasar el cursor y el menú contextual («Quitar de la lista…», «Mover a la papelera…») pasan por el mismo aviso.

:::caution
La eliminación con el teclado solo está activa cuando la lista tiene el foco. Un `⌫` en un campo de texto borra texto, sin afectar a los documentos.
:::
