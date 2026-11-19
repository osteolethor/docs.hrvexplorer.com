---
title: Markers
description: Annotate an instant on the tachogram and find the markers in the report.
sidebar:
  order: 3
---

A marker is an annotated time reference placed on the tachogram. It documents an event — getting up, change of position, incident — without influencing the calculations.

## Placing a marker

The “Add a marker” button is active in live tracking with a connected chest strap and during a recording.

- **During acquisition**: a click in the plot area immediately places a marker **without a label** at the targeted instant. The label is added afterwards by double-click.
- **After a session**: the button arms a placement mode; a click on the tachogram opens the creation editor. The marker exists only after confirmation with “Add”; “Cancel” creates none.

A gesture within 20 px of an existing marker is ignored, to avoid duplicates.

## Reading and editing

The flag shows the free-text label, abbreviated to 20 characters, or the `mm:ss` timestamp as long as no text has been entered.

- **Double-click** on a marker: edit the label. The buttons are “Edit” / “Cancel”.
- **Double-click elsewhere**: resets the analysis window, as before.

## Moving

On the session tachogram, a long press (about 0.4 s) followed by a horizontal drag moves the marker. The flag grows larger, the rule thickens and the timestamp follows the gesture. The position is saved only on release.

During acquisition, a marker cannot be moved: only click placement is available.

## Deleting

Right-click on a marker: “Edit marker” or “Delete marker”. Deletion asks for confirmation and is offered only through this menu.

## Persistence

Markers are kept with the document: in the R-R file header for recordings, and in the workspace state. They stay attached to the correct beat even if the analysis window or the filter changes.

## PDF report

The export sheet offers “Include markers in the report”, enabled by default and disabled if there are no markers. The PDF then draws the dotted rules, the labels and a legend item “Markers”.
