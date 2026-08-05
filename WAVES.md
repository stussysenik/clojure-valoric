# Waves — the burst-sized roadmap

Burst law (the Haxe branch's empirical law 5): work happens in 1–3 day
ferocious bursts; milestones must be burst-sized. Verified rate from history:
~1,200–1,300 correct LOC/day — Clojure's density (data literals, no
ceremony) projects ~15–25% under the Haxe estimate, which the garden math
(D43) books as margin, not as scope to spend.

Every wave ends gate-green or it is not done. `[x]` = verified-and-wired,
never merely written. Gates print what they did not prove.

## Wave 0 — the seed (day 1)

| Task | Gate |
|---|---|
| [x] deps.edn + shadow-cljs skeleton; `valoric.kernel` + `valoric.ds` namespaces | `clojure -M:test` green (78/0, 2026-08-03) |
| [x] `tokens.edn` — verbatim port of `valoric/ds/tokens.json` | `ds-test/tokens-edn-is-a-faithful-port` |
| [x] scale sets derived from tokens | `ds-test/scale-sets-equal-token-keys` + `spec-sets-match-derived` |
| [x] corpus fixtures — `valoric/kernel/corpus/` ported to EDN | `corpus-test/corpus-fidelity` + `corpus-loads-and-prints-identically` (24 fixtures, byte-stable round-trip) |

## Wave 1 — the kernel (days 1–3)

| Task | Gate |
|---|---|
| [x] gate-1 shape spec + path-qualified errors | corpus 100% round-trip, byte-identical; all 21 documents pass shape (lang/ bundles excluded — parity NONDOC); refusals path-qualified at exact wire spots with teaching moments; `clojure -M:test` 154/0 (2026-08-03) |
| [x] gate-2 graph type-check (incl. D73 dead-app fixtures) | 4 negative fixtures refused, reasons path-qualified; all 21 corpus documents pass both gates unchanged; `clojure -M:test` 275/0 (2026-08-03) |
| [x] `eval-doc` fold + step budget + `:now` | corpus behavioral parity vs Haxe `kernel/tests/` tables |
| [x] parity: repl == node == browser | corpus state hashes identical on all three hosts |

**Wave 1 is the whole thesis, headless.** Nothing is shown; everything is
proved. This is the `kernel` change in Clojure's shape.

## Wave 2 — the ledger (days 3–5)

| Task | Gate |
|---|---|
| `valoric.ledger` — ops, fold, undo/redo | replay determinism |
| version DAG — branch/merge/remix pointer | 3-branch merge scenario == hand-fold |
| IndexedDB adapter (CLJS) | reload in headless Chromium, state identical |
| server store (ring/reitit, port of Go contract) | push/clone round-trip, loopback-bound |

## Wave 3 — the face (days 5–7)

| Task | Gate |
|---|---|
| `valoric.ds/emit` — tokens → Tachyons-scale `styles.css` | generated CSS golden-verified; class↔token 1:1 |
| `cls` helper + closed class set | off-scale literal / unknown class = lint fail |
| chrome/creation namespace rules | no display steps in chrome, no roles in creations |
| workbench shell — rails, panels, tabs as an IR doc | **the face gate**: D24 scan test on a screenshot |

This wave is SPEC 04 — the question "how would the styles look" answered in
code. The workbench renders itself in emitted classes before any canvas
exists.

## Wave 4 — the canvas (days 7–10)

| Task | Gate |
|---|---|
| event table + dispatch (no listener bodies) | grep gate: every DOM event resolves through the table |
| canvas projection (Canvas2D backend) | corpus renders; camera equation test (anchored zoom) |
| device frames + Resolve page model | 3 modes render; rail switch loses no state |
| refusal surface | refused op: reason shown, ledger untouched |
| `HarnessEdit` port — p95 ≤100ms | 500 scripted edits, p95 ≤100ms in headless Chromium |

## Wave 5 — the served page (days 10–13)

| Task | Gate |
|---|---|
| `emit/html` — self-contained served page, one URL | byte-verified self-contained document |
| runtime in the page — same evaluator file as the workbench | workbench == page parity |
| `morph` — second prompt, live state survives | M9 spine property: edit → state survives → replay |
| golem seam — provider registry, repair loop, scorecard | 10/10 gate-valid on held-out prompts |

## Wave 6 — the chargeable thing (days 13–15)

The first billed engagement, per the Haxe branch's act-one law: a hosted
client site through `blueredandpurple.world`. Wave 6 is what the client sees:

| Task | Gate |
|---|---|
| public URL + TLS + a process that survives reboot | the steel thread: create → edit → sync → deploy → live URL |
| the interview front door (minimal — the golem in the face) | one session: "I need a website" → running page |
| scan & renovate (content, not code) | Strange Ways Comics fixture: content in, IR out, dead plugins refused by name |

**Explicitly not in this branch, by name:** signup/SSO/RBAC (D96's refusals —
the operator model holds), multi-device concurrent push, native shells,
WebGPU, MoonBit/wasm, the framework emitters (`:react`/`:svelte`/`:vue` stay
registry rows with empty implementations until Q2 answers).

## The wall

After wave 6, whatever is displayed is ready (D44): stopping at any wave
boundary yields a whole product, just a smaller one. The two-day wall binds
as parallel night-run agent-days — each wave's tasks are self-contained on
disk, dispatchable to any model, any provider, with the gates as the loss
function (D93).
