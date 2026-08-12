# Styles Specification

Tachyons-scale atomic classes, the face of the web product. Contract source: `SPECS/04-styles.md`.

## Purpose

CSS is an emission surface of the typed scale, never an authoring surface. Every class comes from `ds/tokens.edn` through a pure emitter; a class that does not exist in the generated stylesheet does not exist at all; chrome wears roles while creations wear tones; motion in the IR is a typed token, never a CSS string.

## Requirements

### Requirement: Tokens are the single source
Styles SHALL emit from `ds/tokens.edn` (the verbatim port of the Haxe `tokens.json`); the generated `styles.css` SHALL be a golden-verified build artifact, never edited; the scale sets SHALL agree with the emitter or the face gate fails.

#### Scenario: Emitter agreement
- **WHEN** styles are emitted or scale sets are derived
- **THEN** both trace to `tokens.edn` and agree by test

### Requirement: The class set is closed
View code SHALL style through the `cls` helper with typed, greppable members of the generated set; an off-scale literal (`:style {:padding "11px"}`) or an unknown class SHALL be a lint failure — unrepresentable.

#### Scenario: Off-scale literal
- **WHEN** a view uses an off-scale literal or an unknown class
- **THEN** lint fails and the style cannot be expressed

### Requirement: Spacing is the named 8u grid
Spacing SHALL use the token-backed steps (0 → 64px, directional variants, `gap`); there SHALL be no step 8 — a design needing 128px needs a new token, decided at the token file, not in a view.

#### Scenario: No step 8
- **WHEN** a design needs 128px of space
- **THEN** it is refused until the token file grows a step

### Requirement: Type wears its register
Chrome SHALL use the chrome register (`t0`–`t4`); creations may wear any step; a display step (`d1`–`d3`) or `tm3` in a chrome namespace SHALL be a lint failure; weights, measures and tracking SHALL come from the token-backed steps.

#### Scenario: Register split
- **WHEN** a chrome namespace references a display step
- **THEN** it fails lint

### Requirement: Chrome wears roles, creations wear tones
Chrome SHALL use semantic role classes (`c-primary`, `bg-desk`, `c-golem`, `c-refusal`, `b-focus` …); creations SHALL use ramp tones (`c-ink-100`, `bg-paper-0` …); every ramp member SHALL exist as a class and only members; `#000`/`#fff` SHALL not exist, and dark mode SHALL swap the derived ramp under the same semantic roles.

#### Scenario: Dark mode swaps the derived ramp
- **WHEN** the workbench selects dark mode
- **THEN** the same class vocabulary remains valid and its values resolve through the test-derived dark ramp

### Requirement: Shape, elevation and hairline are token steps
Radius, shadow, hairline and stroke SHALL use the closed token-backed steps (`br-s`–`br-full`, `elev-1`–`elev-3` + `elev-hard`, `hl`, `sk-thin`/`sk-thick`), each mapping 1:1 to a token.

#### Scenario: One-to-one mapping
- **WHEN** a shape, elevation, hairline or stroke class is used
- **THEN** it maps 1:1 to a token in `tokens.edn`

### Requirement: Chrome motion is classes, creation motion is IR tokens
Chrome SHALL animate via the emitted motion classes (`m-fast` 80ms, `m-base` 150ms, `m-slow` 240ms, one ease curve); creation motion SHALL be an IR property (`{:motion {:ease … :dur …}}`) folded by the runtime into Web Animations API or rAF — never a class or a CSS transition string, enforced by grep gate.

#### Scenario: No CSS transitions in runtime
- **WHEN** a creation animates
- **THEN** the IR carries the typed token and no runtime namespace contains a CSS transition string

### Requirement: The workbench dogfoods its own face
The workbench shell and the corpus fixtures SHALL render only generated classes, and the face gate (D24 scan test: alignment, spacing, hierarchy) SHALL pass.

#### Scenario: Face gate
- **WHEN** the workbench renders
- **THEN** every class used is a generated name and the scan test passes

### Requirement: Reference fidelity is mechanically enforced
The generated face SHALL follow `DESIGN.md`: compact toolbar, perspective
rail, dominant stage, docked panels, timeline/status strip, visible
prompt/golem entry point, and approved primitive vocabulary. The lint gate
SHALL refuse generic dashboard composition, hidden prompt entry, unexplained
icon-only controls, raw geometry, gradients, glow, saturated chrome, and
unassigned accent colors.

#### Scenario: Reference face gate
- **WHEN** source and generated CSS are scanned
- **THEN** the reference anatomy and primitive vocabulary are present, all
  geometry traces to tokens, and forbidden decoration produces a non-zero gate

#### Scenario: Semantic color gate
- **WHEN** a chrome color is emitted
- **THEN** it is monochrome or one of grammar, golem, alive, refusal, focus, or
  hairline; any other accent is refused
