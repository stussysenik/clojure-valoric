# clojure-valoric

**Valoric, as a web product only, written in Clojure / ClojureScript.**

The sibling branch of `~/Desktop/valoric` (Haxe, D1). Same thesis, same canon,
same ledger contract — different host language, deliberately narrower scope.

## The denotation

| | `valoric/` (Haxe) | `clojure-valoric/` (this repo) |
|---|---|---|
| Scope | kernel + workbench + native (`mac`) + multi-target emit | **web product only** — the workbench runs in a browser, creations run in a browser |
| Language | Haxe 4.3.7 everywhere (D1) | Clojure (kernel, server) + ClojureScript (workbench, served runtime) |
| Canonical format | hand-rolled JSON + s-expression reader/printer (`kernel/ir/Lisp.hx`) | **EDN** — the reader and printer are `clojure.edn`, one fewer organ to own |
| State | immutable snapshots, `state = fold(ledger)` | same law; persistent vectors/atoms make the ledger a language feature |
| Styling | D2 contested (tokens → CSS as compiled output) | **Tachyons-scale atomic classes**, emitted from the same token file — the user lean of D2, as the law here |
| Targets | JS/C++/wasm-adjacent (D89: MoonBit seat) | **JS only** — React/Next/Svelte/Vue emit targets remain registry entries, because they are JS frameworks anyway |
| Backend | Go sync server | Clojure server (ring/reitit) — one language for the whole product |
| Native | macOS shell (built) | **refused by name** — no desktop, no hxcpp, no wasm seat in this branch |

The reason this branch exists (user, 2026-08-03): *"neither of the web apps is
functional; I miss lisp; Clojure can get us there fastest."* Honest framing:
Clojure does not make Valoric better — it makes **a web Valoric** arrive sooner,
because the hardest organs (canonical serialization, immutable state, REPL-
driven canvas, data-as-UI) are the ones Clojure gives away.

## What is NOT this branch

- No `mac/` — a macOS app is the Haxe branch's artifact.
- No hxcpp, no `cpp == js` byte parity — replaced by `repl == node == browser`
  parity, which is the honest purity gate for a web product.
- No MoonBit/wasm evaluator seat (D89). If native speed is ever needed, the
  Haxe branch exists; this branch does not chase it.
- No multi-repo archaeology — `reference/ir-experiment` stays where it is; the
  corpus (`kernel/corpus/`) is copied here as EDN fixtures.

## The canon, kept intact

Every law that makes Valoric Valoric survives, unchanged, in a new surface:

1. Closed algebra — discriminated unions as `defmulti`/keyword tags, `spec`/`malli` as the schema; illegal states unrepresentable, not handled.
2. Canonical serialization — EDN is byte-stable and human-diffable by design.
3. Option types over sentinels — Clojure has no `null`; `nil` is a value, and the type layer says where.
4. Uniform property algebra — one name per concept; **the sgrep law (D53) is easier here**: a name is a keyword, `grep` finds every use.
5. **Motion is a typed token** — closed enums in the IR, backend-interpreted, never a CSS string. The animation gap the user fears is not a language gap: the backend is a `requestAnimationFrame` loop + Web Animations API, and GSAP/motion.dev are reachable by `js-interop` — but the IR never mentions them.
6. Event sourcing at keystroke granularity — the ledger is a persistent vector; `state = fold(ledger)`.
7. Headless kernel — the evaluator is a pure Clojure function with zero DOM; the REPL is the instrument (D77).
8. Two gates on the golem — schema parse, then graph type-check; failures unrepresentable ⇒ unbillable.
9. Workbench is a creation — the shell renders through the same projections as user creations.
10. Direct manipulation ≤100ms — figwheel/repl hot reload makes the loop measurable from day one.

## Repository map

```
README.md          this file
DECISIONS.md       the branch's decision ledger (D-C1…)
WAVES.md           burst-sized roadmap, gates named
PATTERNS.md        the recurring patterns — fold, gates, event table, projection
SPECS/
  01-kernel.md     IR as EDN, parser, evaluator, parity gates
  02-ledger.md     append-only ledger, undo/replay/branch/diff as reads
  03-workbench.md  CLJS workbench — event table, projections, canvas backend
  04-styles.md     Tachyons: tokens → atomic classes, the face of the web product
  05-golem.md      the proposer seam — providers as registry entries
openspec/          the provisioning layer (D-C10) — project.md = vision,
                   specs/ = contract as scenarios (derived), changes/ = tasks
```

Status: **Wave 0 (the seed) green** — 78/0, 2026-08-03: factory records,
toolchain skeleton, `tokens.edn` + 24 corpus fixtures ported and gated.
**Wave 1 in progress — gate-1 (shape) + gate-2 (graph) green** — 275/0,
2026-08-03: all 21 corpus documents pass both gates unchanged; the 4
dead-app fixtures (tip-dead D73, cycle D76, router-dead, val-dead) pass
gate 1 but are refused by gate 2, reasons path-qualified; the fold and
repl==node==browser parity are next. Every spec below is written to
be implemented by a student session that never saw this conversation;
ambiguity in a spec is a bug in the spec.

**Launch sprint (D-C13): 2026-08-06 → 2026-08-13.** Launch = the fully
functional demo state of files and folders — the Strange Ways steel thread,
fork-accelerated (Penpot CLJS vendored, Onlook interaction ported, motion.dev
behind the seam). Horizon locked in DECISIONS D-C11–C17: microinteractions
canon, image-based law, agent seat (chat + generation + AST history +
credits), accountless sharing, open-IR business model, Python-first providers.
See `WAVES.md` launch sprint table + horizon waves 7–9.
