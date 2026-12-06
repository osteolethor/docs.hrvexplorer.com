---
title: End notifications
description: Be notified when a recording is saved and open the resulting folder.
sidebar:
  order: 7
---

A system notification confirms the end of a recording, even when the application is in the foreground.

## Success notification

- Title: “R-R recording saved”.
- Body: the name of the generated file, for example `RR_2026-10-10_15-30-00.txt`.
- Sound: the default system sound.
- Display: immediate banner.

## Action on click

Clicking the notification opens the **destination folder** in the Finder (macOS), File Explorer (Windows) or the file manager (Android). The text file itself is not opened: it is the folder that is revealed.

## Failure notifications

Two cases trigger an alert:

- “Recording failed”;
- “Recording folder inaccessible”, with mention of the fallback to “Downloads”.

If system notifications cannot be registered by the operating system, the application alerts take over.

:::note
If system notifications are disabled for the application in the device settings, banners do not appear. The application's internal alerts remain visible.
:::
