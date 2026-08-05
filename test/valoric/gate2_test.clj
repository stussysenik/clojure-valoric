(ns valoric.gate2-test
  "Wave 1, gate 2 — meaning (SPEC 01 §3, port of kernel/ir/Parse.hx graph
  phase). Over the gate-1-proved document in place: cells declared once, init
  payloads typed, declared types well-formed, derived cells typed and acyclic,
  the clock an int cell reference, edges typed at both ends with one writer
  per slot, routers without nesting that open on a screen of their own, links
  that lead somewhere, per-node typing, actions typed against their cells,
  schema version 0. The corpus gate: every document in kernel/corpus (lang/
  excluded) passes both gates; the dead-app gate: the four fixtures in
  kernel/neg pass gate 1 but are refused here, reasons path-qualified — the
  D73 tip-calculator, the D76 derived cycle, a router opening nowhere, and a
  payload that cannot adopt its cell's type."
  (:require [clojure.test :refer [deftest is]]
            [clojure.edn :as edn]
            [clojure.java.io :as io]
            [clojure.string :as str]
            [valoric.kernel.gate1 :as g1]
            [valoric.kernel.gate2 :as g2]))

(defn err
  "The first refusal of a document."
  [doc]
  (first (:errors (g2/check doc))))

(defn refuses-at
  "True when the document's first refusal is exactly path+msg."
  [doc path msg]
  (= {:gate :g2 :path path :msg msg} (err doc)))

(def rec-ty
  {"t" "rec"
   "fields" [{"name" "key" "ty" "str"}
             {"name" "done" "ty" "bool"}]})

(def rec-init
  {"t" "rec" "fields" [{"k" "key" "v" "i0"} {"k" "done" "v" false}]})

(def base-cells
  [{"id" "n" "ty" "int" "init" 0}
   {"id" "s" "ty" "str" "init" ""}
   {"id" "ok" "ty" "bool" "init" true}
   {"id" "items" "ty" {"t" "list" "of" rec-ty}
    "init" {"t" "list" "of" rec-ty "items" [rec-init]}}
   {"id" "ints" "ty" {"t" "list" "of" "int"}
    "init" {"t" "list" "of" "int" "items" [1]}}])

(def base-root
  {"id" "r" "k" "stack" "dir" "h" "gap" "within-group"
   "kids" [{"id" "t" "pos" "a0" "k" "text" "content" "x"}]})

(defn base-doc [& {:keys [root cells edges clock]
                   :or {root base-root cells base-cells edges []}}]
  (cond-> {"v" 0 "cells" cells "edges" edges "root" root}
    clock (assoc "clock" clock)))

(defn corpus-docs
  "Every .edn under kernel/corpus except lang/ locale bundles."
  []
  (->> (file-seq (io/file "kernel/corpus"))
       (filter #(.isFile %))
       (filter #(str/ends-with? (.getName %) ".edn"))
       (remove #(str/includes? (.getPath %) "/lang/"))))

(defn neg-docs
  "Every .edn under kernel/neg — the dead-app fixtures."
  []
  (->> (file-seq (io/file "kernel/neg"))
       (filter #(.isFile %))
       (filter #(str/ends-with? (.getName %) ".edn"))
       (sort-by #(.getName %))))

(defn refuses-at-g1
  "True when gate 1 (not gate 2) is the one that refuses the document."
  [doc]
  (not (:ok (g1/shape doc))))

(defn passes-g1
  [doc]
  (let [r (g1/shape doc)]
    (and (:ok r) (= doc (:doc r)))))

(defn txt [id content]
  {"id" id "pos" "a0" "k" "text" "content" content})

;; ── the corpus gate ─────────────────────────────────────────────────────────

(deftest graph-accepts-the-corpus
  (is (seq (corpus-docs)) "the corpus is not empty")
  (doseq [f (corpus-docs)]
    (let [doc (edn/read-string (slurp f))
          r (g2/check doc)]
      (is (:ok r) (str (.getName f) ": " (pr-str (:errors r))))
      (is (= doc (:doc r)) (str (.getName f) " returns the document unchanged")))))

;; ── the dead-app gate (D73/D76 findings as negative fixtures) ───────────────

(deftest graph-refuses-the-dead-apps
  (is (= ["cycle.edn" "router-dead.edn" "tip-dead.edn" "val-dead.edn"]
         (map #(.getName %) (neg-docs)))
      "the four dead-app fixtures")
  (doseq [f (neg-docs)]
    (let [doc (edn/read-string (slurp f))]
      (is (passes-g1 doc) (str (.getName f) " passes gate 1 — shape is not the death"))
      (is (not (:ok (g2/check doc)))
          (str (.getName f) " is refused by gate 2 — a dead app is not a document")))))

(deftest the-tip-calculator-dead-app-is-the-d73-lesson
  (let [doc (edn/read-string (slurp "kernel/neg/tip-dead.edn"))]
    (is (refuses-at doc
                    ["cells" 2 "from" "l"]
                    "* wants two ints, left holds int, right holds str")
        "rate is a str the composition reads as an int: the document parses but
        can never compute — a document that passes both gates must be evaluable")))

(deftest the-derived-cycle-is-refused-by-name
  (let [doc (edn/read-string (slurp "kernel/neg/cycle.edn"))]
    (is (refuses-at doc
                    ["cells" 0 "from"]
                    "cell \"a\" would form a cycle: a -> b -> a"))))

(deftest a-router-that-opens-nowhere-is-refused
  (let [doc (edn/read-string (slurp "kernel/neg/router-dead.edn"))]
    (is (refuses-at doc
                    ["root" "at"]
                    "cell \"at\" opens on \"home\", which is not a screen of this router"))))

(deftest a-payload-that-cannot-adopt-its-cell-is-refused
  (let [doc (edn/read-string (slurp "kernel/neg/val-dead.edn"))]
    (is (refuses-at doc
                    ["cells" 0 "init"]
                    "cell \"count\" is int, init holds str"))))

;; ── cells: declared once, init typed, types well-formed ────────────────────

(deftest graph-refuses-duplicate-cells
  (is (refuses-at (assoc (base-doc) "cells"
                         [{"id" "t" "ty" "int" "init" 0}
                          {"id" "t" "ty" "int" "init" 1}])
                  ["cells" 1 "id"]
                  "cell \"t\" is already declared")))

(deftest graph-refuses-mistyped-list-items
  (is (refuses-at (assoc (base-doc) "cells"
                         [{"id" "a" "ty" {"t" "list" "of" "int"}
                           "init" {"t" "list" "of" "int" "items" [1 "x"]}}])
                  ["cells" 0 "init" "items" 1]
                  "expected int, found str")))

(deftest graph-refuses-duplicate-keys
  (is (refuses-at (assoc (base-doc) "cells"
                         [{"id" "a" "ty" {"t" "list" "of" rec-ty}
                           "init" {"t" "list" "of" rec-ty "items"
                                   [rec-init
                                    {"t" "rec"
                                     "fields" [{"k" "key" "v" "i0"}
                                               {"k" "done" "v" true}]}]}}])
                  ["cells" 0 "init"]
                  "duplicate key \"i0\" at items[0] and items[1]")))

(deftest graph-refuses-lists-without-the-reserved-key
  (is (refuses-at (assoc (base-doc) "cells"
                         [{"id" "a" "ty" {"t" "list" "of"
                                          {"t" "rec" "fields"
                                           [{"name" "x" "ty" "int"}]}}
                           "init" {"t" "list" "of"
                                   {"t" "rec" "fields"
                                    [{"name" "x" "ty" "int"}]}
                                   "items" []}}])
                  ["cells" 0 "ty"]
                  "list elements are records without the reserved field \"key\"")))

(deftest graph-refuses-a-wrongly-typed-reserved-key
  (is (refuses-at (assoc (base-doc) "cells"
                         [{"id" "a" "ty" {"t" "list" "of"
                                          {"t" "rec" "fields"
                                           [{"name" "key" "ty" "int"}]}}
                           "init" {"t" "list" "of"
                                   {"t" "rec" "fields"
                                    [{"name" "key" "ty" "int"}]}
                                   "items" []}}])
                  ["cells" 0 "ty"]
                  "reserved field \"key\" is str, found int")))

;; ── derived cells: typed against their expressions ─────────────────────────

(deftest graph-refuses-a-derived-expression-of-the-wrong-type
  (is (refuses-at (assoc (base-doc) "cells"
                         [{"id" "s" "ty" "str" "init" ""}
                          {"id" "x" "ty" "int" "from" {"cell" "s"}}])
                  ["cells" 1 "from"]
                  "cell \"x\" is int, expression yields str")))

(deftest graph-refuses-a-derived-cell-that-reads-no-cell
  (is (refuses-at (assoc (base-doc) "cells"
                         [{"id" "x" "ty" "str" "from" {"cell" "zzz"}}])
                  ["cells" 0 "from" "cell"]
                  "no cell named \"zzz\"")))

(deftest graph-refuses-a-field-source-inside-a-cell
  (is (refuses-at (assoc (base-doc) "cells"
                         [{"id" "x" "ty" "str" "from" {"field" "n"}}])
                  ["cells" 0 "from" "field"]
                  "field source \".n\" has no enclosing NEach")))

(deftest graph-refuses-a-mixed-binary
  (is (refuses-at (assoc (base-doc) "cells"
                         [{"id" "x" "ty" "int"
                           "from" {"op" "+" "l" {"lit" 1} "r" {"lit" "a"}}}])
                  ["cells" 0 "from"]
                  "+ wants two ints or two strs, left holds int, right holds str")))

(deftest graph-refuses-an-ill-typed-fn
  (is (refuses-at (assoc (base-doc) "cells"
                         [{"id" "n" "ty" "int" "init" 0}
                          {"id" "x" "ty" "int"
                           "from" {"fn" "read-int" "of" {"cell" "n"}}}])
                  ["cells" 1 "from"]
                  "read-int wants a str source"))
  (is (refuses-at (assoc (base-doc) "cells"
                         [{"id" "s" "ty" "str" "init" ""}
                          {"id" "x" "ty" "int"
                           "from" {"fn" "count" "of" {"cell" "s"}}}])
                  ["cells" 1 "from"]
                  "count wants a list source")))

;; ── the clock ───────────────────────────────────────────────────────────────

(deftest graph-refuses-a-clock-that-is-not-an-int-cell
  (is (refuses-at (base-doc :clock "tic")
                  ["clock"]
                  "no cell named \"tic\""))
  (is (refuses-at (base-doc :clock "s")
                  ["clock"]
                  "cell \"s\" is str, the clock wants int")))

;; ── edges: typed at both ends, one writer per slot ─────────────────────────

(deftest graph-refuses-an-edge-to-no-node
  (is (refuses-at (base-doc :edges
                            [{"dst" "zzz" "fn" "id-str" "slot" "text" "src" "s"}])
                  ["edges" 0 "dst"]
                  "no node named \"zzz\"")))

(deftest graph-refuses-an-edge-from-no-cell
  (is (refuses-at (base-doc :edges
                            [{"dst" "t" "fn" "id-str" "slot" "text" "src" "zzz"}])
                  ["edges" 0 "src"]
                  "no cell named \"zzz\"")))

(deftest graph-refuses-an-edge-whose-fn-rejects-its-source
  (is (refuses-at (base-doc :edges
                            [{"dst" "t" "fn" "read-int" "slot" "text" "src" "n"}])
                  ["edges" 0 "fn"]
                  "read-int wants a str source, cell \"n\" holds int")))

(deftest graph-refuses-an-edge-whose-output-does-not-fit-its-slot
  (is (refuses-at (base-doc :edges
                            [{"dst" "t" "fn" "count" "slot" "text" "src" "items"}])
                  ["edges" 0 "slot"]
                  "count yields int, slot text wants str")))

(deftest graph-refuses-a-field-source-outside-a-repeater
  (is (refuses-at (base-doc :edges
                            [{"dst" "t" "fn" "id-str" "slot" "text" "src" ".name"}])
                  ["edges" 0 "src"]
                  "field source \".name\" has no enclosing NEach")))

(deftest graph-refuses-a-slot-the-kind-does-not-own
  (let [root (assoc base-root "kids"
                    [(txt "t" "x")
                     {"id" "b" "pos" "a0" "k" "button" "label" "go"
                      "act" {"a" "incr" "cell" "n"}}])]
    (is (refuses-at (base-doc :root root
                              :edges [{"dst" "b" "fn" "show-int"
                                       "slot" "text" "src" "n"}])
                    ["edges" 0 "slot"]
                    "slot text belongs to a text node, node \"b\" has kind button"))))

(deftest graph-refuses-a-second-writer-on-a-slot
  (is (refuses-at (base-doc :edges
                            [{"dst" "t" "fn" "show-int" "slot" "text" "src" "n"}
                             {"dst" "t" "fn" "id-str" "slot" "text" "src" "s"}])
                  ["edges" 1]
                  "slot text of node \"t\" already has a writer")))

;; ── routers: no nesting, a screen to open on ────────────────────────────────

(defn screen-root [& {:keys [at kids]
                      :or {at "at" kids [(txt "s1" "hi")]}}]
  (assoc {"id" "r" "k" "screen" "at" at} "kids" kids))

(def router-cells
  [{"id" "at" "ty" "str" "init" "s1"}])

(deftest graph-refuses-a-router-inside-a-router
  (let [root (screen-root
              :kids [(txt "s1" "a")
                     (screen-root :kids [(txt "s2" "b")])])]
    (is (refuses-at (base-doc :root root :cells router-cells)
                    ["root" "kids" 1]
                    "a router cannot stand inside another router"))))

(deftest graph-refuses-a-router-inside-a-repeater
  (let [root (assoc base-root "kids"
                    [{"id" "e" "pos" "a0" "k" "each" "src" "items"
                      "kids" [(screen-root :kids [(txt "s2" "b")])]}])]
    (is (refuses-at (base-doc :root root :cells router-cells)
                    ["root" "kids" 0 "kids" 0]
                    "a router cannot stand inside a repeater"))))

(deftest graph-refuses-a-router-cell-that-must-open-nowhere
  (let [cells (vec (concat [{"id" "s" "ty" "str" "init" ""}]
                           [(assoc router-cells 0
                                   {"id" "at" "ty" "str" "from" {"cell" "s"}})]))]
    (is (refuses-at (base-doc :root (screen-root) :cells cells)
                    ["root" "at"]
                    "cell \"at\" must open on a screen of this router"))))

(deftest graph-admits-a-router-that-opens-on-a-screen
  (is (:ok (g2/check (base-doc :root (screen-root) :cells router-cells)))
      "a router whose cell names one of its screens is a document"))

;; ── routes: a link that leads somewhere ─────────────────────────────────────

(deftest graph-refuses-a-link-to-no-screen
  (let [root (screen-root
              :kids [(txt "s1" "hi")
                     {"id" "go" "pos" "aG" "k" "button" "label" "go"
                      "act" {"a" "set" "cell" "at" "to" "nope"}}])]
    (is (refuses-at (base-doc :root root :cells router-cells)
                    ["root" "kids" 1 "act" "to"]
                    "no screen named \"nope\" on router \"root\""))))

(deftest graph-refuses-a-link-set-to-a-non-str
  (let [root (screen-root
              :kids [(txt "s1" "hi")
                     {"id" "go" "pos" "aG" "k" "button" "label" "go"
                      "act" {"a" "set" "cell" "at" "to" 5}}])]
    (is (refuses-at (base-doc :root root :cells router-cells)
                    ["root" "kids" 1 "act" "to"]
                    "a screen is named by a str, cell \"at\" was set to int"))))

;; ── the node walk ───────────────────────────────────────────────────────────

(deftest graph-refuses-duplicate-node-ids
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [(txt "t" "a") (txt "t" "b")]))
                  ["root" "kids" 1 "id"]
                  "node \"t\" is already declared")))

(deftest graph-refuses-a-child-reusing-the-root-id
  (is (refuses-at (base-doc :root
                            (assoc base-root "id" "t" "kids" [(txt "t" "a")]))
                  ["root" "kids" 0 "id"]
                  "node \"t\" is already declared")))

(deftest graph-refuses-an-input-that-reads-no-cell
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [{"id" "i" "pos" "a0" "k" "input"
                                     "cell" "zzz" "placeholder" "p"}]))
                  ["root" "kids" 0 "cell"]
                  "no cell named \"zzz\"")))

(deftest graph-refuses-an-input-on-a-derived-cell
  (let [cells (conj base-cells {"id" "x" "ty" "str" "from" {"cell" "s"}})
        root (assoc base-root "kids"
                    [{"id" "i" "pos" "a0" "k" "input"
                      "cell" "x" "placeholder" "p"}])]
    (is (refuses-at (base-doc :root root :cells cells)
                    ["root" "kids" 0 "cell"]
                    "cell \"x\" is derived, inputs need an authored cell"))))

(deftest graph-refuses-an-input-on-a-non-str-cell
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [{"id" "i" "pos" "a0" "k" "input"
                                     "cell" "n" "placeholder" "p"}]))
                  ["root" "kids" 0 "cell"]
                  "input binds cell \"n\" which is int, inputs need str")))

(deftest graph-refuses-an-each-on-no-cell
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [{"id" "e" "pos" "a0" "k" "each"
                                     "src" "zzz" "kids" []}]))
                  ["root" "kids" 0 "src"]
                  "no cell named \"zzz\"")))

(deftest graph-refuses-an-each-on-a-non-list-cell
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [{"id" "e" "pos" "a0" "k" "each"
                                     "src" "n" "kids" []}]))
                  ["root" "kids" 0 "src"]
                  "each source cell \"n\" is int, each needs a list")))

(deftest graph-refuses-an-image-without-a-description
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [{"id" "p" "pos" "a0" "k" "img"
                                     "src" "logo" "alt" ""}]))
                  ["root" "kids" 0 "alt"]
                  "image \"p\" has no alt; an image carries a description")))

;; ── style applicability ─────────────────────────────────────────────────────

(deftest graph-refuses-fg-on-kinds-that-bear-no-type
  (is (refuses-at (base-doc :root (assoc base-root "style" {"fg" "ink-100"}))
                  ["root" "style" "fg"]
                  "a stack bears no type; fg belongs to text-bearing nodes (text, button, input)"))
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [{"id" "e" "pos" "a0" "k" "each" "src" "items"
                                     "kids" [] "style" {"fg" "ink-100"}}]))
                  ["root" "kids" 0 "style" "fg"]
                  "a repeater bears no type; fg belongs to text-bearing nodes (text, button, input)"))
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [{"id" "p" "pos" "a0" "k" "img"
                                     "src" "logo" "alt" "logo"
                                     "style" {"fg" "ink-100"}}]))
                  ["root" "kids" 0 "style" "fg"]
                  "an image bears no type; fg belongs to text-bearing nodes (text, button, input)")))

(deftest graph-refuses-motion-on-kinds-that-have-no-state-flips
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [(assoc (txt "t" "x") "style" {"motion" "fast"})]))
                  ["root" "kids" 0 "style" "motion"]
                  "a text node has no state flips; motion belongs to interactive nodes (button, input)"))
  (is (refuses-at (base-doc :root
                            (assoc base-root "style" {"motion" "fast"}))
                  ["root" "style" "motion"]
                  "a stack has no state flips; motion belongs to interactive nodes (button, input)")))

(deftest graph-refuses-steps-on-kinds-that-bear-no-type
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [{"id" "e" "pos" "a0" "k" "each" "src" "items"
                                     "kids" [] "style" {"step" "2"}}]))
                  ["root" "kids" 0 "style" "step"]
                  "a repeater bears no type; steps belong to text-bearing nodes (text, button, input)")))

;; ── actions ─────────────────────────────────────────────────────────────────

(defn button [act & {:keys [id label]
                     :or {id "b" label "go"}}]
  {"id" id "pos" "a0" "k" "button" "label" label "act" act})

(deftest graph-refuses-an-incr-on-a-non-int-cell
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [(button {"a" "incr" "cell" "s"})]))
                  ["root" "kids" 0 "act" "cell"]
                  "incr needs an int cell, \"s\" is str")))

(deftest graph-refuses-an-action-on-no-cell
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [(button {"a" "incr" "cell" "zzz"})]))
                  ["root" "kids" 0 "act" "cell"]
                  "no cell named \"zzz\"")))

(deftest graph-refuses-an-action-on-a-derived-cell
  (let [cells (conj base-cells {"id" "x" "ty" "str" "from" {"cell" "s"}})
        root (assoc base-root "kids"
                    [(button {"a" "incr" "cell" "x"})])]
    (is (refuses-at (base-doc :root root :cells cells)
                    ["root" "kids" 0 "act" "cell"]
                    "cell \"x\" is derived, actions need an authored cell"))))

(deftest graph-refuses-a-set-whose-value-cannot-adopt-the-cell
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [(button {"a" "set" "cell" "s" "to" 5})]))
                  ["root" "kids" 0 "act" "to"]
                  "cell \"s\" is str, to holds int")))

(deftest graph-refuses-a-toggle-on-a-non-bool-cell
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [(button {"a" "toggle" "cell" "s"})]))
                  ["root" "kids" 0 "act" "cell"]
                  "toggle needs a bool cell, \"s\" is str")))

(deftest graph-refuses-a-toggle-path-that-does-not-resolve
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [(button {"a" "toggle"
                                             "path" {"root" "ok"
                                                     "steps" [{"k" "field" "v" "nope"}]}})]))
                  ["root" "kids" 0 "act" "path"]
                  "toggle path does not resolve in cell \"ok\"")))

(deftest graph-refuses-a-toggle-path-that-holds-a-non-bool
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [(button {"a" "toggle"
                                             "path" {"root" "items"
                                                     "steps" [{"k" "row" "v" ""}
                                                              {"k" "field" "v" "key"}]}})]))
                  ["root" "kids" 0 "act" "path"]
                  "toggle needs a bool, the path holds str")))

(deftest graph-refuses-an-append-with-no-seq-cell
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [(button {"a" "append" "list" "items"
                                             "seq" "zzz" "fields" []})]))
                  ["root" "kids" 0 "act" "seq"]
                  "no cell named \"zzz\"")))

(deftest graph-refuses-an-append-with-a-non-int-seq
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [(button {"a" "append" "list" "items"
                                             "seq" "s" "fields" []})]))
                  ["root" "kids" 0 "act" "seq"]
                  "append counts keys with an int cell, \"s\" is str")))

(deftest graph-refuses-an-append-of-an-absent-field
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [(button {"a" "append" "list" "items" "seq" "n"
                                             "fields" [{"name" "nope" "from" {"cell" "s"}}]})]))
                  ["root" "kids" 0 "act" "fields" 0 "name"]
                  "field \"nope\" is absent, the record carries \"done\", \"key\"")))

(deftest graph-refuses-an-append-that-authors-the-key
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [(button {"a" "append" "list" "items" "seq" "n"
                                             "fields" [{"name" "key" "from" {"cell" "s"}}]})]))
                  ["root" "kids" 0 "act" "fields" 0 "name"]
                  "the key is issued by append, never authored")))

(deftest graph-refuses-an-append-with-a-mistyped-operand
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [(button {"a" "append" "list" "items" "seq" "n"
                                             "fields" [{"name" "done" "from" {"lit" 5}}]})]))
                  ["root" "kids" 0 "act" "fields" 0 "from"]
                  "field \"done\" is bool, the operand holds int")))

(deftest graph-refuses-an-append-on-a-list-that-is-not-a-record
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [(button {"a" "append" "list" "ints"
                                             "seq" "n" "fields" []})]))
                  ["root" "kids" 0 "act" "list"]
                  "append builds a record, list \"ints\" holds int")))

(deftest graph-refuses-an-append-on-a-non-list-cell
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [(button {"a" "append" "list" "n"
                                             "seq" "n" "fields" []})]))
                  ["root" "kids" 0 "act" "list"]
                  "append needs a list cell, \"n\" is int")))

(deftest graph-refuses-a-drop-on-a-non-list-cell
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [(button {"a" "drop" "list" "n"
                                             "key" {"lit" "k"}})]))
                  ["root" "kids" 0 "act" "list"]
                  "drop needs a list cell, \"n\" is int")))

(deftest graph-refuses-a-drop-keyed-by-a-non-str
  (is (refuses-at (base-doc :root
                            (assoc base-root "kids"
                                   [(button {"a" "drop" "list" "items"
                                             "key" {"lit" 5}})]))
                  ["root" "kids" 0 "act" "key"]
                  "drop names a row by key, the operand holds int")))

(deftest graph-refuses-a-move-between-missing-cells
  (let [root (assoc base-root "kids"
                    [(button {"a" "move" "from" "zzz" "to" "items" "key" "k"})])]
    (is (refuses-at (base-doc :root root)
                    ["root" "kids" 0 "act" "cell"]
                    "no cell named \"zzz\""))
    (let [root (assoc base-root "kids"
                      [(button {"a" "move" "from" "items" "to" "zzz" "key" "k"})])]
      (is (refuses-at (base-doc :root root)
                      ["root" "kids" 0 "act" "to"]
                      "no cell named \"zzz\"")))))

(deftest graph-refuses-a-move-between-non-list-cells
  (let [root (assoc base-root "kids"
                    [(button {"a" "move" "from" "n" "to" "items" "key" "k"})])]
    (is (refuses-at (base-doc :root root)
                    ["root" "kids" 0 "act" "from"]
                    "move needs a list source, \"n\" is int"))
    (let [root (assoc base-root "kids"
                      [(button {"a" "move" "from" "items" "to" "n" "key" "k"})])]
      (is (refuses-at (base-doc :root root)
                      ["root" "kids" 0 "act" "to"]
                      "move needs a list destination, \"n\" is int")))))

;; ── schema version ──────────────────────────────────────────────────────────

(deftest graph-refuses-a-nonzero-schema-version
  (is (refuses-at (assoc (base-doc) "v" 1)
                  ["v"]
                  "schema version must be 0, found 1")))

;; ── the positive road ───────────────────────────────────────────────────────

(deftest graph-admits-the-base-document
  (is (:ok (g2/check (base-doc)))))

(deftest graph-admits-a-living-document
  (let [doc {"v" 0
             "cells" [{"id" "count" "ty" "int" "init" 0}
                      {"id" "label" "ty" "str"
                       "from" {"fn" "show-int" "of" {"cell" "count"}}}]
             "edges" [{"src" "label" "fn" "id-str" "slot" "text" "dst" "cnt"}]
             "root" {"id" "col" "k" "stack" "dir" "v" "gap" "within-group"
                     "kids" [{"id" "cnt" "pos" "a0" "k" "text" "content" "0"}
                             {"id" "inc" "pos" "aG" "k" "button" "label" "+1"
                              "act" {"a" "incr" "cell" "count"}}]}}]
    (is (:ok (g2/check doc))
        "derived cell, edge, input-free interaction: all typed")))

(deftest shape-refusals-stay-gate-1s
  (let [r (g1/shape (base-doc :root (assoc base-root "dir" "x")))]
    (is (not (:ok r)) "gate 1 still guards shape")
    (is (= :g1 (:gate (first (:errors r)))) "shape refusals stay gate 1's")))
