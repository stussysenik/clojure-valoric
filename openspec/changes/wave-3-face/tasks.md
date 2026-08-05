# Wave 3 — tasks

## Tasks

### Task 1: valoric.ds/emit — tokens → styles.css
#### Status
OPEN
#### Requirements
- [ ] Pure emitter over `ds/tokens.edn`; generated CSS golden-verified, checked in as evidence only
- [ ] Class ↔ token 1:1 — every generated class maps to a token, nothing else
#### Gate
generated CSS golden-verified; class↔token 1:1 by test

### Task 2: cls helper + closed class set
#### Status
OPEN
#### Requirements
- [ ] One helper accepting only the closed class set, typed and greppable
- [ ] Off-scale literal / unknown class = lint failure (clj-kondo rule)
#### Gate
off-scale literal / unknown class = lint fail

### Task 3: Chrome/creation namespace rules
#### Status
OPEN
#### Requirements
- [ ] No display steps (d1–d3, tm3) or tone classes in chrome; no roles in creations
#### Gate
no display steps in chrome, no roles in creations (lint)

### Task 4: Workbench shell — rails, panels, tabs as an IR doc
#### Status
OPEN
#### Requirements
- [ ] Shell renders itself through the same projections; tiled on the 8u grid, keyboard-navigable
#### Gate
the face gate: D24 scan test (alignment, spacing, hierarchy) on a screenshot, user-reviewed in the browser
