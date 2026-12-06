---
title: Generating the report
description: Compose, preview and save the report as PDF.
sidebar:
  order: 1
---

The report is a single A4 page, generated from the analyzed session. The “Export report…” button in the toolbar — or `⇧⌘E` on macOS, `Ctrl+Shift+E` on Windows — is only active when a report is available. On Android, the toolbar button remains the entry point.

## WYSIWYG preview

The export opens a modal sheet that shows the exact A4 page, scaled to fit in the window. Three fields are edited directly in the preview:

1. **Designation** — free-text name or identifier;
2. **Measurement date** — date picker;
3. **Comment** — multiline text, optional.

Each change updates the preview.

## Saving

“Save as PDF…” opens the system save dialog. The proposed name follows the pattern:

- `HRV-Report-{name}-{YYYY-MM-DD}.pdf` if a name is entered;
- `HRV-Report-{YYYY-MM-DD}.pdf` otherwise.

## Transient metadata

The name, the date and the comment are **never persisted**. They are used to compose the document and appear only in the produced PDF.

:::note
The PDF is vector-based: text and curves remain sharp when printed, without pixelation.
:::
