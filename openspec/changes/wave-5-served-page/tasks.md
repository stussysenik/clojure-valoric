# Wave 5 — tasks

## Tasks

### Task 1: emit/html — self-contained served page, one URL
#### Status
OPEN
#### Requirements
- [ ] Exhaustive walk over the closed kinds emitting a single self-contained HTML document
#### Gate
byte-verified self-contained document

### Task 2: Runtime in the page — same evaluator file
#### Status
OPEN
#### Requirements
- [ ] The served page runs the workbench's evaluator file — a second evaluator fails the seat (D89 in this branch's terms)
#### Gate
workbench == page parity

### Task 3: morph — second prompt, live state survives
#### Status
OPEN
#### Requirements
- [ ] `(morph doc proposed-events)` facing the same two gates; accepted morphs append, refused return path-qualified data
#### Gate
M9 spine property: edit → state survives → replay

### Task 4: Golem seam — provider registry, repair loop, scorecard
#### Status
OPEN
#### Requirements
- [ ] Registry rows (provider, model, key), prompt as data, repair ≤2 attempts re-sending exact gate errors
- [ ] Labeled ledger events (:golem-propose/:golem-accept/:golem-refuse); workbench panel shows the trace live
#### Gate
10/10 gate-valid on held-out prompts, 0 copied, ≤2 repairs
