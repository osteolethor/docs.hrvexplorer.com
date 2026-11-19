---
title: Demographic norms
description: Origin of the thresholds, interpolation and conditions of validity.
sidebar:
  order: 3
---

The normative gauges do not rely on a single study. The reference table consolidates several publications.

## Sources

- **Sammito & Böckelmann (2016)** — RMSSD and SDNN reference values for ages 20–59.
- **Voss et al. (2015)** — influence of age and sex; contribution to the 60–74 age bracket.
- **Dantas et al. (2018), ELSA-Brasil cohort** — HF power and the 60–74 age bracket.
- **Nunan et al. (2010)** — systematic review of normal values; HF power for ages 20–34 and `meanRR`.

## How the thresholds are built

The published brackets do not coincide with the application's seven age brackets (`18-24` to `75+`). Percentiles are **interpolated linearly**, then **clamped** at the ends, without extrapolation.

Two conversions are required:

- HF power, published in `ln(ms²)`, is converted back by exponentiation and shared between both sexes;
- mean heart rate is derived from the published `meanRR` (`HR = 60000 / meanRR`).

The metric-by-metric detail is given in [Interpretation](/en/interpretation/#a-consolidated-table-not-a-single-source).

## Conditions of validity

- **Posture**: reference values are established in a supine position.
- **Duration**: five-minute window.
- **Population**: adults in good condition; these are not alert thresholds.
- **Bands**: HF power is calibrated only on the Task Force 0.15–0.40 Hz boundaries.

:::caution
A seated or standing measurement remains analyzable, but comparison with the gauges is fully valid only in a supine position, over a five-minute window.
:::
