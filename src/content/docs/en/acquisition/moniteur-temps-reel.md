---
title: Real-time monitor
description: Follow the R-R intervals and the instantaneous heart rate during acquisition.
sidebar:
  order: 4
---

The live monitor displays the R-R intervals transmitted by the chest strap over a sliding window of **45 seconds**, with the instantaneous heart rate.

## The sliding tachogram

- Each beat is a point, connected in a broken line.
- The horizontal axis displays no timestamp: the window continuously keeps the last 45 seconds.
- The vertical axis adjusts automatically to the observed values, with a 20% breathing margin (minimum 15 ms). Without data, it is set to 600–900 ms.

## The BPM badge

At the top right of the graph, the instantaneous value is computed at each beat: `60 000 / last interval`. The ECG icon pulses at the observed rate. Without a beat received, the badge displays “— bpm”.

## While waiting

As long as no interval is received, a “Waiting for data…” message is displayed in the center of the graph.

:::note
The live monitor does not compute metrics: it shows the stream. Analysis begins when a session is recorded or a file is selected — see [Live and analysis](/en/acquisition/direct-et-analyse/).
:::
