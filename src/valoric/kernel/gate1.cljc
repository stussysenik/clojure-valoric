(ns valoric.kernel.gate1
  "Gate 1 — shape (SPEC 01 §3, port of kernel/ir/Parse.hx gate-1 phase).

  Over the wire EDN in place: exact key sets, exact value kinds, closed
  spellings, id charset, integers only. Nothing is coerced and nothing is
  defaulted; the first refusal in canonical (sorted-key) document order is
  returned.

  Refusals are data: {:ok false :errors [{:gate :g1 :path [\"cells\" 0 \"id\"]
  :msg \"...\"}]}. Paths are string-segment vectors over the wire document;
  [] is the whole document. Every set tokens.edn owns — paints, space ranks,
  type steps, radii, motions, strokes, elevations, measures, families,
  weights, tracks — is derived from it here (the one-source law, canon 2);
  the ladder orders are the Haxe reference's, cross-checked by test.

  What this gate does NOT prove (it prints this): meaning — reference
  resolution, edge typing, cycle refusal — which is gate 2's; behavior —
  the fold — which is eval's."
  (:require [clojure.string :as str]
            [valoric.ds :as ds]))

(def max-depth 4)
(def max-expr 8)

;; ── closed wire-word registries (the Haxe Ir readers, decided once) ────────

(def dirs #{"h" "v"})
(def cols #{"2" "3" "4" "6"})
(def slots #{"text" "label"})
(def wire-fns #{"id-str" "upper" "show-int" "show-bool" "read-int" "count"})
(def bins #{"+" "-" "*" "/" "%"})
(def acts #{"set" "toggle" "incr" "append" "drop" "patch" "move"})
(def step-kinds #{"key" "field" "row"})
(def ty-words #{"int" "str" "bool"})
(def expr-tags #{"lit" "cell" "field" "op" "fn"})
(def role-ladder ["head" "sub" "body" "note" "nav" "item" "media" "val"])
(def aligns #{"start" "center" "end"})

;; ── tokens-derived seats (one source; tests cross-check every ladder) ──────

(defn tokens []
  (ds/tokens))

(defn- numeric-key [k]
  #?(:clj (try (Long/parseLong k) (catch Exception _ Long/MAX_VALUE))
     :cljs (try (js/parseInt k) (catch :default _ js/Number.MAX_SAFE_INTEGER))))

(def rank-ladder
  ["micro" "inline" "unit" "within-group" "group-pad"
   "between-groups" "between-sections" "page"])

(def step-ladder
  ["_2" "_1" "0" "1" "2" "3" "4" "5" "6" "7" "mono_2" "mono_1" "mono0"])

(def radius-ladder ["s" "m" "l" "full"])
(def motion-ladder ["fast" "base" "slow" "ease"])
(def stroke-ladder ["hair" "thin" "thick"])
(def elev-ladder ["1" "2" "3" "hard"])
(def measure-ladder ["narrow" "text" "wide" "full"])
(def family-ladder ["sans" "serif" "mono"])
(def weight-ladder ["light" "book" "med" "bold" "black"])
(def track-ladder ["tight" "flat" "wide"])

(defn- tone-paints []
  (for [ramp [:ink :paper :blue :amber :green :red]
        step (sort-by numeric-key (keys (get (tokens) (name ramp))))]
    (str (name ramp) "-" step)))

(defn paint-ladder []
  (concat (sort (keys (get (tokens) "semantic"))) (tone-paints)))

(defn paint-set []
  (set (paint-ladder)))

(defn- motion-ms [n]
  (if-let [[_ ms] (re-matches #"(\d+)ms" (get-in (tokens) ["motion" n]))]
    #?(:clj (Long/parseLong ms) :cljs (js/parseInt ms))
    #?(:clj Long/MAX_VALUE :cljs js/Number.MAX_SAFE_INTEGER)))

(def word-seats
  {"pad"    {:what "a space rank" :plural "space ranks" :ladder rank-ladder
             :vals (fn [n] [(get-in (tokens) ["space" n]) nil]) :nearest? true}
   "step"   {:what "a type step" :plural "type steps" :ladder step-ladder
             :vals (fn [n] [(get-in (tokens) ["type" "scale" n "s"])
                            (get-in (tokens) ["type" "scale" n "l"])])
             :typed true :nearest? true}
   "radius" {:what "a radius" :plural "radii" :ladder radius-ladder
             :vals (fn [n] [(get-in (tokens) ["radius" n]) nil]) :nearest? true}
   "motion" {:what "a motion" :plural "motions" :ladder motion-ladder
             :vals (fn [n] [(motion-ms n) nil]) :nearest? true}
   "stroke"  {:what "a stroke" :plural "strokes" :ladder stroke-ladder}
   "shadow"  {:what "an elevation" :plural "elevations" :ladder elev-ladder}
   "measure" {:what "a measure" :plural "measures" :ladder measure-ladder}
   "align"   {:what "an alignment" :plural "alignments" :ladder aligns}
   "family"  {:what "a family" :plural "families" :ladder family-ladder}
   "weight"  {:what "a weight" :plural "weights" :ladder weight-ladder}
   "track"   {:what "a track" :plural "tracks" :ladder track-ladder}})

;; ── refusal machinery ───────────────────────────────────────────────────────

(defn- refuse [path msg]
  (throw (ex-info "refusal" {:gate :g1 :path path :msg msg})))

(defn- found [v]
  (cond
    (nil? v) "nothing"
    (map? v) "an object"
    (vector? v) "an array"
    (string? v) "a string"
    (integer? v) "an integer"
    (boolean? v) "a bool"
    :else (pr-str v)))

(defn- obj-seat [path v]
  (if (map? v) v (refuse path (str "expected an object, found " (found v)))))

(defn- arr-seat [path v]
  (if (vector? v) v (refuse path (str "expected an array, found " (found v)))))

(defn- str-seat [path v]
  (if (string? v) v (refuse path (str "expected a string, found " (found v)))))

(defn- int-seat [path v]
  (if (integer? v) v (refuse path (str "expected an integer, found " (found v)))))

(defn- id [path v]
  (let [s (str-seat path v)]
    (when-not (re-matches #"[a-z][a-z0-9-]{0,63}" s)
      (refuse path (str "id \"" s "\" is not [a-z][a-z0-9-]{0,63}")))
    s))

(defn- keys! [o path required opt]
  (let [allow (cond-> (set (concat required opt))
                (contains? (set required) "k") (into ["style" "role"]))]
    (doseq [k required]
      (when (nil? (get o k))
        (refuse path (str "missing key \"" k "\""))))
    (doseq [k (sort (keys o))]
      (when-not (allow k)
        (refuse (conj path k) (str "unknown key \"" k "\""))))))

;; ── style seats ─────────────────────────────────────────────────────────────

(defn- near [entries n typed]
  (->> entries
       (sort-by (juxt #(abs (- (:v %) n)) :v))
       (take 2)
       (sort-by :v)
       (map (fn [e] (if typed
                      (str (:name e) "(" (:v e) "/" (:line e) ")")
                      (str (:name e) "(" (:v e) ")"))))
       (str/join ", ")))

(defn- word-seat [seat path v]
  (let [{:keys [what plural ladder vals nearest? typed]} (get word-seats seat)]
    (if (integer? v)
      (if nearest?
        (refuse path (str v " is not " what "; nearest: "
                          (near (mapv (fn [n] (let [[x l] (vals n)]
                                                {:name n :v x :line l}))
                                     ladder)
                                v typed)))
        (refuse path (str v " is not " what "; " plural ": "
                          (str/join ", " ladder))))
      (let [s (str-seat path v)]
        (when-not (some #{s} ladder)
          (refuse path (str "\"" s "\" is not " what "; " plural ": "
                            (str/join ", " ladder))))))))

(defn- rank-seat [p v] (word-seat "pad" p v))
(defn- step-seat [p v] (word-seat "step" p v))
(defn- radius-seat [p v] (word-seat "radius" p v))
(defn- motion-seat [p v] (word-seat "motion" p v))
(defn- stroke-seat [p v] (word-seat "stroke" p v))
(defn- elev-seat [p v] (word-seat "shadow" p v))
(defn- measure-seat [p v] (word-seat "measure" p v))
(defn- align-seat [p v] (word-seat "align" p v))
(defn- family-seat [p v] (word-seat "family" p v))
(defn- weight-seat [p v] (word-seat "weight" p v))
(defn- track-seat [p v] (word-seat "track" p v))

(defn- paint-seat [path v]
  (let [s (str-seat path v)]
    (when-not (contains? (paint-set) s)
      (refuse path (if (str/starts-with? s "#")
                     (str "\"" s "\" is not a color; color is roles and ramp tones"
                          " — hex is unrepresentable")
                     (str "\"" s "\" is not a color; colors: "
                          (str/join ", " (paint-ladder))))))))

(defn- dir-seat [path v]
  (let [s (str-seat path v)]
    (when-not (dirs s) (refuse path (str "unknown dir \"" s "\"")))))

(defn- cols-seat [path v]
  (if (integer? v)
    (refuse path (str "column count " v " is not a member; grids take 2, 3, 4, 6"))
    (let [s (str-seat path v)]
      (when-not (cols s)
        (refuse path (str "unknown column count \"" s "\"; grids take 2, 3, 4, 6"))))))

(defn- style [v path]
  (let [o (obj-seat path v)]
    (when (empty? o)
      (refuse path "\"style\":{} is not canonical; an absent style is the canonical form"))
    (doseq [k (sort (keys o))]
      (let [p (conj path k)
            fv (get o k)]
        (case k
          "bg" (paint-seat p fv)
          "fg" (paint-seat p fv)
          "border" (let [bo (obj-seat p fv)]
                     (stroke-seat (conj p "w") (get bo "w"))
                     (paint-seat (conj p "p") (get bo "p")))
          "shadow" (elev-seat p fv)
          "measure" (measure-seat p fv)
          "align" (align-seat p fv)
          "family" (family-seat p fv)
          "weight" (weight-seat p fv)
          "track" (track-seat p fv)
          "motion" (motion-seat p fv)
          "pad" (rank-seat p fv)
          "radius" (radius-seat p fv)
          "step" (step-seat p fv)
          (refuse p (str "unknown key \"" k "\"")))))))

(defn- style-opt [o path]
  (when (contains? o "style")
    (style (get o "style") (conj path "style"))))

(defn- role-opt [o path]
  (when (contains? o "role")
    (let [p (conj path "role")
          s (str-seat p (get o "role"))
          nid (get o "id")]
      (cond
        (= s "none")
        (refuse p (str "role \"none\" on node \"" nid
                       "\" is not canonical; an absent role is the canonical form"))
        (not (some #{s} role-ladder))
        (refuse p (str "unknown role \"" s "\" on node \"" nid
                       "\"; roles: " (str/join ", " role-ladder)))))))

;; ── values, types, expressions ──────────────────────────────────────────────

(defn- ty [v path depth]
  (cond
    (string? v) (if (ty-words v) v (refuse path (str "unknown ty \"" v "\"")))
    (map? v)
    (do (when (>= depth max-depth)
          (refuse path (str "type depth " (inc depth) " exceeds MAX_DEPTH=" max-depth)))
        (let [t (str-seat (conj path "t") (get v "t"))]
          (case t
            "list" (ty (get v "of") (conj path "of") (inc depth))
            "rec" (let [fs (arr-seat (conj path "fields") (get v "fields"))]
                    (doseq [i (range (count fs))]
                      (let [fo (obj-seat (conj path "fields" i) (nth fs i))]
                        (keys! fo (conj path "fields" i) ["name" "ty"] nil)
                        (str-seat (conj path "fields" i "name") (get fo "name"))
                        (ty (get fo "ty") (conj path "fields" i "ty") (inc depth)))))
            (refuse path (str "unknown composite ty \"" t "\"")))))
    :else (refuse path (str "expected a string or object for ty, found " (found v)))))

(defn- val-seat [v path]
  (cond
    (string? v) v
    (integer? v) v
    (boolean? v) v
    (map? v)
    (let [t (str-seat (conj path "t") (get v "t"))]
      (case t
        "list" (do (keys! v path ["items" "of" "t"] nil)
                   (ty (get v "of") (conj path "of") 0)
                   (let [items (arr-seat (conj path "items") (get v "items"))]
                     (doseq [i (range (count items))]
                       (val-seat (nth items i) (conj path "items" i)))))
        "rec" (do (keys! v path ["fields" "t"] nil)
                  (let [fs (arr-seat (conj path "fields") (get v "fields"))]
                    (doseq [i (range (count fs))]
                      (let [fo (obj-seat (conj path "fields" i) (nth fs i))]
                        (keys! fo (conj path "fields" i) ["k" "v"] nil)
                        (str-seat (conj path "fields" i "k") (get fo "k"))
                        (val-seat (get fo "v") (conj path "fields" i "v"))))))
        (refuse path (str "unknown val kind \"" t "\""))))
    :else (refuse path (str "expected an integer, string, bool or object, found "
                            (found v)))))

(defn- expr [v path depth]
  (let [o (obj-seat path v)
        ks (sort (keys o))
        tags (filter expr-tags ks)]
    (cond
      (empty? tags)
      (refuse path (if (empty? ks)
                     "an operand names no source"
                     (str "unknown operand source \"" (first ks) "\"")))
      (> (count tags) 1)
      (refuse path (str "an operand names " (count tags) " sources: "
                        (str/join ", " tags)))
      :else
      (case (first tags)
        "lit" (do (keys! o path ["lit"] nil)
                  (val-seat (get o "lit") (conj path "lit")))
        "cell" (do (keys! o path ["cell"] nil)
                   (id (conj path "cell") (get o "cell")))
        "field" (do (keys! o path ["field"] nil)
                    (str-seat (conj path "field") (get o "field")))
        "op" (do (when (>= depth max-expr)
                   (refuse path (str "an expression nests past MAX_EXPR=" max-expr)))
                 (keys! o path ["l" "op" "r"] nil)
                 (let [op (str-seat (conj path "op") (get o "op"))]
                   (when-not (bins op)
                     (refuse (conj path "op") (str "unknown operator \"" op "\""))))
                 (expr (get o "l") (conj path "l") (inc depth))
                 (expr (get o "r") (conj path "r") (inc depth)))
        "fn" (do (when (>= depth max-expr)
                   (refuse path (str "an expression nests past MAX_EXPR=" max-expr)))
                 (keys! o path ["fn" "of"] nil)
                 (let [f (str-seat (conj path "fn") (get o "fn"))]
                   (when-not (wire-fns f)
                     (refuse (conj path "fn") (str "unknown fn \"" f "\""))))
                 (expr (get o "of") (conj path "of") (inc depth)))))))

;; ── cells, edges, actions, paths ────────────────────────────────────────────

(defn- cell [v path]
  (let [o (obj-seat path v)]
    (keys! o path ["id" "ty"] ["from" "init"])
    (let [has-init (contains? o "init")
          has-from (contains? o "from")]
      (cond
        (and has-init has-from)
        (refuse path "a cell states \"init\" or \"from\", never both")
        (not (or has-init has-from))
        (refuse path "a cell states \"init\" or \"from\", it states neither")
        :else (let [cid (id (conj path "id") (get o "id"))
                    _ (when has-init (val-seat (get o "init") (conj path "init")))
                    _ (when has-from (expr (get o "from") (conj path "from") 0))
                    t (ty (get o "ty") (conj path "ty") 0)]
                [cid t])))))

(defn- edge [v path]
  (let [o (obj-seat path v)]
    (keys! o path ["dst" "fn" "slot" "src"] nil)
    (id (conj path "dst") (get o "dst"))
    (let [f (str-seat (conj path "fn") (get o "fn"))]
      (when-not (wire-fns f)
        (refuse (conj path "fn") (str "unknown fn \"" f "\""))))
    (let [sl (str-seat (conj path "slot") (get o "slot"))]
      (when-not (slots sl)
        (refuse (conj path "slot") (str "unknown slot \"" sl "\""))))
    (let [src (str-seat (conj path "src") (get o "src"))]
      (when-not (str/starts-with? src ".")
        (id (conj path "src") src)))))

(defn- path-val [v path]
  (let [o (obj-seat path v)]
    (keys! o path ["root" "steps"] nil)
    (id (conj path "root") (get o "root"))
    (let [sj (arr-seat (conj path "steps") (get o "steps"))]
      (doseq [i (range (count sj))]
        (let [so (obj-seat (conj path "steps" i) (nth sj i))]
          (keys! so (conj path "steps" i) ["k" "v"] nil)
          (let [k (str-seat (conj path "steps" i "k") (get so "k"))
                vv (str-seat (conj path "steps" i "v") (get so "v"))]
            (when-not (step-kinds k)
              (refuse (conj path "steps" i "k") (str "unknown step kind \"" k "\"")))))))))

(defn- act [v path]
  (let [o (obj-seat path v)]
    (when-not (contains? o "a") (refuse path "missing key \"a\""))
    (let [a (str-seat (conj path "a") (get o "a"))]
      (case a
        "set" (do (keys! o path ["a" "cell" "to"] nil)
                  (id (conj path "cell") (get o "cell"))
                  (val-seat (get o "to") (conj path "to")))
        "toggle" (if (contains? o "path")
                   (do (keys! o path ["a" "path"] nil)
                       (path-val (get o "path") (conj path "path")))
                   (do (keys! o path ["a" "cell"] nil)
                       (id (conj path "cell") (get o "cell"))))
        "incr" (do (keys! o path ["a" "cell"] nil)
                   (id (conj path "cell") (get o "cell")))
        "append" (do (keys! o path ["a" "fields" "list" "seq"] nil)
                     (id (conj path "list") (get o "list"))
                     (id (conj path "seq") (get o "seq"))
                     (let [fj (arr-seat (conj path "fields") (get o "fields"))]
                       (doseq [i (range (count fj))]
                         (let [fo (obj-seat (conj path "fields" i) (nth fj i))]
                           (keys! fo (conj path "fields" i) ["from" "name"] nil)
                           (str-seat (conj path "fields" i "name") (get fo "name"))
                           (expr (get fo "from") (conj path "fields" i "from") 0)))))
        "drop" (do (keys! o path ["a" "key" "list"] nil)
                   (id (conj path "list") (get o "list"))
                   (expr (get o "key") (conj path "key") 0))
        "patch" (do (keys! o path ["a" "path" "to"] nil)
                    (path-val (get o "path") (conj path "path"))
                    (val-seat (get o "to") (conj path "to")))
        "move" (do (keys! o path ["a" "from" "key" "to"] nil)
                   (id (conj path "from") (get o "from"))
                   (id (conj path "to") (get o "to"))
                   (str-seat (conj path "key") (get o "key")))
        (refuse (conj path "a") (str "unknown action \"" a "\""))))))

;; ── the node tree ───────────────────────────────────────────────────────────

(def node-seats
  {"stack"  {:required ["dir" "gap" "id" "k" "kids"]}
   "text"   {:required ["content" "id" "k"]}
   "button" {:required ["act" "id" "k" "label"]}
   "input"  {:required ["cell" "id" "k" "placeholder"]}
   "each"   {:required ["id" "k" "kids" "src"]}
   "img"    {:required ["alt" "id" "k" "src"]}
   "grid"   {:required ["cols" "gap" "id" "k" "kids"]}
   "screen" {:required ["at" "id" "k" "kids"]}})

(def child-seats
  (update-vals node-seats
               (fn [{:keys [required]}] {:required (conj required "pos")})))

(defn- ty-name [t]
  (if (map? t) (get t "t") t))

(defn- at-cell [at path cell-tys]
  (let [t (get cell-tys at ::none)]
    (when (= t ::none)
      (refuse (conj path "at") (str "no cell named \"" at "\"")))
    (when-not (= (ty-name t) "str")
      (refuse (conj path "at")
              (str "router cell \"" at "\" is " (ty-name t) ", a router needs str")))))

(defn- screens [ks path]
  (when (empty? ks)
    (refuse (conj path "kids") "a router has no screens"))
  (let [seen (volatile! #{})]
    (doseq [i (range (count ks))]
      (let [kid (get-in ks [i "id"])]
        (when (contains? @seen kid)
          (refuse (conj path "kids" i "id")
                  (str "screen \"" kid "\" is already declared")))
        (vswap! seen conj kid)))))

(declare child)

(defn- kids [v path cell-tys]
  (let [ks (arr-seat path v)]
    (doseq [i (range (count ks))]
      (child (nth ks i) (conj path i) cell-tys))
    ks))

(defn- node-kind [o path k cell-tys]
  (let [required (get-in node-seats [k :required])]
    (case k
      "stack" (do (keys! o path required nil)
                  (dir-seat (conj path "dir") (get o "dir"))
                  (rank-seat (conj path "gap") (get o "gap"))
                  (id (conj path "id") (get o "id"))
                  (kids (get o "kids") (conj path "kids") cell-tys))
      "text" (do (keys! o path required nil)
                 (str-seat (conj path "content") (get o "content"))
                 (id (conj path "id") (get o "id")))
      "button" (do (keys! o path required nil)
                   (act (get o "act") (conj path "act"))
                   (id (conj path "id") (get o "id"))
                   (str-seat (conj path "label") (get o "label")))
      "input" (do (keys! o path required nil)
                  (id (conj path "cell") (get o "cell"))
                  (id (conj path "id") (get o "id"))
                  (str-seat (conj path "placeholder") (get o "placeholder")))
      "each" (do (keys! o path required nil)
                 (id (conj path "id") (get o "id"))
                 (id (conj path "src") (get o "src"))
                 (kids (get o "kids") (conj path "kids") cell-tys))
      "img" (do (keys! o path required nil)
                (id (conj path "id") (get o "id"))
                (str-seat (conj path "src") (get o "src"))
                (str-seat (conj path "alt") (get o "alt")))
      "grid" (do (keys! o path required nil)
                 (cols-seat (conj path "cols") (get o "cols"))
                 (rank-seat (conj path "gap") (get o "gap"))
                 (id (conj path "id") (get o "id"))
                 (kids (get o "kids") (conj path "kids") cell-tys))
      "screen" (do (keys! o path required nil)
                   (let [at (id (conj path "at") (get o "at"))]
                     (at-cell at path cell-tys))
                   (id (conj path "id") (get o "id"))
                   (let [ks (kids (get o "kids") (conj path "kids") cell-tys)]
                     (screens ks path)))
      (refuse (conj path "k") (str "unknown kind \"" k "\"")))))

(defn- child-kind [o path k cell-tys]
  (let [required (get-in child-seats [k :required])]
    (case k
      "stack" (do (keys! o path required nil)
                  (dir-seat (conj path "dir") (get o "dir"))
                  (rank-seat (conj path "gap") (get o "gap"))
                  (kids (get o "kids") (conj path "kids") cell-tys))
      "text" (do (keys! o path required nil)
                 (str-seat (conj path "content") (get o "content")))
      "button" (do (keys! o path required nil)
                   (act (get o "act") (conj path "act"))
                   (str-seat (conj path "label") (get o "label")))
      "input" (do (keys! o path required nil)
                  (id (conj path "cell") (get o "cell"))
                  (str-seat (conj path "placeholder") (get o "placeholder")))
      "each" (do (keys! o path required nil)
                 (id (conj path "src") (get o "src"))
                 (kids (get o "kids") (conj path "kids") cell-tys))
      "img" (do (keys! o path required nil)
                (str-seat (conj path "src") (get o "src"))
                (str-seat (conj path "alt") (get o "alt")))
      "grid" (do (keys! o path required nil)
                 (cols-seat (conj path "cols") (get o "cols"))
                 (rank-seat (conj path "gap") (get o "gap"))
                 (kids (get o "kids") (conj path "kids") cell-tys))
      "screen" (do (keys! o path required nil)
                   (let [at (id (conj path "at") (get o "at"))]
                     (at-cell at path cell-tys))
                   (let [ks (kids (get o "kids") (conj path "kids") cell-tys)]
                     (screens ks path)))
      (refuse (conj path "k") (str "unknown kind \"" k "\"")))))

(defn- node [v path cell-tys]
  (let [o (obj-seat path v)]
    (when-not (contains? o "k") (refuse path "missing key \"k\""))
    (let [k (str-seat (conj path "k") (get o "k"))]
      (node-kind o path k cell-tys)
      (style-opt o path)
      (role-opt o path))))

(defn- child [v path cell-tys]
  (let [o (obj-seat path v)]
    (when-not (contains? o "k") (refuse path "missing key \"k\""))
    (let [k (str-seat (conj path "k") (get o "k"))
          required (get-in child-seats [k :required])]
      (keys! o path required nil)
      (id (conj path "id") (get o "id"))
      (str-seat (conj path "pos") (get o "pos"))
      (child-kind o path k cell-tys)
      (style-opt o path)
      (role-opt o path))))

;; ── the document ────────────────────────────────────────────────────────────

(defn- app [doc]
  (let [o (obj-seat [] doc)]
    (keys! o [] ["cells" "edges" "root" "v"] ["clock"])
    (let [cells (arr-seat ["cells"] (get o "cells"))
          pairs (map-indexed (fn [i c] (cell c ["cells" i])) cells)
          cell-tys (reduce (fn [m [cid t]]
                             (if (contains? m cid) m (assoc m cid t)))
                           {} pairs)
          edges (arr-seat ["edges"] (get o "edges"))]
      (doseq [i (range (count edges))]
        (edge (nth edges i) ["edges" i]))
      (node (get o "root") ["root"] cell-tys)
      (int-seat ["v"] (get o "v"))
      (when (contains? o "clock")
        (str-seat ["clock"] (get o "clock")))
      doc)))

;; ── the gate ────────────────────────────────────────────────────────────────

(defn shape
  "Gate 1 — shape. Validates the wire EDN document in place; returns
  {:ok true :doc doc} or {:ok false :errors [{:gate :g1 :path [...] :msg ...}]}.
  The first refusal in canonical document order is returned."
  [doc]
  #?(:clj
     (try
       (app doc)
       {:ok true :doc doc}
       (catch clojure.lang.ExceptionInfo e
         (if (:path (ex-data e))
           {:ok false :errors [(select-keys (ex-data e) [:gate :path :msg])]}
           (throw e))))
     :cljs
     (try
       (app doc)
       {:ok true :doc doc}
       (catch ExceptionInfo e
         (if (:path (ex-data e))
           {:ok false :errors [(select-keys (ex-data e) [:gate :path :msg])]}
           (throw e))))))

(defn render-error
  "The refusal's human line: at <path>: <msg>."
  [{:keys [path msg]}]
  (str "at " (pr-str path) ": " msg))
