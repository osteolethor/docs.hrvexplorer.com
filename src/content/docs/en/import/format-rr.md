---
title: R-R file format
description: Structure of the text file read and written by HRV Explorer.
sidebar:
  order: 7
---

HRV Explorer reads and writes a simple text format, readable by other tools.

## Data lines

One R-R interval in **milliseconds**, one per line:

```
842
851
838
```

- Values are read as integers or decimals.
- Values less than or equal to zero are ignored.
- Non-numeric lines are ignored.

## Header lines

Lines starting with `#` carry metadata, in the format `# Key: Value`:

| Key | Content |
| --- | --- |
| `# Date` | Recording date (ISO 8601) |
| `# Device` | Chest strap used |
| `# DemographicAgeBracket`, `# DemographicAge`, `# DemographicSex` | Demographic profile |
| `# ConfoundingPriorRest`, `# ConfoundingCaffeineOrMeal`, `# ConfoundingAlcohol`, `# ConfoundingSmoking`, `# ConfoundingRecentTraining` | Confounding factors |
| `# Respiration*` | Respiratory spectrum metrics and curves |
| `# Marker:` | Marker placed on the tachogram (`time;;label`) |

Header lines are **ignored when reading intervals** but re-read to restore the profile, confounding factors, respiration and markers.

## Writing

When recording, intervals are rounded to the nearest integer before writing. If the profile or confounding factors change afterwards, the file header is rewritten on disk; the date and original device are preserved.

**Imported** files are never rewritten.

:::tip
A file from other software can be imported as is if it contains one interval per line. Add a `#` in front of any exotic comment lines to guarantee a clean read.
:::
