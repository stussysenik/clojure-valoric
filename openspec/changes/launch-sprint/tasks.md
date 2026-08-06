# Launch Sprint — tasks

## Tasks

### Task 1: Horizon locked — teacher day (08-06)
#### Status
DONE (this change)
#### Requirements
- [x] DECISIONS D-C11–C17 recorded (microinteractions canon, image-based law, launch definition, repo strategy, business model, agent architecture, backend stack)
- [x] SPEC 03 delta: history panes, notifier canon, credits in chrome
- [x] SPEC 05 delta: agent seat (chat/credits/timeline), language-agnostic providers
- [x] WAVES.md launch sprint + horizon (waves 7–9)
- [x] CLAUDE.md horizon section
- [x] `openspec/changes/launch-sprint` provisioned, validate green
#### Gate
`openspec validate --all --strict`; zero src/ touched

### Task 2: Fork harvest + face (08-07, Wave 3 compressed)
#### Status
OPEN
#### Requirements
- [ ] Penpot shell patterns vendored (panels, rail, camera math) into the workbench shell
- [ ] `ds/emit` → Tachyons-scale `styles.css`; `cls` helper; closed class set
- [ ] chrome/creation namespace rules (no display steps in chrome, no roles in creations)
#### Gate
generated CSS golden-verified; class↔token 1:1; workbench renders itself in emitted classes

### Task 3: Canvas + event table (08-08, Wave 4 compressed)
#### Status
OPEN
#### Requirements
- [ ] event table + dispatch, no anonymous listener bodies
- [ ] canvas projection (Canvas2D); camera equation (anchored zoom invariant)
- [ ] device frames (phone/tablet/desktop from tokens.edn)
- [ ] refusal surface: reason shown, ledger untouched
#### Gate
corpus renders; camera equation test; p95 ≤100ms (500 scripted edits, headless Chromium)

### Task 4: Served page + parity (08-09, Wave 5a)
#### Status
OPEN
#### Requirements
- [ ] `emit/html` — self-contained served page, one URL, byte-verified
- [ ] runtime in the page = same evaluator file as the workbench
- [ ] workbench == page parity (state hashes identical)
#### Gate
byte-verified self-contained document; parity green

### Task 5: The agent (08-10, Wave 5b + SPEC 05 §6)
#### Status
OPEN
#### Requirements
- [ ] chat sidepanel as a projection of the golem event stream (no second state channel)
- [ ] proposal lifecycle human-in-the-loop: propose → gate → repair ≤2 → accept/reject/refuse, all labeled ledger events
- [ ] credit meter: bills only on gates-passed proposals, refuses at zero; credit ledger is a fold
- [ ] proposal timeline: prompt → diff → gate trace → accept/reject, scrubbable
- [ ] provider registry over a wire contract (Python first provider row)
#### Gate
10/10 gate-valid on held-out prompts; credits refuse at zero, never bills a refused proposal

### Task 6: Local-first + box (08-11, Wave 2 del 4 + Wave 6a)
#### Status
OPEN
#### Requirements
- [ ] server store (ring/reitit, Go contract port) behind the LedgerStore protocol; push/clone
- [ ] accountless sharing: creation URL + role token; second visitor folds same state
- [ ] hot reload stability (the ≤100ms law, figwheel)
#### Gate
push/clone round-trip; loopback bound; second browser session sees identical state

### Task 7: Steel thread polish (08-12)
#### Status
OPEN
#### Requirements
- [ ] Strange Ways Comics renovation: content in, IR out, dead plugins refused by name
- [ ] **Tier 0 brownfield (D-C19)**: ingest any static site from git — elements → node kinds, CSS → token classes, git history → provenance chain (commit = version, DAG matches repo)
- [ ] morph demo script: second prompt, live state survives, replay provable
- [ ] credits demo path; refusal demo path; serve URL demo path
#### Gate
the steel thread: create → edit → morph → serve → second browser; a real cloned static site loads, its history becomes the timeline, renovation lands as versions

### Task 8: LAUNCH (08-13)
#### Status
OPEN
#### Requirements
- [ ] demo state of files and folders, fully functional
- [ ] records written; post-launch fork decision (Q4: TS box trigger) named
#### Gate
the user's face, in the browser

## Notes

Demo scope out by name: signup/SSO/RBAC, concurrent push, enterprise licensing
UI, SaaS add-ons, framework emitters, TS box, Haxe ideal (D-C13–C17; WAVES.md
horizon waves 7–9).
