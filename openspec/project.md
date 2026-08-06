# Valoric — a web product, in Clojure

The full vision, as OpenSpec reads it. Every change in `openspec/changes/`
traces to this file; every task in a change's `tasks.md` traces to a wave in
`WAVES.md` and a section in `SPECS/`. The interlock is the provenance system.

## Purpose

Valoric is a creation workbench: a user builds a small app (a menu, a
calculator, a mini-site) by direct manipulation in a browser; the app is
data — an EDN document folded through a pure, headless kernel; the app can be
served as a self-contained page at one URL; a second prompt (the golem)
proposes edits that face the same two gates a human's edits face.

This branch is **web-only Clojure**: Clojure kernel + server, ClojureScript
workbench + served runtime. The Haxe branch (`~/Desktop/valoric`) is the
sibling: same thesis, same canon, different host.

## The canon (every change obeys these)

1. Closed algebra — keyword-tagged unions; illegal states unrepresentable.
2. Canonical serialization — EDN is byte-stable; the s-expression a person
   types *is* the canonical form.
3. Option types over sentinels — nil is a value; the type layer says where.
4. Uniform property algebra — one name per concept; grep finds every use.
5. Motion is a typed token in the IR, interpreted by the backend — never a
   CSS transition string.
6. Event sourcing at keystroke granularity — the ledger is a persistent
   vector; state = fold(ledger).
7. Headless kernel — zero DOM; the REPL is the instrument.
8. Two gates on the golem — schema parse, then graph type-check; a failure
   cannot exist and cannot be billed.
9. Workbench is a creation — the shell renders through the same projections
   as user creations.
10. Direct manipulation ≤100ms — measured, not assumed.

Plus the branch laws: EDN is canonical (`read-string`/`pr-str`, no second
serialization); `ds/tokens.edn` is the single source of styles; chrome wears
roles, creations wear tones; closed vocabularies; one state channel
(`tasks/state.json` = fold of the session ledger).

## The waves (the roadmap, burst-sized)

| Wave | What gets built | Gate (exit code) |
|---|---|---|
| 0 — seed | factory records, toolchain, tokens, corpus | `clojure -M:test` 78/0 — DONE 2026-08-03 |
| 1 — kernel | gate-1 shape, gate-2 graph, eval-doc fold, repl==node==browser parity | `clojure -M:test` 275/0 + parity — DONE 2026-08-03 |
| 2 — ledger | ops/fold/undo-redo, version DAG, IndexedDB adapter, server store, EDN canon, provenance | verify.sh green — del 1/2/5/6 DONE; del 3 in progress |
| 3 — face | styles.css emit, cls helper, chrome/creation rules, workbench shell | face gate (D24 scan) |
| 4 — canvas | event table, Canvas2D projection, device frames, refusal surface, ≤100ms | p95 ≤100ms harness |
| 5 — served page | self-contained page, same evaluator, morph, golem seam | 10/10 gate-valid on held-out prompts |
| 6 — chargeable | public URL + TLS, interview front door, scan & renovate | the steel thread: create → edit → sync → deploy → live URL |
| **launch sprint** | **the fully functional demo state, 2026-08-13 (D-C13)** — Strange Ways steel thread, fork-accelerated; agent seat (chat/generation/history/credits, D-C16); history provisioned everywhere (D-C12); accountless sharing | gate per day (WAVES.md); the user's face on 08-13 |
| 7–9 (horizon) | multi-user lift (SSO/enterprise/Convex), the TS box (`valoric-typescript` port), IR 1.0 (format freeze + licenses) | recorded, not built — waves 7–9 in WAVES.md |

Every wave ends gate-green or it is not done. Stopping at any boundary yields
a whole product (the wall, D44).

**Explicitly not in this branch, by name:** signup/SSO/RBAC, multi-device
concurrent push, native shells, WebGPU, MoonBit/wasm, framework emitters
(`:react`/`:svelte`/`:vue` are registry rows until Q2 answers).

## The records (disk is the only memory)

| Record | Answers | Canonical? |
|---|---|---|
| `README.md` | What this branch is | denotation |
| `DECISIONS.md` | Who decided what, at what confidence | ledger |
| `WAVES.md` | What gets built, in what order | roadmap |
| `SPECS/01–05` | The exact contract | **yes — the contract** |
| `openspec/specs/` | The contract, as gate-able scenarios | derived from SPECS/ |
| `openspec/changes/` | What is being built right now: proposals, designs, tasks | provisioning |
| `tasks/state.json` | Where the build stands right now | **the one state channel** |
| `tasks/session.log` | What happened, in order | journal |

A line of code walks backwards: line → SPECS/ section → WAVES.md wave →
DECISIONS.md entry → `reference/`. A claim with no reachable source is a
defect.
