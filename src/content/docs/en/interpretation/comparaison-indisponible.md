---
title: Comparison unavailable
description: Understanding a grayed-out gauge and the “Not calibrated” badge.
sidebar:
  order: 2
---

A gauge may remain displayed without claiming a reference range. This is the case when the comparison is not reliable.

## When this happens

- **HF power** is computed outside the Task Force 0.15–0.40 Hz boundaries, for example with a non-standard band preset.
- The measurement duration is too short to calibrate the metric.

## What you see

- The bar is still drawn, but **grayed out** (reduced opacity).
- The cursor takes on a **neutral** color, without status.
- A **warning badge** appears near the metric title. On hover, it displays “Not calibrated” and the full reason.
- The numeric labels — below, expected norm, above — are **hidden**: no range is claimed.

The gauge is therefore not replaced by a message: the measured value remains positioned on the bar, but without calibration.

## In the export

The PDF report prints the grayed-out bar and the “Not calibrated” badge. The reason does not appear there: the export is non-interactive and opens no tooltip.

:::tip
To restore the calibration of HF power, return to boundaries compatible with the Task Force (0.04 / 0.15 / 0.40 Hz) in the Frequency domain tab.
:::
