---
title: Respiratory spectrum
description: Display the respiratory analysis and its influence on the LF band.
sidebar:
  order: 10
---

Respiratory analysis is **optional**. It is enabled in the preferences, Advanced tab, with the “Show respiration information” checkbox — unchecked by default.

## What the checkbox displays

A single checkbox controls two elements of the Frequency domain tab:

1. the **respiratory spectrum**, a second panel below the HRV spectrum;
2. the **summary card**, in the right column, below total power.

Unchecked, the tab shows only one graph, occupying the full height, with no respiratory mention.

The preference is global and persisted. It only controls display: coherence is computed and stored in the `# Respiration*` header on every recording, regardless of the checkbox. Checking it later reveals values that have already been computed.

## Summary card

| Verdict | Condition |
| --- | --- |
| No detectable respiratory influence in the LF band | Respiratory energy in LF < 10% |
| Respiratory influence detected in the LF band | Energy present and link > 95% threshold |
| Respiratory energy present in LF, with no detectable linear link | Energy present and link ≤ 95% threshold |
| Inconclusive measurement | Fewer than 4 segments, or values from an earlier version |

Three figures accompany the verdict: respiratory rate, respiratory energy in LF (%), and respiration–RR link in LF.

The significance threshold is not displayed: the verdict encodes it. The 10% energy threshold is a display convention, and the exact percentage remains visible.

The labels are **descriptive, never evaluative**: the absence of respiratory influence is neither good nor bad, and no green or red light is used.

## Persistence and portability

The respiratory spectrum curves are written into the R-R file header, in addition to the numerical values. After a restart — or on another machine where only the `RR_*.txt` file was copied — the panel reappears without recalculation.

A file without a curve block (import, or earlier version) shows the numerical summary and a fallback message.

:::note
The respiratory spectrum has its own segmentation (64 or 128 s), different from that of the HRV spectrum. Each panel carries its own mention. The frequency marker of the respiratory panel comes from the respiratory analyzer, the same source as the summary card.
:::
