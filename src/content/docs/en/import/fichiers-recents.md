---
title: Recent files
description: Find, sort and reopen recordings and imports in the sidebar.
sidebar:
  order: 2
---

The sidebar lists the history of recordings and imported files. It collapses and expands with the dedicated toolbar button or with a keyboard shortcut (`⌃⌘S` on macOS, equivalent shown in the Windows menu).

## Reading a row

- **Red dot**: recording made in the application.
- **Document icon**: imported file.
- The name is truncated if it exceeds the width of the pane.

On hover, a tooltip shows the full name, the **date added** to the application and the **creation date** of the file on disk.

## Sorting the list

The sort button offers three criteria, each in both directions:

- **Name** (A to Z, Z to A);
- **Date added** (most recent or oldest first);
- **File creation date** (most recent or oldest first).

The active criterion is checked in the menu and kept on restart.

## Closing a reference

The cross on hover, the context menu or the `⌫` key remove the document from the list. The file remains on disk: see [Removing a reference](/en/import/supprimer-reference/).

If the closed document was displayed, the selection switches to another document; if the list becomes empty, the application returns to live mode.

## Persistence

On restart, the application restores the document list, the artifact filter applied to each one, the sort criterion and direction, as well as the active document. Multiple selection, however, is not kept.

On the first opening of a document after a relaunch, its source file is re-read — see [Reloading the source file](/en/import/relecture-fichier-source/).

## Empty list

The pane shows “No file open” as long as no document has been imported or recorded.

:::tip
Demonstration files appear in the list in discovery mode. They can be removed like any other; they reappear if a full license falls back to free mode.
:::
