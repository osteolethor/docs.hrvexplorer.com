---
title: Analysis window
description: Restrict the calculations to a stable portion of the tachogram.
sidebar:
  order: 4
---

By default, analysis covers the full series. Dragging on the tachogram draws a **time window**: all calculations — time domain, spectral, normative, quality control — are then recomputed on the covered sub-series.

## Drawing a window

1. Click in the plot area and drag horizontally.
2. During the gesture, a centered badge shows the selected **duration**, the `mm:ss – mm:ss` bounds and the number of beats.
3. On release, the window is applied: full-height tint and two vertical edges.

A selection covering fewer than two beats is ignored: it does not destroy an existing window.

## Adjusting the edges

Move the cursor near an edge (less than 10 px): it becomes a resize cursor. Dragging moves that edge, the other stays fixed.

## Returning to the full series

- Double-click on the tachogram;
- **Reset** button in the status line above the chart.

The status line shows the range, the number of beats and the duration of the active window.

## What is recalculated

The five time-domain cards, the spectrum, the normative gauges and the quality control follow the window. The tachogram itself keeps the full series in muted context.

:::tip
For an assessment comparable with the norms, aim for a **five-minute** window in a stable portion, without major artifacts or postural transition.
:::
