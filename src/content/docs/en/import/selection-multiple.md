---
title: Multiple selection
description: Select several documents in the sidebar and choose which one stays displayed.
sidebar:
  order: 3
---

The sidebar behaves like a file list: several documents can be selected at the same time.

## Selection gestures

| Action | Effect |
| --- | --- |
| Single click | Selects a single row and displays it |
| `⇧`-click | Selects the range between the anchor and the clicked row |
| `⌘`-click | Adds the row, or removes it if it was already selected |
| `⌘A` | Selects all displayed rows |

On Windows, the equivalents are `Shift`-click, `Ctrl`-click and `Ctrl+A`.

The **anchor** is the last row clicked without `⇧`. It is remembered per document: changing the sort criterion does not lose it.

## Which document is displayed

When several rows are selected, the main view shows the **last file clicked with the mouse** — neither the first in the selection nor the last in sort order. It is this active document that is restored on the next launch.

## Deselecting

A `⌘`-click on the only selected row clears the selection and returns the application to live mode, like a click on an empty area.

## Context menu

A right-click on a row **outside the selection** acts on that row alone. On a row **already selected**, it acts on the entire selection.

:::note
Multiple selection is not persisted: only the active document is. On restart, a single row is selected.
:::
