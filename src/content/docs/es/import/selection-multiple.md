---
title: Selección múltiple
description: Selecciona varios documentos en la barra lateral y elige cuál permanece visible.
sidebar:
  order: 3
---

La barra lateral se comporta como una lista de archivos: se pueden seleccionar varios documentos a la vez.

## Gestos de selección

| Acción | Efecto |
| --- | --- |
| Clic simple | Selecciona una sola línea y la muestra |
| `⇧`-clic | Selecciona el rango entre el ancla y la línea pulsada |
| `⌘`-clic | Añade la línea, o la quita si ya estaba seleccionada |
| `⌘A` | Selecciona todas las líneas mostradas |

En Windows, los equivalentes son `Mayús`-clic, `Ctrl`-clic y `Ctrl+A`.

El **ancla** es la última línea pulsada sin `⇧`. Se memoriza por documento: cambiar el criterio de ordenación no la pierde.

## Qué documento se muestra

Cuando hay varias líneas seleccionadas, la vista principal muestra el **último archivo pulsado con el ratón** — ni el primero de la selección ni el último en el orden de clasificación. Ese documento activo es el que se restaura en el siguiente inicio.

## Deseleccionar

Un `⌘`-clic sobre la única línea seleccionada vacía la selección y devuelve la aplicación al modo directo, igual que un clic sobre una zona vacía.

## Menú contextual

Un clic derecho sobre una línea **fuera de la selección** actúa solo sobre esa línea. Sobre una línea **ya seleccionada**, actúa sobre toda la selección.

:::note
La selección múltiple no se conserva: solo persiste el documento activo. Al reiniciar, queda seleccionada una sola línea.
:::
