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

## Open questions

- **Q1**: does this branch ever rejoin the Haxe branch (shared ledger format),
  or do they stay two products? The fork is cheaper to keep if the ledger
  contract is settled early — but settling it early is speculative (D23's
  do-not-overbuild law). Held open until the first shipped site.
- **Q2**: emit targets. React/Next/Svelte/Vue are registry entries here as in
  D88 — but a web product's first emit target is probably **the served page
  itself** (`Site.hx` equivalent), not an external framework. Sequencing inside
  `WAVES.md` answers this.
