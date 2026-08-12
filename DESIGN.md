# Valoric UI Contract

This local contract overrides generic design guidance. Read-only reference
sources are `/Users/s3nik/Desktop/valoric/mockups/valoric-ds.css` and
`/Users/s3nik/Desktop/valoric-typescript/ts/workspace/{shell.ts,shell.css}`.

## Identity

Valoric is a creation workspace, not an administration dashboard. The user
sees a project, its creation stage, and the next meaningful action. The visual
language is industrial, quiet, exact, and tool-like: restrained surfaces,
hairline boundaries, compact controls, and typography that carries hierarchy.

Prompt-to-creation work is a first-class path for V0/Lovable-shaped customers:
the golem entry point is visible in the workspace and is never buried behind a
settings screen.

## Shell Anatomy

Every workbench page uses this spatial model:

- compact top toolbar for project identity, perspective, document context, and
  utility actions;
- persistent rail for Design, Logic, Motion, and Publish, collapsing to icons
  only at the token-defined narrow mode;
- dominant central creation stage, inside a selected device frame on Design;
- docked Layers or Palette and Inspector or Context panels;
- timeline/status strip keeping history, gate state, and save state available;
- visible prompt/golem entry point.

This anatomy is a layout contract. A page may change panel contents, but not the
spatial grammar without a decision and a new face gate.

## Visual Rules

- Light paper is the default; dark is a complete token-backed mode.
- Chrome is monochrome first. Blue means grammar, amber golem, green alive, and
  red refusal only.
- Sans is for interface text, mono for metadata and EDN, serif only for
  creation display moments.
- Use the 8u spacing lattice and token-backed workbench dimensions.
- Use hairline borders, small radii, and restrained token-backed elevation.
- Refuse gradients, glow, decorative illustration, saturated chrome, and
  purple/slate dashboard palettes.
- A component has three to five meaningful visual parts. Split larger pieces
  into named projections or panels.
- Controls have visible labels or accessible names and tested hover, focus,
  active, and refusal states.
- The creation stage gets visual priority; chrome must not compete through
  oversized headings, ornament, or redundant cards.

## Closed Vocabulary

Approved primitive roles are `button`, `input`, `segmented-control`, `chip`,
`card`, `panel-header`, `brick`, `node`, `port`, `timeline`, and
`device-frame`. New visual primitives require a token and a spec scenario.

## Gates

The face gate mechanically proves shell anatomy, token-only geometry, closed
primitive vocabulary, prompt visibility, accessible names, and absence of
forbidden visual properties. A screenshot is evidence for the user's face
review, never a substitute for these source gates.
