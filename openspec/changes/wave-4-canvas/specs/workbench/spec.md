# Workbench Specification — delta for wave 4

The canvas: the event table, the Canvas2D projection, device frames, the refusal surface, and the 100ms law.

## ADDED Requirements

### Requirement: The event table dispatches every DOM event
All interaction SHALL resolve through the command table to typed ops, with no anonymous listener bodies.

#### Scenario: Grep gate
- **WHEN** a DOM event fires
- **THEN** it resolves through the table to a typed op

### Requirement: The canvas renders the corpus
The Canvas2D projection SHALL render corpus documents through one swappable backend behind a closed `BackendKind`.

#### Scenario: Corpus render
- **WHEN** a corpus document is projected to canvas
- **THEN** it renders and the camera equation (anchored zoom invariance) holds

### Requirement: Device frames switch modes
The bottom rail SHALL switch phone/tablet/desktop layouts with no state loss, and side panels SHALL collapse via labeled toggles.

#### Scenario: Mode switch
- **WHEN** the rail switches mode
- **THEN** the new layout renders and no state is lost

### Requirement: Refusals are courteous and gate-asserted
A refused op SHALL show its reason while the ledger stays untouched.

#### Scenario: Refusal shown
- **WHEN** an op is refused
- **THEN** the reason is shown and the ledger is unchanged

### Requirement: The 100ms law is measured
The HarnessEdit port SHALL time 500 scripted edits in headless Chromium and p95 SHALL be ≤100ms.

#### Scenario: HarnessEdit
- **WHEN** 500 scripted edits run
- **THEN** p95 ≤ 100ms in headless Chromium
