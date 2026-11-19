---
title: Artifact correction
description: Choose the intensity of the filter applied to aberrant beats.
sidebar:
  order: 5
---

The selector in the top bar sets the correction intensity for abnormal beats. Five levels are offered, with thresholds that get stricter as the correction increases.

| Level | Correction threshold |
| --- | --- |
| None | No interpolated beat, raw signal preserved |
| Low | 0.35 s |
| Medium | 0.25 s |
| High | 0.15 s |
| Very high | 0.05 s |

Recalculation is immediate: tachogram, time-domain metrics, spectrum and gauges update as soon as the level changes.

## Status badge

- **“None” filter**: green badge if the signal is clean, orange or red when anomalies are present, with the number of artifacts and their percentage.
- **Active filter**: green badge with a check mark, showing the number of corrected artifacts and their percentage.

## Persistence

The chosen level is stored per document. It does not appear in the R-R file header: it is preserved when the [source file is reopened](/en/import/relecture-fichier-source/).

## During acquisition

The selector is grayed out in live mode and during a recording: the correction is adjusted afterwards, on the analyzed session.

:::caution
An overly aggressive correction artificially regularizes the signal and may overestimate vagal variability. Compare several intensities before settling on a setting.
:::

:::note
A sixth level, “Automatic”, exists in the engine but is not exposed: its behavior is not considered faithful enough to the reference publication. Any document inherited from this level falls back to “None”.
:::
