---
title: Respiration with the Polar H10
description: Extract the respiratory rate and detect breathing pauses during recording.
sidebar:
  order: 9
---

With a Polar H10 chest strap, HRV Explorer uses the chest strap's raw data to estimate respiration without an additional sensor.

## Two measurement paths

- **Mechanical (primary)**: the 3-axis accelerometer of the chest strap captures thoracic movement.
- **Electrical (fallback)**: the amplitude modulation of the R wave on the ECG (EDR) takes over when the thorax is still but respiration displaces the cardiac axis.

The application switches automatically from one path to the other according to the amplitude of the observed movement.

## What is computed

- Respiratory rate in cycles per minute and in hertz.
- Amplitude and signal quality.
- Detection of **breathing pause or breath hold** (very low amplitude for at least 10 seconds).
- Detection of **sigh** (isolated cycle clearly above the variability of the window).

## Display

The respiratory rate appears as a marker on the spectrum and in the summary card. If respiration drops below 9 cycles per minute (0.15 Hz), a warning indicates that respiratory sinus arrhythmia moves into the LF band: the energy attributed to LF is no longer solely of baroreflex origin.

The detailed respiratory analysis is **optional** and is enabled in the preferences (Advanced tab, “Show respiration information”). It is disabled by default.

## Persistence

For a recorded session, the respiratory metrics and spectrum curves are written in the header of the R-R file. They are therefore displayed again after a restart, or on another machine where only the text file has been copied.

:::note
An imported file without ACC/ECG data does not contain respiration: no value is invented, the application simply does not display the respiratory analysis.
:::
