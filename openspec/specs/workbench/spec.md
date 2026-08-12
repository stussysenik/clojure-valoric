# Workbench Specification

Where the app is seen and touched. Ported from `valoric/ui/` (Haxe). Contract source: `SPECS/03-workbench.md`.

## Purpose

A CLJS workbench where the ledger is the only truth-bearing state, every interaction resolves through an event table to a typed op, and every view — including the shell itself — is a pure projection of `fold(ledger)`.

## Requirements

### Requirement: One atom, one law
The ledger SHALL be the only truth-bearing state; selection, camera, mode and panels SHALL be session chrome; views SHALL be pure functions of `fold(ledger)` plus chrome.

#### Scenario: Chrome is not document state
- **WHEN** the user pans, zooms or switches panels
- **THEN** only session chrome changes and the ledger is untouched

### Requirement: Every interaction resolves through the event table
Every DOM event SHALL resolve through the command table to a typed op — no anonymous listener bodies — and every command in the table SHALL be callable from the REPL.

#### Scenario: No listener bodies
- **WHEN** any DOM event fires
- **THEN** it resolves through the table to a typed op (grep gate)

### Requirement: Dispatch gates, then appends
Dispatch SHALL gate the op before appending: a refused op SHALL set `:refusal` (path + msg, visible and quiet) and never touch the ledger; an accepted op SHALL conjoin and re-run the projection.

#### Scenario: Refusal leaves the ledger untouched
- **WHEN** an op is refused
- **THEN** the reason shows at the refusal surface and the ledger is unchanged, gate-asserted

### Requirement: Projections read, never write
Projections SHALL be pure functions of the fold rendered through their backends (Canvas2D for the stage, DOM/SVG for the rest), and a projection that writes SHALL be a lint failure.

#### Scenario: Write is a bug
- **WHEN** a projection tries to write
- **THEN** the lint gate catches it — no `set!` outside `valoric.dom` primitives

### Requirement: The camera is chrome
The camera SHALL be session state, zoom SHALL be a per-mille int in the closed range 250–2000, and anchored zoom SHALL be an equation — the scene point under the pointer SHALL stay invariant.

#### Scenario: Anchored zoom invariance
- **WHEN** the user zooms at the pointer
- **THEN** the scene point under the pointer remains invariant

### Requirement: Direct manipulation stays under 100ms
The HarnessEdit port SHALL measure p95 from committing input to the frame that submitted the result, and p95 SHALL be ≤100ms in headless Chromium.

#### Scenario: 500 scripted edits
- **WHEN** 500 scripted edits run in headless Chromium
- **THEN** p95 ≤ 100ms

### Requirement: Device frames switch without state loss
Phone, tablet and desktop SHALL render purpose-built layouts, switched from the bottom rail, losing no state; side panels SHALL collapse via labeled toggles.

#### Scenario: Rail switch
- **WHEN** the rail switches mode
- **THEN** the new layout renders and no state is lost

### Requirement: The workbench is REPL-drivable
Every command in the event table SHALL be a function callable at a REPL prompt, and a state only reachable by clicking SHALL mean the table is incomplete.

#### Scenario: REPL equals clicks
- **WHEN** a scripted session drives 10 commands via the REPL
- **THEN** the resulting state is identical to click-driving the same commands

### Requirement: The shell is an IR document
The chrome (rails, panels, tabs) SHALL be an IR document rendered by the same projections as user creations, tiled on the 8u grid (no free-form overlap), keyboard-navigable, and styled only by emitted Tachyons classes (SPEC 04).

#### Scenario: Dogfooded shell
- **WHEN** the workbench chrome renders
- **THEN** it is an IR document rendered by the same projections as user creations

### Requirement: The shell follows the reference creation-editor anatomy
The workbench SHALL be a creation editor, not a generic dashboard. It SHALL
provide a compact top toolbar, a persistent Design/Logic/Motion/Publish rail,
a dominant device-framed creation stage, docked Layers or Palette and
Inspector or Context panels, a timeline/status strip, and a visible labeled
prompt/golem entry point. These roles and dimensions SHALL be token-backed and
linted against `DESIGN.md`.

#### Scenario: Reference-shaped workspace
- **WHEN** the workbench renders
- **THEN** the reference anatomy is present or explicitly collapsed by a
  labeled control, the stage is the dominant region, and no dashboard card grid
  replaces it

#### Scenario: Prompt-first creation flow
- **WHEN** a creation is ready for editing
- **THEN** the prompt/golem control is visible and reachable without a settings
  detour, with an accessible name and a refusal state

#### Scenario: Closed primitive vocabulary
- **WHEN** view code introduces a visual primitive
- **THEN** it is in the approved `DESIGN.md` vocabulary or the face lint gate
  fails
