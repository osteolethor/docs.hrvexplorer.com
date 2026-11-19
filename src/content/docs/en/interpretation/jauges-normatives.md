---
title: Normative gauges
description: Reading a metric's position relative to its reference cohort.
sidebar:
  order: 1
---

The assessment compares four metrics against reference intervals drawn from a consolidated multi-source table:

- **RMSSD** (ms);
- **SDNN** (ms);
- **mean heart rate** (bpm);
- **HF power** (ms²).

## Structure of a gauge

Each gauge presents a horizontal bar in three zones:

| Zone | Color | Meaning |
| --- | --- | --- |
| Lower | Red/orange | Below the reference cohort |
| Normal | Green | P25–P75 interquartile interval |
| Upper | Tinted | Above the cohort |

The normal zone covers **exactly** the interquartile interval of the cohort: the central 50% of the reference population of the same age and sex.

The cursor is a dot positioned proportionally to the measured value. Its color follows the status: green within the norm, red or orange outside the norm.

## Gauge footer

Beneath the bar are the expected lower bound (`< X.X`), the normal interval (`Expected norm: [A.A – B.B]`) and the upper bound (`> Y.Y`).

## What the gauge does not display

No individual percentile, no z-score, no distribution curve. The status is carried by the color of the bar and of the cursor, not by a rank figure.

## Recalculation

The bounds depend on the [demographic profile](/en/interpretation/profil-demographique/): any change to age or sex immediately refreshes the four gauges.

:::note
The norms describe populations in good condition in a **supine position**, over five minutes. They are not alert thresholds: a value outside the normal zone is not an automatic conclusion.
:::
