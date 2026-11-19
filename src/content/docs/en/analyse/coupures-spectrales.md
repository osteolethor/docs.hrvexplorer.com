---
title: Spectral breakpoints
description: Adjust the boundaries of the VLF, LF, HF and VHF bands.
sidebar:
  order: 8
---

Three vertical breakpoints separate the spectrum bands: VLF/LF, LF/HF and HF/VHF. They are set with the mouse or to the nearest hundredth of a hertz.

## Moving a breakpoint

Move the cursor near a breakpoint line: it becomes a horizontal cursor, the line thickens and a badge shows its frequency. Dragging adjusts the boundary within the physical limits and with a minimum gap of 0.02 Hz between breakpoints.

## Presets

| Preset | VLF/LF | LF/HF | HF/VHF |
| --- | --- | --- | --- |
| Standard (Task Force 1996) | 0.04 Hz | 0.15 Hz | 0.40 Hz |
| Resonant / slow breathing | 0.04 Hz | 0.11 Hz | 0.40 Hz |
| Pediatric / fast breathing | 0.04 Hz | 0.20 Hz | 0.45 Hz |
| Custom | free | free | free |

The “Reset” button restores the Task Force values; it is disabled if they are already active. Three numeric steppers allow precise adjustment to 0.01 Hz.

## Power cards

Four cards — VLF, LF, HF, VHF — show the color dot, the range in hertz, the absolute power in `ms²` and a concise physiological description. **Total power** is repeated in bold below the cards.

Each breakpoint change immediately recalculates the band powers.

:::note
With a non-standard preset, HF power falls outside the Task Force 0.15–0.40 Hz bounds: the corresponding normative gauge then displays “Not calibrated”.
:::
