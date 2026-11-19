---
title: Signal processing
description: From the raw R-R series to time-domain and frequency-domain metrics.
sidebar:
  order: 2
---

HRV Explorer does not produce a proprietary score: each calculation step follows a published method.

## Processing chain

1. Acquisition or import of R-R intervals.
2. Artifact detection and correction with adaptive thresholds, in five intensities, to obtain the N-N series.
3. Computation of time-domain metrics over the selected window.
4. Spectral estimation using the Welch method.
5. Comparison with the demographic norms from a consolidated table.

## Artifact correction

Five manual intensities are offered: None, Low, Medium, High, Very high. The level selects the correction threshold applied to aberrant beats; it does not alter the physiological trend.

The "automatic" level inspired by Lipponen & Tarvainen (2019) is **not exposed**: only the manual intensities are offered, so as not to present as compliant an algorithm that is not.

## Spectral analysis

- Welch method, Hamming window.
- Cubic resampling at 4 Hz.
- Spectrum plotted from 0 to 0.50 Hz.
- LF and HF peaks marked automatically.
- Default bands: VLF 0.00–0.04, LF 0.04–0.15, HF 0.15–0.40, VHF 0.40–0.50 Hz.

Band boundaries are adjustable and standardized presets are offered. The integrated power of a free range uses the same spectral grid as the band powers, with interpolation at the boundaries.

## Respiration

When a Polar H10 provides raw data, respiration is estimated from the accelerometer, with a fallback to the amplitude modulation of the R wave. The respiratory spectrum is then compared with the LF band.

:::note
A recording shorter than four minutes gives reduced spectral resolution: the interface reports it, and the LF/VLF distinction becomes less reliable.
:::
