---
title: Removing a reference
description: Remove a document from the list or move its file to the trash.
sidebar:
  order: 4
---

Two distinct actions, each preceded by a warning. They apply to the entire current selection.

## `⌫` — remove from the list

The reference or references disappear from the sidebar. **The file remains intact on disk** and can be imported again later.

The warning message names the file for a single selection and only indicates the count beyond that.

## `⌥⌫` — move to the trash

The file or files are moved to the system trash, then their references are removed. The operation is reversible from Finder (macOS) or the Recycle Bin (Windows, `Shift+Delete`).

## Special cases

- **Demonstrations**: `⌫` removes them from the list; `⌥⌫` only removes the reference, since the file supplied with the application is never moved. The alert states this.
- **File already missing or with no copy on disk**: the reference is removed, and the alert reports it.
- **Move to the trash fails**: the row stays in the list, the other files in the selection are processed, and an alert lists the failures.
- **Removed demonstrations**: they do not reappear on the next launch. A transition from full license to free mode reinserts them.

## Other entry points

The cross on hover and the context menu (“Remove from list…”, “Move to trash…”) go through the same warning.

:::caution
Deletion from the keyboard is only active when the list has focus. A `⌫` in a text field deletes text, without touching the documents.
:::
