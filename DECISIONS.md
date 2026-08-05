# Decision ledger — clojure-valoric branch

Same rules as `valoric/DOCS/DECISIONS.md`: `proposed | contested | agreed`;
only the user promotes; veto is binding; "locked" requires the user's typed
word; confidence stated 0–1; one counter-argument max.

All decisions are **branch-local** — they bind this repo only. The Haxe repo's
D1…D100 continue to bind `valoric/`.

| # | Decision | Status |
|---|---|---|
| D-C1 | Host language | **proposed** — Clojure for the kernel and server, ClojureScript for the workbench and served runtime. Confidence 0.75. Counter: D1 (Haxe) was agreed for one language to every target; this branch gives that up — but it buys the reader/printer, the persistent data structures, and the REPL, which are the organs a web product spends the most lines on. The user's stated reason (miss lisp, fastest path to a working web product) is the deciding argument. |
| D-C2 | Canonical format | **proposed** — EDN. It is the Haxe `Lisp.hx` reader/printer, already written, free. Byte-stable, human-diffable, hashable for content addressing. If the ledger contract must one day interop with the Haxe branch's canonical JSON, the seam is a 30-line EDN↔JSON projection, and it is **not** the day-one contract (this branch's ledger is self-contained). |
| D-C3 | Styling | **proposed** — Tachyons-scale atomic classes, emitted from `ds/tokens.edn` (the Haxe `ds/tokens.json` content, verbatim). Resolves the user's D2 lean in this branch. CSS is an emission surface of the typed scale, never an authoring surface — the Haxe law survives: classes are generated, off-scale literals are refused by a linter, chrome wears roles while creations wear tones. |
| D-C4 | UI state | **proposed** — one atom holds the ledger; views are pure functions of `fold(ledger)`; events are data through a command registry (D90's event table). No re-frame, no reagent-magic required — plain atoms + hiccup keep the kernel headless law honest. (reagent/uix remain registry choices, not architecture.) |
| D-C5 | Rendering backend | **proposed** — Canvas2D for the stage (the `BkCanvas2d` member of `ui/Backend.hx:101`), DOM for chrome. WebGPU stays a registry entry under D55 — one closed `BackendKind` enum, one member now. |
| D-C6 | Server | **proposed** — Clojure (ring + reitit) replacing `backend/main.go`, so the whole product is one language. The Go server's contract (push/clone, loopback-bound `ship`) is the spec to port, not a design. |
| D-C7 | Animation | **proposed** — no animation library. Motion is typed tokens (canon 5) interpreted by a rAF frame loop and the Web Animations API. GSAP/motion.dev are reachable JS interop, named but not loaded: the IR never emits a CSS transition string, so the backend stays swappable. The user's "Clojure has no good animation library" worry is answered by moving the animation to the backend seam, which is where the Haxe canon already put it. |
| D-C8 | Test/gate stack | **proposed** — `clojure.test` for parity gates, property tests (test.check) for the parser, a headless Chromium harness (the Haxe `ui/HarnessEdit.hx` shape) for the 100ms law. Gates print what they did not prove. |
| D-C9 | Lint | **proposed** — clj-kondo with custom rules encoding the canon: no off-scale literals in UI namespaces, no raw hex in chrome, no open unions, no CSS transition strings in the IR. Canon 20 survives as the strictest toolchain's lint rules. |
| D-C10 | OpenSpec provisioning | **agreed** (user's typed direction, 2026-08-05: "make sure the project is represented by fission-ai openspec the full vision of what we're building"). `openspec/project.md` = the vision; `openspec/specs/` = the contract as gate-able scenarios, derived from `SPECS/` (which stays canonical); `openspec/changes/` = proposals/designs/tasks, the provisioning layer. Two session kinds, never mixed: teacher sessions write/provision/archive OpenSpec artifacts (`openspec validate` green is their gate); student sessions dispatch from the active change's `tasks.md` and land tasks. **Auto-provision at the budget ceiling** (same direction): a session stopping at ~150k first emits its OpenSpec plan to disk — learnings as delta drafts, next steps as OPEN tasks — in the last ~20% of budget. Rationale: specs are written once, read by any doing session at any provider — the token-saving mechanism. Counter: an extra record (a 7th) risks drift with SPECS/; met by derivation + the archive gate folding deltas back. |

## Open questions

- **Q1**: does this branch ever rejoin the Haxe branch (shared ledger format),
  or do they stay two products? The fork is cheaper to keep if the ledger
  contract is settled early — but settling it early is speculative (D23's
  do-not-overbuild law). Held open until the first shipped site.
- **Q2**: emit targets. React/Next/Svelte/Vue are registry entries here as in
  D88 — but a web product's first emit target is probably **the served page
  itself** (`Site.hx` equivalent), not an external framework. Sequencing inside
  `WAVES.md` answers this.
- **Q3**: the user's lean (2026-08-05): where things live (placement) and how
  feedback is given should be "built around the MDX and documentation in
  general" — a docs-driven UI style. MDX is React+markdown, which collides with
  the no-framework-emitter binding (Q2) and the EDN canon (D-C2) until one of
  them moves. Recorded, not decided: no teacher spec or user promotion yet, and
  no implementation was blocked on it. What is already true in this branch
  without MDX: refusals are teaching moments (PATTERNS §6), SPECS/ is the
  contract, and the text projection renders the document itself (SPEC 03 §3).
