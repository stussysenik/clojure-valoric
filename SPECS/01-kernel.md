# SPEC 01 — kernel

The brain that proves. Ported from `valoric/kernel/` (Haxe) to Clojure, with
the shape changes the language earns. Nothing here invents new algebra — the
Haxe IR is the reference; this spec re-expresses it in EDN and data functions.

## 1. Representation: the IR is EDN data

The Haxe IR (`Ir.hx`) becomes plain EDN. Tagged keywords replace enum
constructors; maps replace `@:structInit` classes. The grammar:

```clojure
;; app = one creation
{:v 1                                  ;; ir version (closed: int, the reference's 0.1 is not this branch's)
 :id #uuid "…"                         ;; genesis id — the ledger's root key
 :root {:id :r1 :k :col :style {:gap 1}}
 :cells [{:id :count :ty :int :init 0}
         {:id :n :ty :int :init 0 :from [:x+ :count 1]}]
 :edges [{:id :e1 :src :r1 :ev :press :dst :count}]
 :clock :c1}                           ;; optional — time as a value (clock change)
```

Closed sets, enforced by the type layer:

```clojure
(def node-kinds #{:col :row :txt :btn :input :each :img :grid :screens})
(def action-data #{:set :show :hide :goto :press :nav})
(def types #{:str :int :bool :float})
(def prop-names #{:gap :pad :w :h :align :justify :bg :color :radius
                  :stroke :shadow :motion :font :weight :measure
                  :track :wrap :hide :pos …})   ;; the closed lexicon, D53
```

**Law**: a keyword outside these sets is not expressible — there is no open
union, no escape hatch, no `:other`. The vocabulary is the grammar.

## 2. Scale as data (port of `kernel/scale/Scale.hx`)

The enums become sets + lookup tables over `ds/tokens.edn`:

```clojure
(def ink-tones #{:ik30 :ik50 :ik70 :ik100})      ;; members == keys in tokens.edn
(def paper-tones #{:pa0 :pa10 :pa20 :pa30 :pa40 :pa50})
(def blue-tones #{:bl10 :bl20 :bl40 :bl60 :bl70 :bl80})
(def amber-tones #{:am10 :am20 :am40 :am60 :am70})
(def green-tones #{:gr10 :gr20 :gr60 :gr70})
(def red-tones #{:rd10 :rd40 :rd60 :rd70})
(def color-roles #{:surface-desk :surface-raised :text-primary :text-secondary
                   :text-muted :grammar :grammar-soft :grammar-border
                   :golem :golem-soft :alive :alive-soft
                   :refusal :refusal-soft :focus :hairline})
(def type-steps #{:ts-m2 :ts-m1 :ts0 :ts1 :ts2 :ts3 :ts4 :ts5 :ts6 :ts7
                  :ts-mono-m2 :ts-mono-m1 :ts-mono0})
(def radius #{:r-s :r-m :r-l :r-full})
(def motion #{:mo-fast :mo-base :mo-slow :mo-ease})
(def stroke #{:sk-hair :sk-thin :sk-thick})
```

**Law**: a tone that the design system lacks does not exist. `tokens.edn` is
the single source; the sets above are derived from it by a test, never
hand-copied (the "one source" law, canon 2).

Two vocabularies over one token file, kept apart by namespace, not prose:

- **chrome** (`valoric.chrome.*`) wears `color-roles` only — a chrome paint
  that is not a role is a lint failure (the chrome-neutrality law).
- **creations** wear tones (`:ik100`, `:pa20`, `:bl60` …).

Type register split, same as `Scale.hx`: `ts0…ts4` is the chrome register;
`ts5…ts7` is the display register a document sets a hero line in. Chrome
namespaces referencing a display step do not compile.

## 3. Gates — the two that make the product honest

Both gates are pure functions. Both print what they did not prove.

### Gate 1 — schema parse (`gate-1/shape`)

A `clojure.spec` (or malli, chosen at D-C8 implementation) schema over the
wire shape: every node has the required keys, kinds and types are in the
closed sets, edges reference existing ids, positions are on the closed size
scale. Failing a node yields a **path-qualified** error:

```clojure
{:ok false
 :errors [{:path [:cells 3 :style :gap] :msg "gap 11 is off the 8u scale — legal: 0 1 2 3 4 6 8"}]}
```

Errors are data and print `at <path>: <msg>` — the Haxe `CanonicalError` shape.

### Gate 2 — graph type-check (`gate-2/graph`)

Meaning, not shape: an edge's `:src`/`:dst` seat types match the action data
(`:press` needs a button-ish node; `:set` needs a cell of a type the value can
adopt; a `:from` expression's operands type-check — `:x+` over ints only, the
`read-int`/`show-int` pair is the only str↔int seam). The D73 lesson is a test:
**a document that passes both gates must be evaluable** — the tip-calculator
dead-app is a corpus fixture, and the graph gate refuses it.

## 4. The evaluator — a pure fold

```clojure
(defn eval-doc [doc events budget] …)   ;; fold: ledger events -> state
(defn press [doc cell-evt] …)           ;; one interaction, pure
(defn step [state now] …)               ;; clock cells advance with typed :now
```

- Headless: zero DOM, zero renderer knowledge — the REPL is the only surface
  it needs (D77).
- **Step budget** (D78): every evaluation carries a budget; exhausting it is a
  path-qualified refusal, never a hang. Same ledger + same budget + same
  `:now` ⇒ same result, determinism held at the law's sharpest point.
- **Reactive evaluation**: cells are computed topologically; a derived cell
  (`:from`) is never written to the ledger — `state = fold(ledger)` recomputes
  it from sources it already folded (the D76 parity finding, preserved).
- `:now` is an explicit typed input (the clock change) — never a wall-clock
  leak inside the fold.

## 5. Morph — the second prompt without discarding work

`kernel/eval/Morph.hx` ports as: `(morph doc proposed-events)` — a morph is a
proposal of ledger events facing the same two gates. Accepted morphs append to
the ledger; refused morphs return the refusal, path-qualified, as data. No
silent repair: the kintsugi is visible in the version DAG.

## 6. Parity gates (the D1 replacement)

The Haxe branch proves `cpp == js` byte parity. A web product has three hosts
with no compiler between them — the honest purity gate is:

```
repl == node == browser     eval-doc on the same ledger yields identical state
```

Gate: run the full corpus (`kernel/corpus/*.edn`) under all three hosts,
compare state hashes. The corpus is the Haxe `kernel/corpus/` content ported
verbatim to EDN — same documents, same expected behavior, plus the D73/D76
findings as negative fixtures (dead apps that must be refused).

A second parity column: **the served page and the workbench run the same
evaluator file** — no copy, no fork. If the page grows a second evaluator, the
gate fails and the seat has failed (D89's cost stated in this branch's terms).

## 7. Emit — the outbound half

`valoric.kernel.emit` is one interface, one registry, an exhaustive walk over
the closed kinds:

```clojure
(def emit-registry {:html   emit/html    ;; the served page (Site.hx seat)
                    :react  emit/react   ;; registry entry, D88
                    :svelte emit/svelte
                    :vue    emit/vue})
```

**Law**: `emit` matches exhaustively — a node kind with no emit branch is a
compile-time error via a deftest over the kind set, not a runtime default
(the D100 "compile error, not template gap" property, in Clojure's shape).
First target is `:html` (the served page — the revenue object); the framework
emitters are registry entries sequenced after the steel thread, per Q2.

## 8. Deliverables & gates

| # | Deliverable | Gate |
|---|---|---|
| 1 | `tokens.edn` + derived scale sets | scale sets == keys of tokens.edn, by test |
| 2 | IR spec (gate 1) + path-qualified errors | corpus 100% round-trip `read-string → print-str` byte-identical |
| 3 | Graph gate (gate 2) | corpus + 4 dead-app negative fixtures refused, reasons path-qualified |
| 4 | `eval-doc` fold + budget | corpus behavioral parity vs the Haxe reference tables in `kernel/tests/` |
| 5 | parity: repl == node == browser | corpus state hashes identical under all three hosts |
| 6 | `emit/html` | served page self-contained (one URL), byte-verified |
| 7 | `morph` | live-state-surviving edit round-trip (the M9 spine property) |
