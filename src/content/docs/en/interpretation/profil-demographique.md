---
title: Demographic profile
description: Entering age and sex to align the reference norms.
sidebar:
  order: 3
---

The Demographic profile panel, in the right-hand column of the assessment, determines the cohort to which the measurement is compared.

## Settings

- **Age**: seven brackets — `18-24`, `25-34`, `35-44`, `45-54`, `55-64`, `65-74`, `75+`.
- **Sex**: Female or Male.

Any change immediately refreshes the bounds and the statuses of the four gauges.

## Choice of cohorts

The published brackets do not coincide with those of the application: percentiles are interpolated between the source brackets, then clamped at the ends, without extrapolation. The detail of the sources is given in [Interpretation](/en/interpretation/#a-consolidated-table-not-a-single-source).

## Saving

The profile is written into the header of the R-R file when saving and read back on import. An imported document without a demographic header uses the application's current profile.

:::caution
The profile does not change the measurement: it changes the reference. An error in age or sex does not distort the metrics, but shifts the bounds of the gauges.
:::

:::note
The application exposes no custom threshold editor: the bounds come exclusively from the consolidated table.
:::
