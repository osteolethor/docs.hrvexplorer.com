---
title: Generar el informe
description: Componer, previsualizar y guardar el informe en PDF.
sidebar:
  order: 1
---

El informe es una única página A4, generada a partir de la sesión analizada. El botón «Exportar informe…» de la barra de herramientas —o `⇧⌘E` en macOS, `Ctrl+Mayús+E` en Windows— solo está activo cuando hay un informe disponible. En Android, el botón de la barra de herramientas sigue siendo el punto de entrada.

## Vista previa WYSIWYG

La exportación abre una hoja modal que muestra la página A4 exacta, escalada para caber en la ventana. Tres campos se modifican directamente en la vista previa:

1. **Designación** — nombre o identificador libre;
2. **Fecha de la medición** — selector de fecha;
3. **Comentario** — texto multilínea, opcional.

Cada modificación actualiza la vista previa.

## Guardar

«Guardar como PDF…» abre el diálogo de guardado del sistema. El nombre propuesto sigue el modelo:

- `Informe-VFC-{nombre}-{AAAA-MM-DD}.pdf` si se ha indicado un nombre;
- `Informe-VFC-{AAAA-MM-DD}.pdf` en caso contrario.

## Metadatos transitorios

El nombre, la fecha y el comentario **nunca se guardan de forma persistente**. Sirven para componer el documento y solo figuran en el PDF generado.

:::note
El PDF es vectorial: el texto y las curvas se mantienen nítidos al imprimir, sin pixelación.
:::
