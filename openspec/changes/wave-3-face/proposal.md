# Wave 3 — the face

## Why

The question "how would the styles look" answered in code (SPEC 04). The workbench renders itself in emitted Tachyons classes before any canvas exists — CSS is an emission surface of the typed scale, never an authoring surface.

## What Changes

`valoric.ds/emit` → styles.css (golden-verified), the closed `cls` helper, chrome/creation namespace rules, and the workbench shell (rails, panels, tabs) as an IR document.

## Impact

The face gate (D24 scan test on a screenshot) is the first visual milestone; the user reviews it in the browser. Sequencing: WAVES.md days 5–7, after the ledger.
