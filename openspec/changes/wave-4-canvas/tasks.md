# Wave 4 — tasks

## Tasks

### Task 1: Event table + dispatch
#### Status
OPEN
#### Requirements
- [ ] Every DOM event resolves through the table to a typed op; no anonymous listener bodies
- [ ] Refused op sets :refusal and never touches the ledger
#### Gate
grep gate: every DOM event resolves through the table

### Task 2: Canvas projection (Canvas2D backend)
#### Status
OPEN
#### Requirements
- [ ] Corpus renders through one swappable backend behind one interface (BackendKind closed: #{:canvas2d}, :webgpu registry entry)
- [ ] Anchored zoom is an equation — the scene point under the pointer is invariant
#### Gate
corpus renders; camera equation test (zoom-at invariance)

### Task 3: Device frames + Resolve page model
#### Status
OPEN
#### Requirements
- [ ] Phone/tablet/desktop presets from tokens.edn workbench frames; bottom rail switches purpose-built layouts; side panels collapse via labeled toggles
#### Gate
3 modes render; rail switch loses no state

### Task 4: Refusal surface
#### Status
OPEN
#### Requirements
- [ ] Refused op: reason shown, ledger untouched, gate-asserted
#### Gate
refused op shows reason, ledger untouched

### Task 5: HarnessEdit port — p95 ≤ 100ms
#### Status
OPEN
#### Requirements
- [ ] Scripted pointer in headless Chromium, timed from committing input to the frame that submitted the result, 500 edits
#### Gate
p95 ≤ 100ms in headless Chromium
