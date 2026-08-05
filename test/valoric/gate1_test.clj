(ns valoric.gate1-test
  "Wave 1, gate 1 — shape (SPEC 01 §3). Validates the wire EDN in place:
  exact key sets, exact value kinds, closed spellings, id charset, integers
  only. Nothing is coerced, nothing is defaulted; the first refusal in
  canonical document order is returned as data. The corpus gate: every
  document in kernel/corpus (lang/ bundles excluded, as the reference's
  tests.Parity NONDOC states) passes shape and is returned unchanged."
  (:require [clojure.test :refer [deftest is]]
            [clojure.edn :as edn]
            [clojure.java.io :as io]
            [clojure.string :as str]
            [valoric.kernel.gate1 :as g1]))

(defn err
  "The first refusal of a document."
  [doc]
  (first (:errors (g1/shape doc))))

(defn refuses-at
  "True when the document's first refusal is exactly path+msg."
  [doc path msg]
  (= {:gate :g1 :path path :msg msg} (err doc)))

(def base-doc
  {"v" 1
   "cells" [{"id" "t" "ty" "int" "init" 0}]
   "edges" [{"dst" "b" "fn" "id-str" "slot" "label" "src" "t"}]
   "root" {"id" "r" "k" "stack" "dir" "h" "gap" "within-group"
           "kids" [{"id" "b" "k" "button" "pos" "1" "label" "go"
                    "act" {"a" "set" "cell" "t" "to" 1}}]}})

(def base-router
  {"v" 1
   "cells" [{"id" "at" "ty" "str" "init" "home"}]
   "edges" []
   "root" {"id" "r" "k" "screen" "at" "at"
           "kids" [{"id" "s1" "k" "text" "pos" "1" "content" "hi"}]}})

(defn nested-expr [n]
  (if (zero? n)
    {"lit" 1}
    {"l" (nested-expr (dec n)) "op" "+" "r" {"lit" 1}}))

(defn corpus-docs
  "Every .edn under kernel/corpus except lang/ locale bundles."
  []
  (sort (filter #(and (str/ends-with? (.getName %) ".edn")
                      (not (str/includes? (.getPath %) "/lang/")))
                (file-seq (io/file "kernel/corpus")))))

(deftest shape-accepts-the-corpus
  (is (seq (corpus-docs)) "the corpus is not empty")
  (doseq [f (corpus-docs)]
    (let [doc (edn/read-string (slurp f))
          r (g1/shape doc)]
      (is (:ok r) (str (.getPath f) " must pass gate 1: "
                       (g1/render-error (first (:errors r)))))
      (is (= doc (:doc r)) (str (.getPath f) " must be returned unchanged")))))

(deftest shape-accepts-the-base-document
  (is (= {:ok true :doc base-doc} (g1/shape base-doc))))

(deftest shape-refuses-missing-keys
  (is (refuses-at (update-in base-doc ["root"] dissoc "gap")
                  ["root"] "missing key \"gap\""))
  (is (refuses-at (assoc-in base-doc ["root" "kids" 0]
                            (dissoc (get-in base-doc ["root" "kids" 0]) "pos"))
                  ["root" "kids" 0] "missing key \"pos\"")))

(deftest shape-refuses-unknown-keys
  (is (refuses-at (assoc-in base-doc ["root" "extra"] 1)
                  ["root" "extra"] "unknown key \"extra\""))
  (is (refuses-at (assoc-in base-doc ["root" "style"] {"blur" 2})
                  ["root" "style" "blur"] "unknown key \"blur\"")))

(deftest shape-refuses-closed-seats
  (is (refuses-at (assoc-in base-doc ["root" "dir"] "x")
                  ["root" "dir"] "unknown dir \"x\""))
  (is (refuses-at (assoc-in base-doc ["root" "k"] "canvas")
                  ["root" "k"] "unknown kind \"canvas\""))
  (is (refuses-at (assoc-in base-doc ["edges" 0 "fn"] "id-strr")
                  ["edges" 0 "fn"] "unknown fn \"id-strr\""))
  (is (refuses-at (assoc-in base-doc ["edges" 0 "slot"] "title")
                  ["edges" 0 "slot"] "unknown slot \"title\""))
  (is (refuses-at (assoc base-doc "cells"
                         [{"id" "x" "ty" "int"
                           "from" {"l" {"lit" 1} "r" {"lit" 2} "op" "#"}}])
                  ["cells" 0 "from" "op"] "unknown operator \"#\""))
  (is (refuses-at (assoc-in base-doc ["root" "kids" 0 "act"]
                            {"a" "jump" "cell" "t" "to" 1})
                  ["root" "kids" 0 "act" "a"] "unknown action \"jump\""))
  (is (refuses-at (assoc base-doc "cells" [{"id" "9x" "ty" "int" "init" 0}])
                  ["cells" 0 "id"] "id \"9x\" is not [a-z][a-z0-9-]{0,63}"))
  (is (refuses-at (assoc-in base-doc ["root" "style"] {"fg" "red-99"})
                  ["root" "style" "fg"]
                  "\"red-99\" is not a color; colors: alive, alive-soft, focus, golem, golem-soft, grammar, grammar-border, grammar-soft, hairline, refusal, refusal-soft, surface-desk, surface-raised, text-muted, text-primary, text-secondary, ink-30, ink-50, ink-70, ink-100, paper-0, paper-10, paper-20, paper-30, paper-40, paper-50, blue-10, blue-20, blue-40, blue-60, blue-70, blue-80, amber-10, amber-20, amber-40, amber-60, amber-70, green-10, green-20, green-60, green-70, red-10, red-40, red-60, red-70")))

(deftest shape-refuses-hex-paints
  (is (refuses-at (assoc-in base-doc ["root" "style"] {"fg" "#FF0000"})
                  ["root" "style" "fg"]
                  "\"#FF0000\" is not a color; color is roles and ramp tones — hex is unrepresentable")))

(deftest shape-refuses-nearest-value-seats
  (is (refuses-at (assoc-in base-doc ["root" "gap"] 10)
                  ["root" "gap"] "10 is not a space rank; nearest: unit(8), within-group(8)"))
  (is (refuses-at (assoc-in base-doc ["root" "style"] {"step" 16})
                  ["root" "style" "step"] "16 is not a type step; nearest: 2(14/20), 3(18/24)"))
  (is (refuses-at (assoc-in base-doc ["root" "style"] {"motion" 60})
                  ["root" "style" "motion"] "60 is not a motion; nearest: fast(80), base(150)"))
  (is (refuses-at (assoc-in base-doc ["root" "style"] {"radius" 3})
                  ["root" "style" "radius"] "3 is not a radius; nearest: s(2), m(4)")))

(deftest shape-refuses-uncanonical-cells
  (is (refuses-at (assoc base-doc "cells"
                         [{"id" "x" "ty" "int" "init" 0 "from" {"lit" 1}}])
                  ["cells" 0] "a cell states \"init\" or \"from\", never both"))
  (is (refuses-at (assoc base-doc "cells" [{"id" "x" "ty" "int"}])
                  ["cells" 0] "a cell states \"init\" or \"from\", it states neither")))

(deftest shape-refuses-uncanonical-exprs
  (is (refuses-at (assoc base-doc "cells"
                         [{"id" "x" "ty" "int" "from" {"lit" 1 "cell" "t"}}])
                  ["cells" 0 "from"] "an operand names 2 sources: cell, lit")))

(deftest shape-refuses-uncanonical-styles
  (is (refuses-at (assoc-in base-doc ["root" "style"] {})
                  ["root" "style"]
                  "\"style\":{} is not canonical; an absent style is the canonical form")))

(deftest shape-refuses-uncanonical-roles
  (is (refuses-at (assoc-in base-doc ["root" "role"] "none")
                  ["root" "role"]
                  "role \"none\" on node \"r\" is not canonical; an absent role is the canonical form"))
  (is (refuses-at (assoc-in base-doc ["root" "role"] "hero")
                  ["root" "role"]
                  "unknown role \"hero\" on node \"r\"; roles: head, sub, body, note, nav, item, media, val")))

(deftest shape-refuses-broken-routers
  (is (refuses-at (assoc-in base-router ["root" "at"] "nope")
                  ["root" "at"] "no cell named \"nope\""))
  (let [router-with-int (assoc-in base-router ["cells"]
                                  (conj (get base-router "cells")
                                        {"id" "t" "ty" "int" "init" 0}))]
    (is (refuses-at (assoc-in router-with-int ["root" "at"] "t")
                    ["root" "at"] "router cell \"t\" is int, a router needs str")))
  (is (refuses-at (assoc-in base-router ["root" "kids"] [])
                  ["root" "kids"] "a router has no screens"))
  (is (refuses-at (assoc-in base-router ["root" "kids"]
                            [{"id" "s1" "k" "text" "pos" "1" "content" "a"}
                             {"id" "s1" "k" "text" "pos" "2" "content" "b"}])
                  ["root" "kids" 1 "id"] "screen \"s1\" is already declared")))

(deftest shape-refuses-excess-depth
  (is (refuses-at (assoc base-doc "cells"
                         [{"id" "x"
                           "ty" {"t" "list" "of"
                                 {"t" "list" "of"
                                  {"t" "list" "of"
                                   {"t" "list" "of"
                                    {"t" "list" "of" "int"}}}}}
                           "from" {"lit" 1}}])
                  ["cells" 0 "ty" "of" "of" "of" "of"]
                  "type depth 5 exceeds MAX_DEPTH=4"))
  (is (refuses-at (assoc base-doc "cells"
                         [{"id" "x" "ty" "int" "from" (nested-expr 10)}])
                  ["cells" 0 "from" "l" "l" "l" "l" "l" "l" "l" "l"]
                  "an expression nests past MAX_EXPR=8"))
  (is (:ok (g1/shape (assoc base-doc "cells"
                            [{"id" "x" "ty" "int" "from" (nested-expr 8)}])))
      "8 nested expressions are within MAX_EXPR"))

(deftest shape-refuses-in-document-order
  (let [doc (-> base-doc
                (assoc-in ["root" "dir"] "x")
                (assoc-in ["root" "style"] {"step" 16}))]
    (is (refuses-at doc ["root" "dir"] "unknown dir \"x\"")
        "the first refusal in canonical document order wins")))

(deftest render-error-lines
  (is (= "at [\"root\" \"dir\"]: unknown dir \"x\""
         (g1/render-error {:path ["root" "dir"] :msg "unknown dir \"x\""}))))
