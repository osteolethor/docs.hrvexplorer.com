---
title: Analysis
description: Select a window, filter artifacts and compute HRV metrics.
sidebar:
  label: Overview
  order: 0
---

Analysis turns a raw R-R interval series into a usable **N-N** series, then computes the time-domain and frequency-domain metrics. Everything is recalculated whenever the window, the filter or the document changes.

## Analysis path

1. [Workspace layout](/en/analyse/espace-de-travail/) — tachogram, metrics and two domains.
2. [R-R tachogram](/en/analyse/chronogramme/) — full series, artifacts, inspection.
3. [Markers](/en/analyse/marqueurs/) — annotate an instant and export it.
4. [Analysis window](/en/analyse/fenetre-analyse/) — restrict the calculations to a stable portion.
5. [Artifact correction](/en/analyse/filtrage-artefacts/) — five filter intensities.
6. [Time-domain metrics](/en/analyse/metriques-temporelles/) — Mean RR, Mean HR, SDNN, RMSSD, pNN50.

## Frequency domain

- [Welch spectrum](/en/analyse/spectre-welch/) — spectral density and LF/HF peaks.
- [Spectral breakpoints](/en/analyse/coupures-spectrales/) — band boundaries and presets.
- [Spectral range](/en/analyse/plage-spectrale/) — integrated power of a free band.
- [Respiratory spectrum](/en/analyse/respiration-spectre/) — optional respiratory analysis.

## Distinguishing R-R and N-N

An **R-R** interval is a raw measurement, as recorded. An **N-N** interval is a normal interval, kept after removal of ectopic beats and artifacts. All published metrics must be computed on the N-N series: this is what HRV Explorer does, and this is why the number of corrected beats is always displayed.

:::caution
An overly aggressive correction builds an artificially regular signal and overestimates vagal variability. Compare several intensities before settling on a setting.
:::

:::note
With a non-standard band preset (resonant breathing, for example), HF power falls outside the Task Force 0.15–0.40 Hz bounds: the corresponding gauge displays “Not calibrated”.
:::
