---
title: Recording a session
description: Run a full R-R recording and find the resulting file.
sidebar:
  order: 5
---

Recording saves the R-R intervals in a text file, then automatically opens the session in the analysis space.

## Starting

The “Start recording” button is only active if a chest strap is connected. One click starts the recording with the configured duration; the button arrow opens the duration choice — see [Durations and continuous mode](/en/acquisition/duree-et-mode-continu/).

On start, the interval buffer is reset and the live monitor replaces the current analysis.

## During recording

- The toolbar displays a red dot and the remaining time in `MM:SS` format (or the elapsed time with the `∞` symbol in continuous mode).
- The stop button “Stop and record” ends the recording before the deadline.
- An “Acquisition in progress…” badge appears in the filter bar, in orange or red if anomalies are detected.

## Finalizing

On expiry or early stop, if at least two beats have been collected, the file is written and opened in the analysis space:

- timestamped name `RR_AAAA-MM-JJ_HH-MM-SS.txt`;
- commented header (`# Key: Value`) with the date, device, demographic profile, confounding factors and, where applicable, respiratory metrics;
- one rounded interval, in milliseconds, per line.

Without any interval received, an alert signals the failure and no file is created.

## Destination folder and fallback

The file is written to the folder configured in the preferences. If this folder is inaccessible (permissions, disconnected disk), the application saves to the “Downloads” folder and notifies you.

## Disconnection during recording

If the chest strap disconnects along the way:

- with at least two beats, the session is finalized and saved;
- below two beats, the recording is cancelled with an error message.

:::caution
The resulting file is a text format readable by other tools: headers starting with `#`, then one integer per line. Do not delete the header lines if you re-import the file into HRV Explorer, they carry the profile and the confounding factors.
:::
