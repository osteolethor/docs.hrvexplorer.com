---
title: Acquisition
description: Connect a Bluetooth LE chest strap, record R-R intervals and track signal quality.
sidebar:
  label: Overview
  order: 0
---

Direct acquisition connects HRV Explorer to a Bluetooth LE chest strap and records R-R intervals in real time, with automatic saving of the session.

## Acquisition path

1. [Connecting a chest strap](/en/acquisition/ceinture-ble/) — pairing, connection status, battery.
2. [Browsing the inspector](/en/acquisition/inspecteur-ceintures/) — discovery, signal, manual scan.
3. [Designating a favorite chest strap](/en/acquisition/ceinture-favorite/) — automatic connection at launch.
4. [Reading the real-time monitor](/en/acquisition/moniteur-temps-reel/) — 45-second sliding window and instant BPM.
5. [Recording a session](/en/acquisition/enregistrement/) — countdown, saving, folder fallback.
6. [Choosing a duration or recording endlessly](/en/acquisition/duree-et-mode-continu/).

## Quality control

- [Signal quality](/en/acquisition/qualite-du-signal/) — detection of artifacts and dropouts live.
- [End notifications](/en/acquisition/notifications/) — saving confirmation and opening the folder.

## Respiration

With a Polar H10, the chest strap also provides the accelerometer and raw ECG needed to estimate the [respiratory rate](/en/acquisition/respiration/).

## Best practices

A clean signal is worth more than aggressive filtering. Before recording, check that the chest strap is properly moistened, that the band is tight without hindering breathing, and that the subject remains still throughout the measurement window.

If artifacts appear anyway, they will be handled at the analysis stage — never upstream, so as to keep the trace of the raw signal.

:::note
Live mode and analysis mode should not be confused: see [Live and analysis](/en/acquisition/direct-et-analyse/) to understand when metrics are computed.
:::
