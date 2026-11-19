---
title: Signal quality
description: Spot artifacts and electrode dropouts during recording.
sidebar:
  order: 8
---

During a recording, the application evaluates the quality of the raw signal from the first beats (from 5 intervals) and reports anomalies without waiting for the end of the session.

## The alert badge

In the top filter bar:

- **No anomaly**: red dot and text “Acquisition in progress…”.
- **Anomalies detected**: triangular warning icon, orange for a moderate anomaly, red for a severe anomaly.
- **Text**: `X artifact(s) detected (Y.Y%) • Acquisition in progress…`, with a compact variant if the window is reduced.

## What to do when the alert appears

1. Check the electrode contact and the band.
2. Ask the subject to remain still and breathe normally.
3. If the alert persists, stop and restart the recording rather than correcting a durably degraded signal.

A clean signal is worth more than an aggressive correction: artifacts will be handled in any case, and documented, at the analysis stage.

:::caution
The live check concerns the raw signal. It does not prejudge the quality of the N-N series after correction: a green badge does not guarantee a usable measurement, an orange badge does not invalidate it.
:::
