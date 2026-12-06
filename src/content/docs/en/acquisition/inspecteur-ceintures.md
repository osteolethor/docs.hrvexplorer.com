---
title: Chest strap inspector
description: Open the discovery pane, restart a scan and read the signal.
sidebar:
  order: 2
---

The inspector is a side pane dedicated to discovering nearby chest straps. It displays the signal and the battery of each detected device.

## Opening and closing the pane

- Dedicated button in the toolbar.
- Keyboard shortcut: `⌥⌘I` on macOS (Windows equivalent according to the menu).
- On Android, the dedicated toolbar button opens the inspector.
- Clicking the connection status also opens the inspector when no chest strap is connected.

## Automatic opening

If an unknown chest strap is detected and no favorite chest strap is in range, the inspector opens by itself — only once per search session — to signal its presence.

## List content

For each detected chest strap:

- the favorite chest strap star;
- the broadcast name;
- the signal strength in dBm;
- the battery level when available;
- the “Connect” button or the disconnect dot.

The refresh button restarts a scan; it is disabled during an ongoing search or if Bluetooth is turned off.

## Empty states

| Situation | Message |
| --- | --- |
| Bluetooth off | Invitation to enable it |
| Search in progress | “Searching for chest straps…” with advice to moisten the electrodes |
| Search completed without device | Crossed-out heart icon and “Try again” button |

:::note
The signal displayed is the RSSI, a radio power measurement. It varies with distance and environment, not with the physiological quality of the heart signal. For the latter, see [signal quality](/en/acquisition/qualite-du-signal/).
:::
