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
DONE (code + JVM gate green 127/1115; browser gate PARTIAL — one recorded residual: repeater presses refuse in-browser while the JVM lands the identical fold; root cause open, dispatched in task 3. Face review open — the user's eye.)
#### Requirements
- [x] Penpot shell patterns vendored (panels, rail, camera math) into the workbench shell — mechanics only, never its visual style (D-C20)
- [x] `ds/emit` → Tachyons-scale `styles.css`; `cls` helper; closed class set
- [x] chrome/creation namespace rules (no display steps in chrome, no roles in creations)
- [x] **the face law (D-C20)**: chrome is monochrome-first ink/paper; color only via the four semantics (grammar/golem/alive/refusal); **light AND dark themes** as ramp swaps under the same roles — tokens.edn gains the dark ramp set, derived by test
- [x] workbench shell restyled from inline styles to emitted classes — no gradients, no glow, no slate/violet palettes; iA Writer restraint (quiet chrome, mono metadata, hairline precision)
#### Gate
generated CSS golden-verified; class↔token 1:1; light and dark both render green; workbench renders itself in emitted classes — **JVM side green; browser storyboard PARTIAL: root press lands, refusal/undo/reset/doc-switch/restore green, repeater press landing OPEN (recorded in state.json, dispatched in task 3)**

### Task 3a: Kernel bug closure + frames + event-table gate (08-07)
#### Status
DONE (verify.sh green: JVM 131/1176 + Node 20/303, 0 warnings; browser storyboard green)
#### Requirements
- [x] append zero-fill fixed (Haxe canon Eval.hx AAppend: record starts from zero(elem), key issued in place, act fields overwrite in place) + press regression test
- [x] field-of/field-slot falsy-value fix (value-bearing `some` blind to `false`) + regression test
- [x] repeater-press browser divergence root-caused + closed (each-renderer scoped only direct kids; scope-item recurses the item subtree) — storyboard: press mark__i0/del__i0 land, undo/reload/restore green
- [x] device frames from tokens.edn (ds/frame-sizes; selectors, status, classes derived; w-375/h-812 1:1 emitted)
- [x] SPEC 03 §2 listener grep gate (every-listener-body-is-one-dispatch in face_test)
#### Gate
verify.sh green; browser storyboard: repeater presses land in the browser; frames derive from tokens

### Task 2b: Reference-fidelity face contract (teacher provisioned 08-07)
#### Status
DONE (mechanical face gate and browser anatomy green; user's visual face review remains open)
#### Requirements
- [x] implement `DESIGN.md` shell anatomy: toolbar, perspective rail, dominant device-framed stage, docked panels, timeline/status, visible prompt/golem entry
- [x] use only the closed primitive vocabulary: button, input, segmented-control, chip, card, panel-header, brick, node, port, timeline, device-frame
- [x] derive shell geometry from `tokens.edn`; no local widths, heights, colors, or forbidden decoration
- [x] add mechanical face-lint scenarios for dashboard composition, prompt visibility, accessible names, and semantic color roles
#### Gate
face gate rejects invented anatomy, off-token geometry, hidden prompt flow, unassigned accents, and forbidden decoration; light and dark screenshots remain for the user's face review

### Task 3b: Canvas projection + camera + p95 (08-08, Wave 4 compressed)
#### Status
DONE (verify.sh green; browser p95 green; user face review remains open)
#### Requirements
- [x] canvas projection (Canvas2D): the kernel's render-view/child-view tree is semantic (ids/kinds/content), NOT geometric — the projection needs a layout pass (stack dir v/h with space-token gaps, grid cols, text/button/input sizing) producing rects, then a draw pass
- [x] camera is chrome state (SPEC 03 §4): `:camera {:pan [0 0] :zoom 1000}`, per-mille int, legal range [250…2000]; **anchored zoom is an equation** — the scene point under the pointer is invariant; zoom-at is a pure function with an invariance test
- [x] device frame rail switch loses no state (frame is chrome; browser verified desktop → tablet at rev 0)
- [x] p95 ≤100ms harness (HarnessEdit port: 500 scripted edits in headless Chromium, timed from committing input to the frame that submitted the result; p95 17.4ms, max 19.7ms)
- [x] REPL drive (SPEC 03 §5): every event-table command callable at a prompt (wb/dispatch! via cljs-repl)
#### Gate
corpus renders on canvas; camera equation test (zoom-at invariance); p95 ≤100ms
#### Notes
- The REPL is the browser instrument: `printf 'forms' | npx shadow-cljs cljs-repl app` (D77)
- The watch server: `npx shadow-cljs watch app` — port 8081 in shadow-cljs.edn; if a bundle timestamp goes stale (ls -la public/js/cljs-runtime/valoric.kernel.js), restart the watch

### Task 4: Served page + parity (08-09, Wave 5a)
#### Status
DONE (self-contained emitter, embedded-document fold, and parity gate green; browser visual review remains open)
#### Requirements
- [x] `emit/html` — self-contained served page, one URL, byte-verified
- [x] runtime in the page = same evaluator file as the workbench
- [x] workbench == page parity (state hashes identical)
#### Gate
byte-verified self-contained document; parity green

### Task 5: The agent (08-10, Wave 5b + SPEC 05 §6)
#### Status
DONE (chat sidepanel, proposal lifecycle, credit meter, proposal timeline, and provider registry landed green; browser storyboard of the new chat sidepanel remains open — the user's eye)
#### Requirements
- [x] chat sidepanel as a projection of the golem event stream (no second state channel) — chat-message renders golem events as conversation cards; chat-input is the accessible prompt entry; chat-panel combines credit balance + scrollable conversation + input
- [x] proposal lifecycle human-in-the-loop: propose → gate → repair ≤2 → accept/reject/refuse, all labeled ledger events — :prompt/submit dispatch calls golem-submit! which calls golem/submit (guards credits, runs propose, appends :who :golem event)
- [x] credit meter: bills only on gates-passed proposals, refuses at zero; credit ledger is a fold — current-credits folds over kernel-events; header display updates reactively from @db
- [x] proposal timeline: prompt → diff → gate trace → accept/reject, scrubbable — every golem event renders as a timeline node in the chat sidepanel; the ledger IS the time machine (D-C12)
- [x] provider registry over a wire contract (Python first provider row) — providers map in golem.cljc with :stub/:cerebras/:anthropic/:openai rows; stub demos the lifecycle; Python-first row speaks JSON-over-HTTP (D-C17)
#### Gate
10/10 gate-valid on held-out prompts (golem_test ten-of-ten-gate-valid); credits refuse at zero (credits-refuse-at-zero), never bills a refused proposal (credits-never-bill-refused); clojure -M:test 157/2139 0 failures; face_test 7/531 0 failures; shadow-cljs compile app 87 files, 0 errors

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
