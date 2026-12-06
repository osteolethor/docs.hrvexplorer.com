---
title: Sending by email
description: Attach the report to a pre-filled message from the application.
sidebar:
  order: 3
---

From the export sheet, “Send by email” composes the PDF and then opens the default mail client with the document attached.

On Android, this action goes through the system share sheet: choose the mail application to use.

## Pre-filled message

With a name entered:

- **Subject**: `HRV Report — {name} — {date}`;
- **Body**: greeting, mention of the HRV report and of the measurement date.

Without a name:

- **Subject**: `HRV Report — {date}`;
- **Body**: same structure, without the name.

The attachment is named `HRV-Report-{name}-{date}.pdf`.

## If no mail client is configured

An alert explains that no client is available and offers to save the PDF instead. On closing, the application automatically switches to the save dialog, with the document already composed: the work is never lost.

:::tip
Sending opens your usual mail software: the message remains a draft, under your control, until it is actually sent.
:::
