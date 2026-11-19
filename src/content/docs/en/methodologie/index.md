---
title: Methodology
description: Signal processing, sources of the norms and limits of the tool.
sidebar:
  label: Overview
  order: 0
---

HRV Explorer claims calculations backed by published consensus statements, with no proprietary score and no opaque formula. This section documents what is done, with which references, and what the tool does not claim to do.

## Principles

- Raw R-R intervals are preserved; artifact correction produces a separate N-N series.
- Each metric is computed by the shared engine, over the active window.
- Norms come from a consolidated multi-source table, interpolated to the application's age brackets.
- No measurement data is sent to a third-party service.

## Further reading

- [Signal processing](/en/methodologie/traitement-du-signal/) — calculation chain, filtering, spectrum and respiration.
- [Demographic norms](/en/methodologie/normes-demographiques/) — sources, interpolation and conditions of validity.

## Other references

- **Task Force ESC/NASPE (1996)** — standards for HRV measurement and spectral band boundaries.
- **Laborde et al. (2017)** — methodological recommendations and checklist of confounding factors.
- **Tarvainen et al. (2014)** — reference implementation of spectral analysis.

## Acknowledged limitations

The tool replaces neither an electrocardiogram nor the evaluation of a professional. It does not provide an automatic conclusion and sends no data to a third-party service. Published norms describe populations in good condition: they are not alert thresholds.

An HRV assessment is interpreted as a trend, across repeated measurements under comparable conditions — not from a single value.
