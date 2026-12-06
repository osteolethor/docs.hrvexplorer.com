---
title: Connect a chest strap
description: Pair a Bluetooth LE chest strap and track its connection status.
sidebar:
  order: 1
---

HRV Explorer uses the standard Bluetooth heart rate profile (GATT `0x180D`): any chest strap that exposes it can be used. The Polar H10 is the reference, particularly for respiration extraction.

## What happens at launch

If your device's Bluetooth is enabled, the search starts automatically. The toolbar shows the status continuously:

- **Green dot**: a chest strap is connected.
- **Gray dot**: no chest strap connected.
- **Label**: “Searching for chest straps…”, “Connected to Polar H10…”, “Disconnected” or “Bluetooth disabled”.
- **Battery**: the percentage is displayed as soon as the chest strap transmits it; the icon turns red below 20%.

## Connecting

1. Moisten the chest strap electrodes and position it correctly.
2. Wait for the chest strap to appear in the inspector, then click “Connect”.
3. Check that the dot has turned green and that the battery level is displayed.

## Disconnecting

Hover over the connection dot: it turns into a cross. One click disconnects the chest strap. On Android, tap the dot for the same effect. If no chest strap is connected, the same click opens the inspector.

## If the link is interrupted

An unintentional disconnection triggers an automatic reconnection attempt to the last known chest strap. If your device's Bluetooth is turned off, the application displays a dedicated screen and resumes scanning as soon as it is re-enabled, without a restart.

:::tip
A chest strap that does not appear is almost always a dry chest strap. Moisten the electrodes before starting a new scan.
:::
