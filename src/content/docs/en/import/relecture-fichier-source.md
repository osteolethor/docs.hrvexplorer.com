---
title: Reloading the source file
description: Understand what is re-read from disk on the first opening after a relaunch.
sidebar:
  order: 6
---

The R-R file remains the reference. On the first opening of a document after a relaunch, the application re-reads it from disk and reapplies what it contains.

## What is re-read

- the **interval series**;
- the **header metadata**: respiration, demographic profile, confounding factors.

## What is kept from the persisted state

- the **artifact filter level**;
- the **spectral boundaries**;
- the document identity: name, origin, sort dates, file path.

These settings do not appear in the file header: the file is authoritative only for what it explicitly carries. A missing header therefore does not replace a persisted value.

## File not found or unreadable

If the file has been moved, deleted or no longer contains a valid interval, the document is **removed from the list** and an alert “File not found” says so.

## Scope

Reloading happens **only once per document and per launch**. A file imported or recorded during the current session is not re-read: its content already comes from disk.

:::note
The selected analysis window is not persisted. If reloading changes the intervals, the analysis restarts from the full series.
:::
