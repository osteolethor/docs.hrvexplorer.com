---
title: Import & files
description: Import existing R-R intervals, organize the document list and find source files.
sidebar:
  label: Overview
  order: 0
---

Do you already have R-R series from other software, a watch or a laboratory device? HRV Explorer imports them, analyzes them and keeps them in a document list, just like its own recordings.

## Import

The input format is a text file containing **one R-R interval in milliseconds per line**; header lines starting with `#` are accepted and read back.

- [Importing a file](/en/import/importer-un-fichier/) — picker, drag and drop, opening from the system.
- [R-R file format](/en/import/format-rr/) — data and header structure.

## Organize

- [Recent files](/en/import/fichiers-recents/) — sorting, tooltips, list persistence.
- [Multiple selection](/en/import/selection-multiple/) — ranges, additive selection, active document.
- [Removing a reference](/en/import/supprimer-reference/) — removing from the list or the trash.
- [Show in Finder](/en/import/afficher-dans-le-finder/) — locate the file on disk.

## Source reliability

- [Reloading the source file](/en/import/relecture-fichier-source/) — what is re-read at launch and what is kept.

## What stays on your computer

Imported files are neither copied to a remote service nor indexed. They are read locally, and the analysis result remains attached to your machine.

:::note
An import never modifies the original file: artifact corrections, spectral boundaries and analysis settings live in the application, not in the text file.
:::
