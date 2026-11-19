---
title: Analysis workspace
description: Understand the layout of the tachogram, the metrics and the two analysis domains.
sidebar:
  order: 1
---

The analysis workspace is organized in two tiers.

## Upper tier

The **R-R tachogram** spans the full width. Just below, the row of **five time-domain metrics** appears as soon as a session is loaded.

## Lower tier

A column of vertical tabs on the left separates two domains:

| Tab | Content |
| --- | --- |
| **Time domain** | Normative assessment: three-zone gauges and demographic profile |
| **Frequency domain** | Welch spectrum, band breakpoints, power cards |

The active tab is highlighted; the time domain is selected by default.

## Idle states

- **No session**: the area shows an invitation to start an acquisition.
- **Recording in progress**: a message states that acquisition is in progress and that the assessment will be computed at the end of the session.

## Visual cues

- Chart title: “Tachogram of R-R Intervals”.
- Horizontal axis: cumulative time; vertical axis: R-R interval in milliseconds.
- Legend: “Normal / corrected rhythm” and “Filtered points & trace (muted)”.
- Spectrum: `ms²/Hz` unit, “PEAK” markers on the LF and HF peaks, band descriptions.

:::note
Without a loaded session, the tabs are disabled: no metric is computed from the real-time stream alone.
:::
