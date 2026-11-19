---
title: Live and analysis
description: Understand the transition from the real-time stream to the analysis space.
sidebar:
  order: 10
---

The application operates in two modes, and the transition from one to the other is automatic.

## Live mode

Active as long as no session is selected.

- The 45-second sliding monitor and the instant BPM badge are displayed.
- The analysis tabs invite you to start a recording.
- The artifact filter selector is grayed out.
- The metric cards display waiting dashes.

## Analysis mode

Active as soon as a document is selected in the sidebar or a recording ends.

- The tachogram displays the full series, with its actual timestamp.
- The five metric cards display the computed values.
- The analysis tabs become interactive: spectrum, normative gauges, report.
- The artifact filter selector becomes active and recomputes the analysis on each change.

## Returning to live

In analysis mode, the record button is replaced by “New acquisition”. One click deselects the document and resets the space to the live monitor, without disconnecting the chest strap.

:::tip
Recording a session automatically imports and analyzes the resulting file: you do not have to select it manually.
:::
