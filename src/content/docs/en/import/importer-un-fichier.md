---
title: Importing an R-R file
description: Load an existing R-R interval series through the picker, drag and drop or the system.
sidebar:
  order: 1
---

Three paths lead to the same result: an external R-R file becomes an analyzable document, added to the sidebar.

## Through the file picker

- “Import an R-R file…” button in the toolbar or in the sidebar;
- **File › Open…** menu (`⌘O` on macOS, `Ctrl+O` on Windows).

On Android, importing goes through the system file picker.

The picker is filtered to text files (`.txt`).

## By drag and drop

Drag one or more files onto any area of the window. A blue border confirms the drop zone; on release, all valid files are imported and **the last one** is selected.

## From the system

A `.txt` file associated with the application can be opened by double-clicking, via “Open with”, or by dropping it onto the application icon. The file opens in the existing window, without launching a second instance.

## Content validation

Lines are read as numbers. The following are ignored:

- non-numeric lines (comments, headers starting with `#`);
- values less than or equal to zero.

If no valid interval is found, an alert says so and nothing is added to the list.

## Metadata

The file's creation date on disk is kept: it feeds the row tooltip and sorting by creation date. The document also joins the system recent documents menu.

:::note
The demographic profile and confounding factors stored in the file header are re-read on import. The format is described in [R-R file format](/en/import/format-rr/).
:::
