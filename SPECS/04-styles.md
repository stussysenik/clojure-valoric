# SPEC 04 — styles: Tachyons, as the face of a web product

The user's D2 lean, promoted to law in this branch: **Tachyons-scale atomic
classes**, emitted from the same token file the Haxe branch already owns. The
Haxe canon survives intact: CSS is an emission surface of the typed scale,
never an authoring surface. Nothing here is hand-written CSS — every class
below is generated from `ds/tokens.edn` (the verbatim content of
`valoric/ds/tokens.json`), and a class that does not exist in the generated
stylesheet does not exist at all.

## 1. The pipeline

```
ds/tokens.edn ──► valoric.ds/emit ──► styles.css     (generated, gate-verified)
     │                    │
     └──► scale sets ─────┘──► clj-kondo rules        (off-scale literal = lint fail)
```

- `tokens.edn` is the single source of truth (canon 2). The scale sets in
  SPEC 01 are derived from it by test; the CSS is emitted from it by a pure
  function; both must agree or the face gate fails.
- The generated `styles.css` is a build artifact — checked in only as
  golden evidence, never edited.
- In view code, classes come from one helper that accepts only the closed
  class set:

```clojure
(cls :pa2 :bg-paper-0 :c-ink-100 :br-m :elev-1 :fw5)   ;; typed, greppable
```

A literal like `"margin-left: 11px"` or `:style {:padding "11px"}` is a
clj-kondo violation: **off-scale literals are unrepresentable** (canon 20),
same as the Haxe branch's `verify_ds.sh`.

## 1a. Reference-fidelity face contract

The emitted vocabulary SHALL implement `DESIGN.md` and the verified reference
files `valoric/mockups/valoric-ds.css` and
`valoric-typescript/ts/workspace/shell.css`. The face is a compact creation
editor, not a generic dashboard. The emitter and lint gate SHALL cover:

- toolbar, perspective rail, dominant stage, docked panels, timeline/status,
  and prompt/golem entry point;
- the named primitive roles: button, input, segmented control, chip, card,
  panel header, brick, node, port, timeline, and device frame;
- token-backed shell dimensions: rail, toolbar, dock, gutters, rows, status
  strip, and device frames; no view-local width or height literals;
- light and dark ramps with identical semantic roles and the four crayon
  meanings; no unassigned accent color.

The face lint SHALL refuse dashboard patterns (a card grid replacing the stage,
hidden prompt entry, unexplained icon-only controls, or a new primitive role),
raw CSS properties in view code, and forbidden visual properties named by
`DESIGN.md`.

**Scenario: shell classes are reference-shaped**

- **WHEN** the shell is emitted
- **THEN** its class set covers the closed anatomy and primitive roles, maps
  1:1 to tokens, and contains no invented dashboard surface

**Scenario: prompt is a first-class control**

- **WHEN** a creation is ready for editing
- **THEN** the prompt/golem entry point is visible, labeled, token-styled, and
  reachable without opening a settings panel

**Scenario: forbidden decoration**

- **WHEN** a view or generated stylesheet is checked
- **THEN** gradients, glow shadows, saturated chrome, purple/slate dashboard
  palettes, decorative illustration, raw hex literals, and off-scale geometry
  fail the gate

## 2. The spacing algebra — the 8u grid, named

Tachyons spaces by 4s; Valoric spaces by its own closed set from tokens.edn.
Class = name of the step, value = token:

| Class | Value | Token | Use |
|---|---|---|---|
| `pa0` `ph0` `pv0` `mt0` `mr0` `mb0` `ml0` | 0 | — | none |
| `pa1` … | 2px | `space.micro` | hairlines, caret offsets |
| `pa2` … | 4px | `space.inline` | inline gaps, icon padding |
| `pa3` … | 8px | `space.unit` / `within-group` | the grid unit — controls, cell padding |
| `pa4` … | 12px | `space.group-pad` | panel interiors, cards |
| `pa5` … | 16px | `space.between-groups` | group separation, list rows |
| `pa6` … | 32px | `space.between-sections` | section breaks, modals |
| `pa7` … | 64px | `space.page` | page gutters, hero padding |

Directional variants (`mt3`, `ph5`, `pb4`…) exist for every step. There is no
step 8 (`space` has no 128px token) — a design that needs 128px is a design
that needs a new token, decided at the token file, not in a view.

Layout: `flx-row` `flx-col` (flex), `items-center`, `items-start`, `items-end`,
`justify-center`, `justify-between`, `justify-start`, `justify-end`,
`wrap`, `flex-1`, `gap-3` (gap reuses the spacing steps). No floats, no
absolute positioning outside the canvas backend — layout is a closed algebra
too (canon 11: tiling, not stacking).

## 3. Type — the register split, as classes

From `type.scale` in tokens.edn (sizes, weights per step):

| Class | Token | Sizes (px / lh) | Register |
|---|---|---|---|
| `t0` | `type.scale.0` | 13/20 · 400 | chrome — body |
| `t1` | `.1` | 12/16 · 500 | chrome — labels, nav |
| `t2` | `.2` | 14/20 · 600 | chrome — titles, buttons |
| `t3` | `.3` | 18/24 · 600 | chrome — panel headers |
| `t4` | `.4` | 24/32 · 600 | chrome — section titles |
| `d1` | `.5` | 32/40 · 600 | display — hero |
| `d2` | `.6` | 48/56 · 600 | display — page title |
| `d3` | `.7` | 72/76 · 600 | display — editorial |
| `tm1` | `.mono0` | 12/20 · 400 | mono — the document, code |
| `tm2` | `mono_1` | 10/16 · 400 | mono — console, refusals |
| `tm3` | `mono_2` | 9/12 · 400 | mono — status bar |

The **chrome-neutrality law is a lint rule**: `d1…d3` and `tm3` are refused in
`valoric.chrome.*` namespaces (the Haxe `TypeStep` register split). A creation
may wear any step; the chrome wears the chrome register only.

Weights: `fw4` `fw5` `fw6` `fw7` `fw9` (book 400 → black 900, from
`weight`). Measure: `m-narrow` (34rem), `m-text` (44rem), `m-wide` (64rem).
Tracking: `tr-tight` `tr-wide`. Serif (identity — Instrument Serif):
`f-serif` for the display register's editorial moments, refused in chrome.

## 4. Color — roles for chrome, tones for creations

One token file, two vocabularies (the `Scale.hx` law, as classes):

**Chrome wears roles** (`semantic.*`):

| Class | Token |
|---|---|
| `c-primary` `c-secondary` `c-muted` | `text-primary/secondary/muted` |
| `bg-desk` | `surface-desk` (the workbench's paper-20 desk) |
| `bg-raised` | `surface-raised` (paper-0 panels) |
| `c-grammar` `bg-grammar-soft` `b-grammar` | `grammar`, `grammar-soft`, `grammar-border` |
| `c-golem` `bg-golem-soft` | `golem`, `golem-soft` (the amber proposer) |
| `c-alive` `bg-alive-soft` | `alive`, `alive-soft` (green — running, saved) |
| `c-refusal` `bg-refusal-soft` | `refusal`, `refusal-soft` (red — the courteous no) |
| `b-focus` | `focus` (the focus ring, the only `:focus-visible` rule) |

**Creations wear tones** (`ink` / `paper` / `blue` / `amber` / `green` / `red`
ramps):

```
c-ink-100  c-ink-70  c-ink-50  c-ink-30     bg-paper-0 … bg-paper-50
c-blue-60  bg-blue-10  c-amber-60  bg-amber-10
c-green-60 bg-green-10  c-red-60  bg-red-10
```

Every member of a ramp exists as a class, and only members: a tone the token
file lacks cannot be written (the class helper refuses it). `#000` and `#fff`
do not exist — paper-0 and ink-100 are the ends (the DESIGN.md tint law,
already true of the tokens).

**Dark mode is a ramp swap**: the token file owns a derived dark ramp, and the
emitter scopes the same semantic class vocabulary to that ramp. Light and dark
share roles and class names; only token values change. The dark values are
derived and test-verified, never hand-copied into view code.

## 5. Shape, elevation, hairline

| Class | Token |
|---|---|
| `br-s` `br-m` `br-l` `br-full` | `radius.s/m/l/full` (2/4/6/999px) |
| `elev-1` `elev-2` `elev-3` | `elevation.1/2/3` (the three shadow steps) |
| `elev-hard` | `elevation.hard` (the brutalist 4px offset — the Valoric mark) |
| `hl` | `hairline.w` (1px paper-40 top/bottom border for grouped rows) |
| `sk-thin` `sk-thick` | `stroke.thin/thick` (2/6px — borders, dividers, selection) |

## 6. Motion — classes for chrome only, tokens for creations

The user's worry — "Clojure has no good animation library" — is answered by
the canon, not by a library: **motion is a typed token in the IR, interpreted
by the runtime backend, never a CSS string**. Two surfaces, strictly
separated:

- **Chrome motion** (panels, toggles, hovers): convenience classes emitted
  from `motion.*` — `m-fast` (80ms), `m-base` (150ms), `m-slow` (240ms) with
  the single `motion.ease` curve — compiled to `transition-duration`, because
  chrome is the tool, not the product.
- **Creation motion** (the app the user builds): an IR property
  `{:motion {:ease :spring :dur 300}}` on a node, folded by the runtime into
  a Web Animations API call or a rAF-stepped value in the Canvas2D backend.
  **No creation motion may be expressed as a class or a CSS transition
  string** — that is the Haxe `Emit` law as a lint rule, and it is what keeps
  the backend swappable (canon 13) and the animation library question moot.

## 7. What it looks like — the workbench shell and a creation

The workbench shell (a creation itself, canon 10), hiccup:

```clojure
[:div.wb {:class (cls :flex :flx-col :bg-desk :h-100vh)}
  [:header {:class (cls :flex :items-center :justify-between :h-40 :px-3 :bg-raised :hl)}
    [:h1 {:class (cls :t3 :c-primary :fw6)} "Valoric"]
    [:div {:class (cls :flex :items-center :gap-2)}
      [:span {:class (cls :t1 :c-muted)} "design"]
      [:button {:class (cls :t2 :c-grammar :bg-grammar-soft :br-m :px-3 :py-1 :m-fast)}
        "Propose"]]]
  [:main {:class (cls :flex :flex-1 :flx-row)}
    [:nav {:class (cls :w-240 :bg-raised :hl :flx-col :pv-3)}
      (for [p [:graph :props :history]]
        [:button {:class (cls :t1 :c-secondary :pa-2 :br-m)} (name p)])]
    [:section {:class (cls :flex-1 :bg-desk)}
      [:div.canvas {:class (cls :h-100vh)}]]]]
```

A creation — the restaurant fixture wearing tones:

```clojure
[:div {:class (cls :flx-col :m-text :mx-auto :pv-7 :gap-5)}
  [:h1 {:class (cls :d2 :f-serif :c-ink-100)} "Kin No Tori"]
  [:p  {:class (cls :t3 :c-ink-70 :m-narrow)} "Ramen bar · Greensboro"]
  [:div {:class (cls :flx-row :gap-3)}
    [:button {:class (cls :bg-ink-100 :c-paper-0 :br-m :px-4 :py-3 :t2 :fw6)}
      "Book a table"]            ;; tone-on-tone: ink on paper-0, reversed
    [:button {:class (cls :b-grammar :c-grammar :br-m :px-4 :py-3 :t2)}
      "Menu"]]]
```

Every class in both samples is a generated name; every token behind it lives
in `tokens.edn`. The sgrep law (D53) holds by construction: `grep c-golem`
returns the class and every use, nothing else.

## 8. Deliverables & gates

| # | Deliverable | Gate |
|---|---|---|
| 1 | `tokens.edn` (verbatim port) + scale sets derived | sets == token keys by test |
| 2 | `valoric.ds/emit` — tokens → styles.css | generated CSS golden-verified; every class maps to a token |
| 3 | `cls` helper with closed class set | off-scale literal / unknown class = compile+lint failure |
| 4 | chrome vs creation namespace rules | no `d*`/`tm3` in chrome; no role class in a creation |
| 5 | workbench shell in classes | face gate: scan test (alignment, spacing, hierarchy, D24) |
| 6 | creation styling path (tone classes) | corpus fixtures render; motion stays IR-only (grep gate: no CSS transition in runtime namespaces) |
