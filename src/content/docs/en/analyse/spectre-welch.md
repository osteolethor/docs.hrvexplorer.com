---
title: Welch spectrum
description: Read the power spectral density and locate the LF and HF peaks.
sidebar:
  order: 7
---

The spectrum occupies the **Frequency domain** tab. It represents the power spectral density (PSD, in `ms²/Hz`) computed with the Welch method, with Hamming windowing and cubic resampling at 4 Hz.

## Axes and bands

- **Horizontal axis**: frequency from 0.00 to 0.50 Hz, graduated every 0.10 Hz.
- **Vertical axis**: PSD amplitude, scaled to the observed maximum.
- The colored areas delimit four bands:

| Band | Standard range |
| --- | --- |
| VLF | 0.00 – 0.04 Hz |
| LF | 0.04 – 0.15 Hz |
| HF | 0.15 – 0.40 Hz |
| VHF | 0.40 – 0.50 Hz |

## Dominant peaks

The application automatically marks the maximum of the LF band (green dot, “LF Peak X.XX Hz”) and that of the HF band (blue dot, “HF Peak X.XX Hz”). The peaks follow the band breakpoints if you change them.

## Short recordings

Below **256 seconds** (less than 4 minutes), a badge flags a reduced spectral resolution, with a tooltip explaining the difficulty of distinguishing LF and VLF.

## Inspection cursor

On hover, a vertical line, a dot on the curve and a capsule indicate the band, the frequency and the PSD at the targeted point.

:::note
The HRV spectrum and the respiratory spectrum are two distinct panels, with their own segmentation. Do not confuse their duration mentions.
:::
