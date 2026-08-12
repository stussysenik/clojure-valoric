# SPEC 03 — the workbench (CLJS UI)

Where the app is seen and touched. Ported from `valoric/ui/` (Haxe), shaped by
what CLJS gives: hiccup views, one atom, data-driven commands. The workbench
is a creation (canon 10) — the shell is an IR document rendered by the same
projections as user creations.

## 1. State shape — one atom, one law

```clojure
(defonce app (atom {:ledger {} :selection #{:r1} :camera {:pan [0 0] :zoom 1}
                    :mode :design :panel {:left :graph :right :props}
                    :credits 25 :notifiers []}))
```

The single law: **the ledger is the only truth-bearing state**; everything
else (`:selection`, `:camera`, `:mode`, `:panel`, `:credits`, `:notifiers`)
is session chrome — D35's camera lesson: chrome is session state, never
document state. Views are pure functions of `(fold (:ledger @app))` plus the
chrome. The product is a Smalltalk image (D-C12): the whole application
state is this atom; nothing load-bearing lives outside it.

No re-frame, no effects system — the Haxe `run(cmd)` registry (D90's event
table) is the whole architecture:

## 1a. Shell fidelity — the editor, not a dashboard

The workbench SHALL follow `DESIGN.md` and the verified reference anatomy in
`valoric/mockups/valoric-ds.css` and
`valoric-typescript/ts/workspace/shell.ts`:

- a compact top toolbar for project identity, perspective and utility actions;
- a persistent Design / Logic / Motion / Publish rail;
- a dominant creation stage with a token-backed device frame;
- docked Layers or Palette and Inspector or Context panels;
- a timeline/status strip that keeps history and gate state in the current page;
- a visible prompt/golem entry point for prompt-to-creation customers.

The stage is the visual priority. The shell SHALL NOT be a generic dashboard:
no card-grid home page, redundant marketing cards, decorative hero, or hidden
primary prompt flow. Panel contents may vary by perspective, but the spatial
grammar and named primitives are closed. Every control SHALL have a visible
label or accessible name and tested hover, focus, active, and refusal states.

**Scenario: reference shell anatomy**

- **WHEN** the workbench renders in any perspective
- **THEN** the toolbar, rail, dominant stage, docked panels, status/history
  strip, and prompt entry point are present or explicitly collapsed by a
  labeled control; the face gate rejects invented shell anatomy

**Scenario: creation-first hierarchy**

- **WHEN** a user opens a creation
- **THEN** the creation stage occupies the dominant region and the next prompt
  or direct-manipulation action is visible without navigating a dashboard

**Scenario: closed visual primitive set**

- **WHEN** view code introduces a visual primitive
- **THEN** it is one of `button`, `input`, `segmented-control`, `chip`, `card`,
  `panel-header`, `brick`, `node`, `port`, `timeline`, or `device-frame`, or
  the face gate refuses it until vocabulary and tokens are extended

## 2. The event table — input → command → op (D90 as data)

```clojure
(def commands
  {:canvas/pointer-down  canvas/pick-and-select
   :canvas/drag          canvas/translate-drag
   :edit/prop-change     ops/set-node-prop
   :edit/key-delete      ops/delete-node
   :view/zoom-in         camera/zoom-at
   :view/fit             camera/fit
   :history/undo         ledger/undo
   :history/branch       ledger/branch
   :golem/propose        golem/propose
   :run/press            runtime/press})

;; dispatch is data, nothing else:
(defn dispatch! [cmd evt]
  (let [op (command op-for cmd evt)]      ;; 1. translate to a typed op
    (when-some [err (gate-1/shape op)]    ;; 2. gate it
      (swap! app assoc :refusal {:path (:path err) :msg (:msg err)}))
    (swap! app update-in [:ledger :events] conj op)  ;; 3. append, never mutate
    (when-let [proj (on-op cmd)] (proj (fold @app)))))
```

**Law**: there are no anonymous listener bodies — every interaction resolves
through the table to a typed op. 31 listener sites against 5 DOM event types
(Haxe's measured shape) become one table. A refused op sets `:refusal` (the
courteous refusal surface — visible, quiet, with the reason, canon 12) and
**never touches the ledger**.

## 3. Projections — canvas, text, run

One document, three views (canon 12). Each projection is a pure function
`(project doc state) → view-data`; each renders through its backend:

| Projection | View-data | Backend |
|---|---|---|
| Canvas | scene graph (nodes with rects, edges) | Canvas2D (the `BkCanvas2d` seat) |
| Text | the EDN document as text | `<pre>` + syntax colors |
| Run | the live app (fold + events) | DOM (the served runtime, same evaluator) |
| Graph | the logic graph (cells/edges) | DOM/SVG |
| Props | selected node's properties | DOM forms |

The stage draws through one swappable backend behind one interface —
`BackendKind` stays closed: `#{:canvas2d}` now, `:webgpu` a registry entry
under D55, never a branch. The render tree and the accessibility tree are
both projections (canon 13) — a11y is not an overlay, it is another read.

**Law**: projections never mutate. They read the fold; edits go through the
event table. A projection that writes is a bug the gate catches (no `set!`
outside `valoric.dom` primitives, clj-kondo rule).

## 4. The canvas — camera and the 100ms law

The D35 lesson is in the Haxe branch's `place` change; here it is day one:
the camera is chrome state, anchored zoom is an equation (the scene point
under the pointer is invariant), and the frame is a per-mille int in a closed
range — `:zoom 1000` = 100%, legal values `[250 … 2000]`, byte-stable.

- Direct manipulation ≤100ms: the port of `ui/HarnessEdit.hx` — scripted
  pointer, timed from committing input to the frame that submitted the
  result, in headless Chromium. The Haxe branch measured p95 4.3ms (23×
  margin); this branch's gate is the same bound, because Clojure's
  persistent-structure churn is the one real risk and it must be measured,
  not assumed (D45: honest only while measured).
- Device frames (D24): phone/tablet/desktop presets from `tokens.edn`
  workbench section (`:frame` keys) — the Resolve page model: bottom rail
  switches purpose-built layouts, side panels collapse via labeled toggles.

## 5. Live development — the REPL is the instrument

The Haxe branch needs `haxe -D editharness` and a release build to measure;
CLJS gives figwheel/shadow-cljs hot reload and a REPL connected to the
running workbench. The D77 instrument law becomes free: the workbench IS a
REPL session. The timing pane, the ledger inspector, the refusal log — each
is a projection, open in a panel, live.

**Law**: the workbench must be drivable from the REPL — every command in the
event table is a function, callable at a prompt. If a state can only be
reached by clicking, the table is incomplete.

**History is provisioned, not a feature (D-C12).** Every pane carries a
timeline: the ledger inspector, the golem panel, the refusal log — each is a
projection of the event stream, openable beside the thing it describes.
Time travel is the default interaction: scrub the timeline, the workbench
re-folds to that state (undo = invert + drop, already ledger law); any pane
can be replayed without leaving it. The workbench's own history is the
demo's first artifact of the product's history (canon 9).

## 8. Microinteractions — the feedback canon (D-C11)

The O'Reilly canon (trigger / rule / feedback / loop) is the design law; the
Origami vocabulary (trigger / driver / transition / state) is its token set.
Every microinteraction in the workbench — chrome or creation — is expressible
as typed motion tokens (canon 5), interpreted by the backend, never a CSS
transition string.

- **Trigger** — the typed op (SPEC 03 §2): nothing animates without one.
- **Driver** — a closed curve name (GSAP/Origami easing vocabularies are
  *sources* for token candidates, never loaded code; motion.dev is reachable
  js-interop behind the same seam, D-C7).
- **Transition** — state A → state B with a typed duration/curve pair.
- **State** — the fold; every transition lands on a real folded state, never
  an intermediate mutation.

**System notifiers** (refusal banner, credit meter, gate trace, save
confirmation) are feedback surfaces under the same canon: one rule per
notifier, plain-language reason, ≤100ms response, reversible action. A
notifier that fires without a typed trigger behind it is a bug the event
table grep gate catches.

## 6. Chrome

- The shell (panels, tabs, rails) is an IR document (canon 10), rendered by
  the same projections — the workbench dogfoods its own product.
- Tiling, not stacking: regions dock to edges on the 8u grid (canon 11);
  keyboard-navigable, no free-form overlap.
- Identity kept from the face: Instrument Serif display register, warm paper,
  the golem in amber, refusals in plain language.
- Styles: **SPEC 04** — every class a creation or the chrome wears is an
  emitted Tachyons-scale class; no raw CSS strings in view code.

## 7. Deliverables & gates

| # | Deliverable | Gate |
|---|---|---|
| 1 | shell — rails, panels, tabs as IR doc | workbench renders itself; scan test (alignment, spacing, hierarchy in a screenshot, D24) |
| 2 | event table + dispatch | every DOM event resolves to an op; no listener bodies outside the table (grep gate) |
| 3 | canvas projection (Canvas2D) | render corpus; p95 ≤100ms harness; camera equation test (zoom-at invariance) |
| 4 | text + run projections | edit text → canvas reflects (same doc); run executes (same evaluator) |
| 5 | device frames + Resolve page model | 3 modes render; rail switches layout without state loss |
| 6 | refusal surface | refused op shows reason, ledger untouched, gate-asserted |
| 7 | REPL drive | scripted session: 10 commands via REPL, states identical to click-drive |
| 8 | history panes (D-C12) | timeline beside ledger/golem/refusal panes; scrub re-folds, pane replay, no state loss (gate-asserted) |
| 9 | notifier canon (D-C11) | every notifier has a typed trigger; ≤100ms; refusal + credits surfaces live in the demo |
