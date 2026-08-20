(ns valoric.kernel.gate2
  "Gate 2 — meaning (SPEC 01 §3, port of kernel/ir/Parse.hx graph phase).

  Over the gate-1-proved document in place: cells declared once, references
  resolved (cells, nodes, screens), every edge typed at both ends, at most one
  writer per slot, derived cells acyclic and typed against their expressions,
  styles applied to the kinds that bear them, actions typed against their
  cells. The first refusal in the reference's visit order is returned.

  Refusals are data: {:ok false :errors [{:gate :g2 :path [\"cells\" 2
  \"from\"] :msg \"...\"}]}, same path convention as gate 1. Passes run in the
  Haxe graph() order: cells (dup, init, type), derived cells, cycles, clock,
  edges, routers, routes, the node walk, schema version.

  What this gate does NOT prove (it prints this): behavior — the fold — which
  is eval's; host parity — repl == node == browser — which is the parity gate.
  fns the wire cannot name (sort, project, filter — readFn refuses them at
  gate 1) never reach typing here, mirroring the reference's read side."
  (:require [clojure.string :as str]))

(def expr-tags #{"lit" "cell" "field" "op" "fn"})

(defn- refuse [path msg]
  (throw (ex-info "refusal" {:gate :g2 :path path :msg msg})))

;; ── types and values (wire forms, which gate 1 proved) ─────────────────────

(defn- ty-name [t]
  (if (map? t) (get t "t") t))

(defn- sort-fields [fs]
  (sort-by #(get % "name") fs))

(defn- eq-ty [a b]
  (cond
    (and (string? a) (string? b)) (= a b)
    (and (map? a) (map? b) (= (get a "t") (get b "t")))
    (case (get a "t")
      "list" (eq-ty (get a "of") (get b "of"))
      "rec" (let [fa (sort-fields (get a "fields"))
                  fb (sort-fields (get b "fields"))]
              (and (= (count fa) (count fb))
                   (every? true?
                           (map (fn [x y] (and (= (get x "name") (get y "name"))
                                               (eq-ty (get x "ty") (get y "ty"))))
                                fa fb))))
      false)
    :else false))

(defn- ty-of-val [v]
  (cond
    (integer? v) "int"
    (string? v) "str"
    (boolean? v) "bool"
    (map? v) (case (get v "t")
               "list" {"t" "list" "of" (get v "of")}
               "rec" {"t" "rec"
                      "fields" (mapv (fn [f] {"name" (get f "k")
                                              "ty" (ty-of-val (get f "v"))})
                                     (sort-by #(get % "k") (get v "fields")))})))

;; Keys are opaque: read as bytes, never parsed, ordered or measured.
(defn- item-key [v]
  (when (and (map? v) (= (get v "t") "rec"))
    (some (fn [f] (when (and (= (get f "k") "key") (string? (get f "v")))
                    (get f "v")))
          (get v "fields"))))

(defn- check-val [v expected path]
  (when (and (map? v) (= (get v "t") "list")
             (map? expected) (= (get expected "t") "list"))
    (let [elem (get expected "of")
          items (get v "items")
          at (volatile! {})]
      (doseq [i (range (count items))]
        (let [item (nth items i)
              ip (conj path "items" i)
              it (ty-of-val item)]
          (when-not (eq-ty it elem)
            (refuse ip (str "expected " (ty-name elem) ", found " (ty-name it))))
          (let [k (item-key item)]
            (when k
              (when (contains? @at k)
                (refuse path (str "duplicate key \"" k "\" at items["
                                  (get @at k) "] and items[" i "]")))
              (vswap! at assoc k i)))
          (check-val item elem ip))))))

;; A record used as a list element carries the reserved field "key" of type
;; str: item identity is a key, never a position. Sub-types are visited in
;; serialized order, so the refusal path names the document.
(defn- check-ty [t path]
  (when (map? t)
    (case (get t "t")
      "list" (let [of (get t "of")]
               (when (and (map? of) (= (get of "t") "rec"))
                 (let [kt (some (fn [f] (when (= (get f "name") "key")
                                          (get f "ty")))
                                (get of "fields"))]
                   (when (nil? kt)
                     (refuse path "list elements are records without the reserved field \"key\""))
                   (when-not (eq-ty kt "str")
                     (refuse path (str "reserved field \"key\" is str, found "
                                       (ty-name kt))))))
               (check-ty of (conj path "of")))
      "rec" (doseq [i (range (count (sort-fields (get t "fields"))))]
              (let [f (nth (sort-fields (get t "fields")) i)]
                (check-ty (get f "ty") (conj path "fields" i "ty")))))))

(defn- field-ty [fs name]
  (some (fn [f] (when (= (get f "name") name) (get f "ty"))) fs))

(defn- elem-fields [t]
  (when (and (map? t) (= (get t "t") "list")
             (map? (get t "of")) (= (get (get t "of") "t") "rec"))
    (get (get t "of") "fields")))

(defn- field-names [fs]
  (str/join ", " (map #(str "\"" % "\"")
                      (map #(get % "name") (sort-fields fs)))))

;; ── expression typing (Ir.check, mirrored) ───────────────────────────────
(defn- a-ty [t]
  (case t
    "int" "an int"
    "str" "a str"
    "bool" "a bool"
    "list" "a list"
    "rec" "a record"))

(defn- wants [f t]
  (str f " wants " (a-ty t) " source"))

;; Returns [ok result] where result is the yielded type or the refusal text.
;; sort/project/filter have no wire word — gate 1 refuses their names — so
;; only the six wire fns are reachable; the reference's read side agrees.
(defn- check-fn [f inn]
  (case f
    "id-str" (if (eq-ty inn "str") [true "str"] [false (wants f "str")])
    "upper" (if (eq-ty inn "str") [true "str"] [false (wants f "str")])
    "show-int" (if (eq-ty inn "int") [true "str"] [false (wants f "int")])
    "show-bool" (if (eq-ty inn "bool") [true "str"] [false (wants f "bool")])
    "read-int" (if (eq-ty inn "str") [true "int"] [false (wants f "str")])
    "count" (if (= (ty-name inn) "list")
              [true "int"]
              [false "count wants a list source"])))

;; The type an expression yields. A field yields none — its type depends on
;; the enclosing repeater's element record, and gate 2 holds the cell table,
;; never the row.
(defn- expr-ty [x cell-ty path]
  (let [tag (first (filter expr-tags (keys x)))]
    (case tag
      "lit" (ty-of-val (get x "lit"))
      "cell" (let [cid (get x "cell")]
               (when-not (contains? cell-ty cid)
                 (refuse (conj path "cell") (str "no cell named \"" cid "\"")))
               (get cell-ty cid))
      "field" nil
      "op" (let [lt (expr-ty (get x "l") cell-ty (conj path "l"))
                 rt (expr-ty (get x "r") cell-ty (conj path "r"))
                 op (get x "op")]
             (cond
               (or (nil? lt) (nil? rt)) nil
               (and (= op "+") (eq-ty lt "str") (eq-ty rt "str")) "str"
               (and (= op "+") (eq-ty lt "int") (eq-ty rt "int")) "int"
               (= op "+")
               (refuse path (str "+ wants two ints or two strs, left holds "
                                 (ty-name lt) ", right holds " (ty-name rt)))
               (and (eq-ty lt "int") (eq-ty rt "int")) "int"
               :else (refuse path (str op " wants two ints, left holds "
                                       (ty-name lt) ", right holds " (ty-name rt)))))
      "fn" (let [inn (expr-ty (get x "of") cell-ty (conj path "of"))]
             (when (nil? inn) nil)
             (let [[ok t] (check-fn (get x "fn") inn)]
               (if ok t (refuse path t)))))))

;; A cell has no enclosing repeater, so a field source has nothing to scope it.
(defn- check-no-field [x path]
  (let [tag (first (filter expr-tags (keys x)))]
    (case tag
      "field" (refuse (conj path "field")
                      (str "field source \"." (get x "field")
                           "\" has no enclosing NEach"))
      "op" (do (check-no-field (get x "l") (conj path "l"))
               (check-no-field (get x "r") (conj path "r")))
      "fn" (check-no-field (get x "of") (conj path "of"))
      nil)))

;; Every cell an expression reads, in encounter order, stated once — the set
;; that decides both the topological order and the cycle refusal.
(defn- expr-cells [x]
  (let [tag (first (filter expr-tags (keys x)))]
    (case tag
      "lit" []
      "field" []
      "cell" [(get x "cell")]
      "op" (into (expr-cells (get x "l")) (expr-cells (get x "r")))
      "fn" (expr-cells (get x "of")))))

;; ── cycles among derived cells ──────────────────────────────────────────────

(defn- cell-index [id cells]
  (or (first (keep-indexed (fn [i c] (when (= (get c "id") id) i)) cells)) -1))

;; Returns the participants of the first cycle reached from a node, in
;; encounter order, closed by the node the back edge lands on. Children are
;; walked in the order the expression reads them, so the ring a document
;; names never depends on map iteration.
(defn- visit-cycle [id deps gray path]
  (let [gray (assoc gray id true)
        path (conj path id)]
    (if-let [children (get deps id)]
      (loop [cs children]
        (when (seq cs)
          (let [child (first cs)]
            (cond
              (not (contains? deps child)) (recur (rest cs))
              (contains? gray child)
              (conj (subvec path (.indexOf path child)) child)
              :else (let [ring (visit-cycle child deps gray path)]
                      (if ring ring (recur (rest cs))))))))
      nil)))

(defn- check-cycle [cells]
  (let [deps (into {}
                   (for [c cells :when (contains? c "from")]
                     [(get c "id") (expr-cells (get c "from"))]))]
    (doseq [c cells]
      (when (contains? c "from")
        (let [cid (get c "id")
              ring (visit-cycle cid deps {} [])]
          (when ring
            (refuse (conj ["cells" (cell-index cid cells)] "from")
                    (str "cell \"" cid "\" would form a cycle: "
                         (str/join " -> " ring)))))))))

;; ── slot and kind vocabulary ────────────────────────────────────────────────

(defn- slot-ty [s] "str")

(defn- owner [s]
  (case s "text" "text" "label" "button"))

(defn- owns-slot [k s]
  (case [k s]
    ["text" "text"] true
    ["button" "label"] true
    false))

(defn- kind-name [k]
  (case k
    "stack" "stack" "text" "text" "button" "button" "input" "input"
    "each" "each" "img" "img" "grid" "grid" "screen" "screen"))

;; ── the node walk ───────────────────────────────────────────────────────────

(defn- dup [n path seen]
  (let [nid (get n "id")]
    (when (contains? @seen nid)
      (refuse (conj path "id") (str "node \"" nid "\" is already declared")))
    (vswap! seen conj nid)))

(defn- check-input [n path cell-ty derived]
  (let [cid (get n "cell")]
    (when-not (contains? cell-ty cid)
      (refuse (conj path "cell") (str "no cell named \"" cid "\"")))
    (when (contains? derived cid)
      (refuse (conj path "cell")
              (str "cell \"" cid "\" is derived, inputs need an authored cell")))
    (let [held (get cell-ty cid)]
      (when-not (eq-ty held "str")
        (refuse (conj path "cell")
                (str "input binds cell \"" cid "\" which is " (ty-name held)
                     ", inputs need str"))))))

(defn- check-each-src [n path cell-ty derived]
  (let [cid (get n "src")]
    (when-not (contains? cell-ty cid)
      (refuse (conj path "src") (str "no cell named \"" cid "\"")))
    (let [held (get cell-ty cid)]
      (when-not (and (map? held) (= (get held "t") "list"))
        (refuse (conj path "src")
                (str "each source cell \"" cid "\" is " (ty-name held)
                     ", each needs a list"))))))

;; ── actions ─────────────────────────────────────────────────────────────────

(declare path-ty index-inside-each)

(defn- act-cell [a]
  (case (get a "a")
    "set" (get a "cell")
    "toggle" (if (contains? a "path") (get-in a ["path" "root"]) (get a "cell"))
    "incr" (get a "cell")
    "append" (get a "list")
    "drop" (get a "list")
    "patch" (get-in a ["path" "root"])
    "move" (get a "from")))

(defn- act-types [act path cell-ty derived]
  (let [cell (act-cell act)
        held (get cell-ty cell)]
    (when-not (contains? cell-ty cell)
      (refuse (conj path "act" "cell") (str "no cell named \"" cell "\"")))
    (when (contains? derived cell)
      (refuse (conj path "act" "cell")
              (str "cell \"" cell "\" is derived, actions need an authored cell")))
    (case (get act "a")
      "set" (do (when-not (eq-ty (ty-of-val (get act "to")) held)
                  (refuse (conj path "act" "to")
                          (str "cell \"" cell "\" is " (ty-name held)
                               ", to holds " (ty-name (ty-of-val (get act "to"))))))
                (check-val (get act "to") held (conj path "act" "to")))
      "toggle" (let [steps (if (contains? act "path")
                             (get-in act ["path" "steps"])
                             [])]
                 (if (empty? steps)
                   (when-not (eq-ty held "bool")
                     (refuse (conj path "act" "cell")
                             (str "toggle needs a bool cell, \"" cell
                                  "\" is " (ty-name held))))
                   (let [t (path-ty held steps)]
                     (cond
                       (nil? t)
                       (refuse (conj path "act" "path")
                               (str "toggle path does not resolve in cell \""
                                    cell "\""))
                       (not (eq-ty t "bool"))
                       (refuse (conj path "act" "path")
                               (str "toggle needs a bool, the path holds "
                                    (ty-name t)))))))
      "incr" (when-not (eq-ty held "int")
               (refuse (conj path "act" "cell")
                       (str "incr needs an int cell, \"" cell "\" is "
                            (ty-name held))))
      "append" (let [sid (get act "seq")]
                 (when-not (contains? cell-ty sid)
                   (refuse (conj path "act" "seq") (str "no cell named \"" sid "\"")))
                 (when-not (eq-ty (get cell-ty sid) "int")
                   (refuse (conj path "act" "seq")
                           (str "append counts keys with an int cell, \"" sid
                                "\" is " (ty-name (get cell-ty sid)))))
                 (if (elem-fields held)
                   (let [fs (elem-fields held)]
                     (doseq [i (range (count (get act "fields")))]
                       (let [f (nth (get act "fields") i)
                             fname (get f "name")]
                         (when (= fname "key")
                           (refuse (conj path "act" "fields" i "name")
                                   "the key is issued by append, never authored"))
                         (let [want (field-ty fs fname)]
                           (when (nil? want)
                             (refuse (conj path "act" "fields" i "name")
                                     (str "field \"" fname "\" is absent, the record carries "
                                          (field-names fs))))
                           (let [got (expr-ty (get f "from") cell-ty
                                              (conj path "act" "fields" i "from"))]
                             (when (and got (not (eq-ty got want)))
                               (refuse (conj path "act" "fields" i "from")
                                       (str "field \"" fname "\" is "
                                            (ty-name want) ", the operand holds "
                                            (ty-name got)))))))))
                   (if (and (map? held) (= (get held "t") "list"))
                     (refuse (conj path "act" "list")
                             (str "append builds a record, list \"" cell
                                  "\" holds " (ty-name (get held "of"))))
                     (refuse (conj path "act" "list")
                             (str "append needs a list cell, \"" cell "\" is "
                                  (ty-name held))))))
      "drop" (do (when-not (and (map? held) (= (get held "t") "list"))
                   (refuse (conj path "act" "list")
                           (str "drop needs a list cell, \"" cell "\" is "
                                (ty-name held))))
                 (let [got (expr-ty (get act "key") cell-ty
                                    (conj path "act" "key"))]
                   (when (and got (not (eq-ty got "str")))
                     (refuse (conj path "act" "key")
                             (str "drop names a row by key, the operand holds "
                                  (ty-name got))))))
      "patch" nil
      "move" (let [fc (get act "from")
                   tc (get act "to")]
               (when-not (contains? cell-ty fc)
                 (refuse (conj path "act" "from") (str "no cell named \"" fc "\"")))
               (when-not (contains? cell-ty tc)
                 (refuse (conj path "act" "to") (str "no cell named \"" tc "\"")))
               (let [fheld (get cell-ty fc)]
                 (when-not (and (map? fheld) (= (get fheld "t") "list"))
                   (refuse (conj path "act" "from")
                           (str "move needs a list source, \"" fc "\" is "
                                (ty-name fheld)))))
               (let [theld (get cell-ty tc)]
                 (when-not (and (map? theld) (= (get theld "t") "list"))
                   (refuse (conj path "act" "to")
                           (str "move needs a list destination, \"" tc "\" is "
                                (ty-name theld)))))))))

;; A key step and a row step both select an element, so they type the same;
;; only the row's identity differs, and identity is a runtime fact.
(defn- path-ty [t steps]
  (reduce (fn [cur s]
            (if (nil? cur)
              (reduced nil)
              (case (get s "k")
                "key" (if (and (map? cur) (= (get cur "t") "list"))
                        (get cur "of") nil)
                "row" (if (and (map? cur) (= (get cur "t") "list"))
                        (get cur "of") nil)
                "field" (if (and (map? cur) (= (get cur "t") "rec"))
                          (field-ty (get cur "fields") (get s "v")) nil))))
          t steps))

;; ── style applicability (gate 2: bg/pad/radius bind everywhere) ─────────────

(defn- applies [k s path]
  (when (contains? s "fg")
    (case k
      "stack" (refuse (conj path "style" "fg")
                      "a stack bears no type; fg belongs to text-bearing nodes (text, button, input)")
      "each" (refuse (conj path "style" "fg")
                     "a repeater bears no type; fg belongs to text-bearing nodes (text, button, input)")
      "grid" (refuse (conj path "style" "fg")
                     "a grid bears no type; fg belongs to text-bearing nodes (text, button, input)")
      "img" (refuse (conj path "style" "fg")
                    "an image bears no type; fg belongs to text-bearing nodes (text, button, input)")
      "screen" (refuse (conj path "style" "fg")
                       "a router bears no type; fg belongs to text-bearing nodes (text, button, input)")
      nil))
  (when (contains? s "motion")
    (case k
      "stack" (refuse (conj path "style" "motion")
                      "a stack has no state flips; motion belongs to interactive nodes (button, input)")
      "text" (refuse (conj path "style" "motion")
                     "a text node has no state flips; motion belongs to interactive nodes (button, input)")
      "each" (refuse (conj path "style" "motion")
                     "a repeater has no state flips; motion belongs to interactive nodes (button, input)")
      "grid" (refuse (conj path "style" "motion")
                     "a grid has no state flips; motion belongs to interactive nodes (button, input)")
      "img" (refuse (conj path "style" "motion")
                    "an image has no state flips; motion belongs to interactive nodes (button, input)")
      "screen" (refuse (conj path "style" "motion")
                       "a router has no state flips; motion belongs to interactive nodes (button, input)")
      nil))
  (when (contains? s "step")
    (case k
      "stack" (refuse (conj path "style" "step")
                      "a stack bears no type; steps belong to text-bearing nodes (text, button, input)")
      "each" (refuse (conj path "style" "step")
                     "a repeater bears no type; steps belong to text-bearing nodes (text, button, input)")
      "grid" (refuse (conj path "style" "step")
                     "a grid bears no type; steps belong to text-bearing nodes (text, button, input)")
      "img" (refuse (conj path "style" "step")
                    "an image bears no type; steps belong to text-bearing nodes (text, button, input)")
      "screen" (refuse (conj path "style" "step")
                       "a router bears no type; steps belong to text-bearing nodes (text, button, input)")
      nil)))

;; ── the tree walk ───────────────────────────────────────────────────────────

(declare check-entry)

(defn- check-kids [n path seen cell-ty derived]
  (doseq [i (range (count (get n "kids")))]
    (check-entry (nth (get n "kids") i) (conj path "kids" i) seen cell-ty derived)))

;; Per kind, keys are visited in canonical order: act before id on a button,
;; cell before id on an input, id before kids on a stack.
(defn- check-node [n path seen cell-ty derived]
  (let [k (get n "k")]
    (case k
      "stack" (do (dup n path seen) (check-kids n path seen cell-ty derived))
      "text" (dup n path seen)
      "button" (do (act-types (get n "act") path cell-ty derived)
                   (dup n path seen))
      "input" (do (check-input n path cell-ty derived) (dup n path seen))
      "each" (do (check-each-src n path cell-ty derived)
                 (dup n path seen)
                 (check-kids n path seen cell-ty derived))
      "img" (do (when (= (get n "alt") "")
                  (refuse (conj path "alt")
                          (str "image \"" (get n "id")
                               "\" has no alt; an image carries a description")))
                (dup n path seen))
      "grid" (do (dup n path seen) (check-kids n path seen cell-ty derived))
      "screen" (do (dup n path seen) (check-kids n path seen cell-ty derived)))
    (when (contains? n "style")
      (applies k (get n "style") path))))

(defn- check-entry [e path seen cell-ty derived]
  (let [eid (get e "id")]
    (when (contains? @seen eid)
      (refuse (conj path "id") (str "node \"" eid "\" is already declared")))
    (vswap! seen conj eid)
    (let [k (get e "k")]
      (case k
        "stack" (check-kids e path seen cell-ty derived)
        "text" nil
        "button" (act-types (get e "act") path cell-ty derived)
        "input" (check-input e path cell-ty derived)
        "each" (do (check-each-src e path cell-ty derived)
                   (check-kids e path seen cell-ty derived))
        "img" (when (= (get e "alt") "")
                (refuse (conj path "alt")
                        (str "image \"" eid
                             "\" has no alt; an image carries a description")))
        "grid" (check-kids e path seen cell-ty derived)
        "screen" (check-kids e path seen cell-ty derived))
      (when (contains? e "style")
        (applies k (get e "style") path)))))

;; ── routers and routes ──────────────────────────────────────────────────────

;; Every router in the document, with the ids of its screens. A router is
;; refused inside another router and inside a repeater: both would make the
;; screen shown a function of something other than the router's own cell.
(defn- walk-routers [k path path-str out in-router in-each]
  (case (get k "k")
    "screen" (do (when in-router
                   (refuse path "a router cannot stand inside another router"))
                 (when in-each
                   (refuse path "a router cannot stand inside a repeater"))
                 (vswap! out conj {:at (get k "at")
                                   :path path
                                   :path-str path-str
                                   :kids (set (map #(get % "id") (get k "kids")))})
                 (doseq [i (range (count (get k "kids")))]
                   (walk-routers (nth (get k "kids") i) (conj path "kids" i)
                                 (str path-str ".kids[" i "]")
                                 out true in-each)))
    "each" (doseq [i (range (count (get k "kids")))]
             (walk-routers (nth (get k "kids") i) (conj path "kids" i)
                           (str path-str ".kids[" i "]")
                           out in-router true))
    "stack" (doseq [i (range (count (get k "kids")))]
              (walk-routers (nth (get k "kids") i) (conj path "kids" i)
                            (str path-str ".kids[" i "]")
                            out in-router in-each))
    "grid" (doseq [i (range (count (get k "kids")))]
             (walk-routers (nth (get k "kids") i) (conj path "kids" i)
                           (str path-str ".kids[" i "]")
                           out in-router in-each))
    nil))

;; A link is an ASet carrying a literal, so a link that leads nowhere is
;; decided here: no runtime branch for an unknown screen exists.
(defn- routes [k path rs]
  (case (get k "k")
    "button" (when (= (get-in k ["act" "a"]) "set")
               (let [cell (get-in k ["act" "cell"])]
                 (doseq [r rs]
                   (when (= (:at r) cell)
                     (let [to (get-in k ["act" "to"])]
                       (cond
                         (and (string? to) (contains? (:kids r) to)) nil
                          (string? to)
                          (refuse (conj path "act" "to")
                                  (str "no screen named \"" to "\" on router \""
                                       (:path-str r) "\""))
                         :else
                         (refuse (conj path "act" "to")
                                 (str "a screen is named by a str, cell \""
                                      cell "\" was set to "
                                      (ty-name (ty-of-val to))))))))))
    "stack" (doseq [i (range (count (get k "kids")))]
              (routes (nth (get k "kids") i) (conj path "kids" i) rs))
    "each" (doseq [i (range (count (get k "kids")))]
             (routes (nth (get k "kids") i) (conj path "kids" i) rs))
    "grid" (doseq [i (range (count (get k "kids")))]
             (routes (nth (get k "kids") i) (conj path "kids" i) rs))
    "screen" (doseq [i (range (count (get k "kids")))]
               (routes (nth (get k "kids") i) (conj path "kids" i) rs))
    nil))

;; ── node indexes (edges need them; first occurrence wins) ──────────────────

(defn- index [n kinds]
  (when-not (contains? @kinds (get n "id"))
    (vswap! kinds assoc (get n "id") (get n "k")))
  (case (get n "k")
    ("stack" "each" "grid" "screen")
    (doseq [kid (get n "kids")] (index kid kinds))
    nil))

(defn- index-inside-each-entry [e in-each inside]
  (when inside (vswap! in-each assoc (get e "id") true))
  (index-inside-each e in-each inside))

(defn- index-inside-each [n in-each inside]
  (case (get n "k")
    "stack" (doseq [kid (get n "kids")]
              (index-inside-each-entry kid in-each inside))
    "each" (doseq [kid (get n "kids")]
             (index-inside-each-entry kid in-each true))
    "grid" (doseq [kid (get n "kids")]
             (index-inside-each-entry kid in-each inside))
    "screen" (doseq [kid (get n "kids")]
               (index-inside-each-entry kid in-each inside))
    nil))

;; ── edges ───────────────────────────────────────────────────────────────────

(defn- edges [es cell-ty kinds in-each]
  (let [writer (volatile! {})]
    (doseq [i (range (count es))]
      (let [e (nth es i)
            p ["edges" i]
            dst (get e "dst")]
        (when-not (contains? kinds dst)
          (refuse (conj p "dst") (str "no node named \"" dst "\"")))
        (let [src (get e "src")]
          (if (str/starts-with? src ".")
            (when-not (contains? in-each dst)
              (refuse (conj p "src")
                      (str "field source \"" src "\" has no enclosing NEach")))
            (do (when-not (contains? cell-ty src)
                  (refuse (conj p "src") (str "no cell named \"" src "\"")))
                (let [held (get cell-ty src)
                      f (get e "fn")
                      [ok t] (check-fn f held)]
                  (when-not ok
                    (refuse (conj p "fn")
                            (str t ", cell \"" src "\" holds " (ty-name held))))
                  (when-not (eq-ty t (slot-ty (get e "slot")))
                    (refuse (conj p "slot")
                            (str f " yields " (ty-name t) ", slot "
                                 (get e "slot") " wants " (ty-name (slot-ty (get e "slot"))))))))))
        (let [k (get kinds dst)]
          (when-not (owns-slot k (get e "slot"))
            (refuse (conj p "slot")
                    (str "slot " (get e "slot") " belongs to a "
                         (owner (get e "slot")) " node, node \"" dst
                         "\" has kind " (kind-name k)))))
        (let [seat (str dst "\t" (get e "slot"))]
          (when (contains? @writer seat)
            (refuse p (str "slot " (get e "slot") " of node \"" dst
                           "\" already has a writer")))
          (vswap! writer assoc seat true))))))

;; ── the gate ────────────────────────────────────────────────────────────────

(defn- graph [doc]
  (let [cells (get doc "cells")
        cell-ty (volatile! {})]
    ;; cells: declared once, init typed, declared types well-formed
    (doseq [i (range (count cells))]
      (let [c (nth cells i)
            cid (get c "id")]
        (when (contains? @cell-ty cid)
          (refuse (conj ["cells" i] "id")
                  (str "cell \"" cid "\" is already declared")))
        (when (contains? c "init")
          (let [init (get c "init")]
            (when-not (eq-ty (ty-of-val init) (get c "ty"))
              (refuse (conj ["cells" i] "init")
                      (str "cell \"" cid "\" is " (ty-name (get c "ty"))
                           ", init holds " (ty-name (ty-of-val init)))))
            (check-val init (get c "ty") (conj ["cells" i] "init"))))
        (check-ty (get c "ty") (conj ["cells" i] "ty"))
        (vswap! cell-ty assoc cid (get c "ty"))))
    ;; derived cells: typed against their expressions, and indexed for the
    ;; walk, so actions and inputs can refuse to write to them
    (let [derived (volatile! {})]
      (doseq [i (range (count cells))]
        (let [c (nth cells i)]
          (when (contains? c "from")
            (let [cid (get c "id")]
              (vswap! derived assoc cid true)
              (check-no-field (get c "from") (conj ["cells" i] "from"))
              (let [got (expr-ty (get c "from") @cell-ty
                                 (conj ["cells" i] "from"))]
                (when (and got (not (eq-ty got (get c "ty"))))
                  (refuse (conj ["cells" i] "from")
                          (str "cell \"" cid "\" is " (ty-name (get c "ty"))
                               ", expression yields " (ty-name got)))))))))
      ;; cycles: a derived cell that reaches itself would never settle
      (check-cycle cells)
      ;; the clock is a cell reference; only an int cell can hold elapsed ms
      (when (contains? doc "clock")
        (let [cid (get doc "clock")]
          (when-not (contains? @cell-ty cid)
            (refuse ["clock"] (str "no cell named \"" cid "\"")))
          (let [held (get @cell-ty cid)]
            (when-not (eq-ty held "int")
              (refuse ["clock"]
                      (str "cell \"" cid "\" is " (ty-name held)
                           ", the clock wants int"))))))
      ;; edges: typed at both ends, at most one writer per slot
      (let [kinds (volatile! {})
            in-each (volatile! {})]
        (index (get doc "root") kinds)
        (index-inside-each (get doc "root") in-each false)
        (edges (get doc "edges") @cell-ty @kinds @in-each)
        ;; routers: no nesting, every router opens on a screen of its own
        (let [out (volatile! [])]
          (walk-routers (get doc "root") ["root"] "root" out false false)
          (doseq [r @out]
            (let [init (some (fn [c] (when (= (get c "id") (:at r))
                                       (get c "init")))
                             cells)]
              (cond
                (and (string? init) (contains? (:kids r) init)) nil
                (string? init)
                (refuse (conj (:path r) "at")
                        (str "cell \"" (:at r) "\" opens on \"" init
                             "\", which is not a screen of this router"))
                :else
                (refuse (conj (:path r) "at")
                        (str "cell \"" (:at r)
                             "\" must open on a screen of this router")))))
          ;; routes: a link that leads nowhere is decided here
          (routes (get doc "root") ["root"] @out))
        ;; the node walk: dup ids, per-kind typing, style applicability
        (let [seen (volatile! #{})]
          (check-node (get doc "root") ["root"] seen @cell-ty @derived))
        ;; schema version
        (let [v (get doc "v")]
          (when-not (= v 0)
            (refuse ["v"] (str "schema version must be 0, found " v))))
        doc))))

(defn check
  "Gate 2 — meaning. Over the gate-1-proved document; returns
  {:ok true :doc doc} or {:ok false :errors [{:gate :g2 :path [...] :msg ...}]}.
  The first refusal in the reference's visit order is returned."
  [doc]
  #?(:clj
     (try
       (graph doc)
       {:ok true :doc doc}
       (catch clojure.lang.ExceptionInfo e
         (if (:path (ex-data e))
           {:ok false :errors [(select-keys (ex-data e) [:gate :path :msg])]}
           (throw e))))
     :cljs
     (try
       (graph doc)
       {:ok true :doc doc}
       (catch ExceptionInfo e
         (if (:path (ex-data e))
           {:ok false :errors [(select-keys (ex-data e) [:gate :path :msg])]}
           (throw e))))))
