# Launch Sprint — design notes

## The spine (D-C13)

One vertical slice: the Strange Ways steel thread. Every demo day lands on the
same document:

```
load project → direct-manipulate (canvas) → chat-morph (agent) → credits → serve URL → accountless share
```

Waves 3–6 compress onto this spine; the forks carry the UI weight so inference
goes to stitching:

| Fork | Mode | Carries |
|---|---|---|
| Penpot (CLJS, MPL-2.0) | vendored CLJS | shell panels, rail, camera/zoom math, selection overlays |
| Onlook (TS, Apache-2.0) | ported interaction model | click-to-edit, prompt-bar → patch, live overlay |
| motion.dev (JS, MIT) | js-interop behind the seam | the animation backend (canon 5: IR never names it) |
| GSAP + Origami | vocabulary sources | easing curve names → typed motion token candidates |
| IR / ledger / gates | ours, no fork | the thesis |

## The ingestion ladder (D-C19, brownfield covered)

The demo's ideal state: greenfield *and* brownfield — bring in any codebase,
process it, renovate it. The browser is the ingest machine: load → snapshot
DOM + computed styles + behavior → fold to IR.

| Tier | Input | Launch-real? | Mechanism |
|---|---|---|---|
| 0 | static sites in git | **yes (08-12)** | elements → node kinds, CSS → token classes, git history → provenance chain (commit = version, DAG matches repo) |
| 1 | CSS frameworks, jQuery-era | no | framework classes → token mapping; imperative → declarative replanning |
| 2 | SPAs with client state | no | instrument (load + scripted clicks) → state snapshots → cells/edges |
| 2 | data-dense apps (editors, sheets) | no | the fold's keystroke granularity already fits; derived cells model recompute |
| 2 | canvas/WebGL, server monoliths | no | honest refusal with a teaching moment (the Haxe wasm seat later; the box covers shape, never internals) |

The refusal surface is the ladder's boundary: what the IR cannot express gets
a teaching moment, never a lie.

## The agent seat (D-C16, SPEC 05 §6)

The chat sidepanel is a projection of the golem event stream — same fold, no
second state channel. Credits: one credit per proposal that passes both gates;
refused never bills; the meter is chrome, refuses at zero; the credit ledger is
itself a fold. The proposal timeline is the history pane: prompt → diff → gate
trace → accept/reject, scrubbable.

```clojure
;; the loop as data (SPEC 05 §2 + §6)
{:golem/propose  {…}}   ;; costs a credit on accept-eligible pass, not on propose
{:golem/repair   n≤2}   ;; kintsugi visible in the DAG
{:golem/accept   op}    ;; lands, undoable like any op
{:golem/reject   _}     ;; dismissed, nothing lands
{:golem/refuse   err}   ;; never billable, reason path-qualified
```

## Accountless sharing (demo multi-user)

A creation is a URL + a role token (view/edit). The server store (Wave 2 del 4)
serves the ledger tail; a second visitor with the URL folds the same state. No
signup anywhere in the demo (D96 refusals hold; D-C16 lifts them post-launch).

## Notifier canon (D-C11)

Every notifier (refusal banner, credit meter, gate trace, save confirmation)
fires only from a typed trigger in the event table; one rule, plain language,
≤100ms, reversible. The workbench dogfoods the canon before creations do
(canon 9). Motion tokens come from Origami's closed set (trigger/driver/
transition/state) — a token exists only when a gate test proves the class.

## The face (design language, D-C20)

The workbench chrome is **monochrome first** — ink/paper only; color appears
only where a semantic demands it (blue grammar, amber golem, green alive, red
refusal). **Light and dark are both first-class themes**: a theme is a ramp
swap under the same semantic roles; `ds/tokens.edn` is the single source and
gains a dark ramp set derived by test (canon 2 — never hand-copied).

The aesthetic is **industrial precision**: hairline borders (1px), tight
scale, mono metadata everywhere, exact measurements, no decoration — the
Valoric mockup DS (`mockups/valoric-ds.css` in the Haxe branch) is the closest
reference. Penpot contributes shell mechanics only (panels, rail, camera
math), never its visual style. Refused by name: gradients, glow shadows,
saturated chrome, slate/violet developer-dashboard palettes, decorative
illustration. iA Writer restraint is the law: quiet chrome, typography
carries the interface, whitespace is a feature. The workbench renders itself
in emitted classes (`cls`), so the chrome is the first dogfood of the DS.

### Reference-fidelity lock (D-C21)

The face is the verified creation-editor anatomy, not a generic dashboard. The
read-only sources are `valoric/mockups/valoric-ds.css` and
`valoric-typescript/ts/workspace/shell.ts` / `shell.css`; the local contract is
`DESIGN.md`. The shell therefore has a compact top toolbar, perspective rail,
dominant device-framed stage, docked Layers/Palette and Inspector/Context
panels, timeline/status strip, and visible prompt/golem entry point. The named
primitive vocabulary is closed and the face gate proves it mechanically.

## Budget shape

Eight demo days, each ending gate-green (WAVES.md table). The teacher day
(08-06) is this change; the student days dispatch from `tasks.md`, one task per
day, each with a gate script. Auto-provision at the ceiling applies as always.
