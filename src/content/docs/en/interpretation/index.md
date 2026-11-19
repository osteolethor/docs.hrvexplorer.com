---
title: Interpretation
description: Reading normative gauges, metric cards and confounding factors.
sidebar:
  label: Reading the results
  order: 0
---

HRV Explorer presents the results from three complementary angles: the measured values, their position relative to demographic norms, and the declared context of the measurement.

- [Normative gauges](/en/interpretation/jauges-normatives/) — structure, zones and bounds.
- [Comparison unavailable](/en/interpretation/comparaison-indisponible/) — grayed-out gauges and the “Not calibrated” badge.
- [Demographic profile](/en/interpretation/profil-demographique/) — age, sex and cohorts.
- [Confounding factors](/en/interpretation/facteurs-de-confusion/) — documenting the measurement conditions.

## The normative gauges

Four metrics are compared against reference intervals: **RMSSD**, **SDNN**, **mean heart rate** and **HF power**. Each gauge displays three zones — lower, normal, upper — and the normal zone corresponds exactly to the **P25–P75 interquartile interval** of the reference cohort.

The marker is computed for the age bracket and sex entered in the demographic profile; any change to the profile immediately recomputes the bounds. No individual percentile is displayed: the status is carried by the color of the bar and of the cursor.

### A consolidated table, not a single source

The thresholds do not come from a single study but from a **consolidated multi-source table**:

| Metric | Sources | Coverage |
| --- | --- | --- |
| RMSSD | Sammito & Böckelmann (2016); Voss et al. (2015) and Dantas et al. (2018) for 60–74 years | 20–74 years, interpolated |
| SDNN | Sammito & Böckelmann (2016); Voss et al. (2015) for 60–74 years | 20–74 years, interpolated |
| HF power | Nunan et al. (2010) for 20–34 years; Dantas et al. (2018) for 35–74 years | 20–74 years |
| Mean HR | Nunan et al. (2010) and Dantas et al. (2018), via `meanRR` | by sex, without distinction of age |

Two important nuances:

- The published brackets do not coincide with the application's seven age brackets (`18-24` to `75+`). Percentiles are **interpolated linearly** then **clamped** at the ends, without extrapolation.
- HF power is published in `ln(ms²)` and **without distinction of sex**: it is converted back by exponentiation and shared between both sexes. Mean HR is derived from the published `meanRR` (`HR = 60000 / meanRR`).

### Posture and measurement window

The reference values are established in a **supine position**, over a **five-minute** window. Posture is not adjustable in the application: a seated or standing measurement remains analyzable, but comparison with the norms is fully valid only in a supine position.

### When the comparison is not calibrated

HF power is comparable only if it is computed on the Task Force standard boundaries (0.15–0.40 Hz). With a different band preset, the gauge is still displayed but **grayed out**, with the “Not calibrated” badge: no reference range is claimed. Details are described in [Comparison unavailable](/en/interpretation/comparaison-indisponible/).

## The metric cards

The timeline displays five purely textual cards: **Mean RR**, **Mean HR**, **SDNN**, **RMSSD** and **pNN50**. No distribution curve or percentile appears there: the normative evaluation is read only in the gauges of the assessment and in the export.

## Confounding factors

Five checkboxes, taken from the recommendations of Laborde et al. (2017), document the measurement conditions:

1. Prior rest ≥ 5 min
2. Caffeine or meal < 2 h
3. Alcohol < 24 h
4. Habitual smoking
5. Recent training < 24 h

These checkboxes are **purely informative**: they influence no calculation and are not sent to the analysis engine. They are reported as is on the PDF report to document the context of the assessment.

:::note
An HRV assessment is interpreted as a trend, across repeated measurements under comparable conditions — not from a single value.
:::
