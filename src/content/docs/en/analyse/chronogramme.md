---
title: R-R tachogram
description: Read the full series, spot artifacts and inspect a beat.
sidebar:
  order: 2
---

The tachogram displays the full series of the recording or of the imported file.

## Reading the chart

- **Horizontal axis**: cumulative session time, in seconds or in `MM:SS` format depending on the scale.
- **Vertical axis**: R-R interval duration in milliseconds.
- Successive beats are connected by a continuous line.

## Abnormal beats

Beats identified as artifacts or corrected by the filter are shown in a distinct color. They remain visible: the correction does not hide where the signal dropped out.

## Hover inspection

Hover over the trace to read the precise coordinates of a beat: cumulative time and interval in milliseconds.

## Analysis window

When an [analysis window](/en/analyse/fenetre-analyse/) is active, beats outside the window turn muted gray; the selected area keeps its colors. The context remains readable without competing with the analyzed area.

:::note
The tachogram in live mode is different: it is a 45-second sliding window, described in [Real-time monitor](/en/acquisition/moniteur-temps-reel/).
:::
