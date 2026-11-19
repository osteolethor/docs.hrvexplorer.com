---
title: Spectral range
description: Measure the integrated power of an arbitrary frequency band.
sidebar:
  order: 9
---

In addition to the four standard bands, the spectrum lets you select a **free frequency range** and read its integrated power.

## Drawing a range

1. Drag the cursor over the spectrum, away from the band breakpoints.
2. During the gesture, a capsule shows the range and the power computed live, for example `0.08 – 0.14 Hz • 412 ms²`.
3. On release, the range is applied: tinted band and two vertical edges.

A range narrower than 0.005 Hz is ignored; it does not destroy an existing selection.

## Adjusting or clearing

- Move near an edge: the cursor becomes a resize cursor, the opposite edge stays fixed.
- Double-click in the chart, or the **Reset** button: the selection disappears.

## Status line

When a range is active, it replaces the panel title and displays:

- the range in hertz (`0.08 – 0.14 Hz`);
- the integrated power in `ms²`;
- the percentage of total power.

The percentage is relative to the power of the 0.00–0.40 Hz band. A selection that extends into VHF can therefore exceed 100%: the value remains the direct reading, with no silent clamping.

## Persistence

The range is preserved across a change of filter, time window, profile or breakpoints; the displayed power is recalculated on the new spectrum.

:::tip
To check the consistency of the tool, select exactly one standard band: the integrated power must equal the band power displayed next to it.
:::
