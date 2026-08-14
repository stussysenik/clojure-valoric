(ns valoric.kernel
  "The headless brain (SPEC 01). Closed vocabularies, nothing more until
  Wave 1: a keyword outside these sets is not expressible — no open union,
  no escape hatch, no :other. The vocabulary is the grammar."
  (:refer-clojure :exclude [type]))

(def ir-version 1)

(def node-kinds #{:col :row :txt :btn :input :each :img :grid :screens})

(def action-data #{:set :show :hide :goto :press :nav})

(def types #{:str :int :bool :float})

(def prop-names #{:gap :pad :w :h :align :justify :bg :color :radius
                  :stroke :shadow :motion :font :weight :measure
                  :track :wrap :hide :pos})

(def INT-MAX 2147483647)
(def INT-MIN -2147483648)

(declare resolve-path patch-in bind-row flip incr-val op-val said-view child-view key-of said fold-kids fold-kid fold-kind field-slot pulse run-edges read-int ty-of-val zero apply-fn eval-expr bin eq-val cmp-val val-rank field-of sort-items topo-order expr-cells ty-name eq-ty)

(defn clamp [n]
  (cond
    (>= n INT-MAX) INT-MAX
    (<= n INT-MIN) INT-MIN
    :else (long n)))

(defn- escape-json-str [s]
  (let [res (reduce (fn [acc c]
                      (str acc
                           (case c
                             \" "\\\""
                             \\ "\\\\"
                             \newline "\\n"
                             \return "\\r"
                             \tab "\\t"
                             c)))
                    ""
                    s)]
    res))

(defn to-json-str [val]
  (cond
    (nil? val) "null"
    (string? val) (str "\"" (escape-json-str val) "\"")
    (integer? val) (str val)
    (number? val) (str val)
    (boolean? val) (if val "true" "false")
    (map? val)
    (let [sorted-keys (sort (map (fn [k] (if (keyword? k) (name k) (str k))) (keys val)))
          pairs (map (fn [k]
                       (let [orig-key (if (contains? val k) k (keyword k))]
                         (str "\"" (escape-json-str k) "\":" (to-json-str (get val orig-key)))))
                     sorted-keys)]
      (str "{" (clojure.string/join "," pairs) "}"))
    (coll? val)
    (str "[" (clojure.string/join "," (map to-json-str val)) "]")
    :else "null"))

(defn- refuse [path msg]
  (throw (ex-info "refusal" {:gate :g2 :path path :msg msg})))

(defn- ty-name [t]
  (if (map? t) (get t "t") t))

(defn- eq-ty [a b]
  (cond
    (and (string? a) (string? b)) (= a b)
    (and (map? a) (map? b) (= (get a "t") (get b "t")))
    (case (get a "t")
      "list" (eq-ty (get a "of") (get b "of"))
      "rec" (let [fa (sort-by #(get % "name") (get a "fields"))
                  fb (sort-by #(get % "name") (get b "fields"))]
              (and (= (count fa) (count fb))
                   (every? true?
                           (map (fn [x y] (and (= (get x "name") (get y "name"))
                                               (eq-ty (get x "ty") (get y "ty"))))
                                fa fb))))
      false)
    :else false))

(defn ty-of-val [v]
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

(defn item-key [v]
  (when (and (map? v) (= (get v "t") "rec"))
    (some (fn [f] (when (and (= (get f "k") "key") (string? (get f "v")))
                    (get f "v")))
          (get v "fields"))))

(defn zero [t]
  (cond
    (= t "int") 0
    (= t "str") ""
    (= t "bool") false
    (and (map? t) (= (get t "t") "list"))
    {"t" "list" "of" (get t "of") "items" []}
    (and (map? t) (= (get t "t") "rec"))
    {"t" "rec"
     "fields" (mapv (fn [fd]
                      {"k" (get fd "name")
                       "v" (zero (get fd "ty"))})
                    (get t "fields"))}
    :else (throw (ex-info "unknown type in zero" {:t t}))))

(defn eq-val [a b]
  (cond
    (and (integer? a) (integer? b)) (= a b)
    (and (string? a) (string? b)) (= a b)
    (and (boolean? a) (boolean? b)) (= a b)
    (and (map? a) (= (get a "t") "list")
         (map? b) (= (get b "t") "list"))
    (let [items-a (get a "items")
          items-b (get b "items")]
      (and (= (count items-a) (count items-b))
           (every? true? (map eq-val items-a items-b))))

    (and (map? a) (= (get a "t") "rec")
         (map? b) (= (get b "t") "rec"))
    (let [fa (into {} (map (fn [f] [(get f "k") (get f "v")]) (get a "fields")))
          fb (into {} (map (fn [f] [(get f "k") (get f "v")]) (get b "fields")))]
      (and (= (set (keys fa)) (set (keys fb)))
           (every? (fn [k] (eq-val (get fa k) (get fb k))) (keys fa))))

    :else false))

(defn field-of [v name]
  (when (and (map? v) (= (get v "t") "rec"))
    (first (keep (fn [f] (when (= (get f "k") name) (get f "v")))
                 (get v "fields")))))

(defn val-rank [v]
  (cond
    (nil? v) 0
    (boolean? v) 1
    (integer? v) 2
    (string? v) 3
    (and (map? v) (= (get v "t") "list")) 4
    (and (map? v) (= (get v "t") "rec")) 5
    :else 6))

(defn cmp-val [a b]
  (let [ra (val-rank a)
        rb (val-rank b)]
    (if-not (= ra rb)
      (if (< ra rb) -1 1)
      (cond
        (boolean? a) (if (= a b) 0 (if a 1 -1))
        (integer? a) (compare a b)
        (string? a) (compare a b)
        :else 0))))

(defn sort-items [items field dir]
  (let [seats (map-indexed (fn [idx item] {:idx idx :v item}) items)
        cmp (fn [a b]
              (let [va (field-of (:v a) field)
                    vb (field-of (:v b) field)
                    c (cmp-val va vb)]
                (if (= c 0)
                  (compare (:idx a) (:idx b))
                  (if (= dir "up") c (- c)))))]
    (mapv :v (sort cmp seats))))

(defn read-int [^String s]
  (if (or (nil? s) (empty? s))
    0
    (let [neg (= (nth s 0) \-)
          start (if neg 1 0)]
      (if (>= start (count s))
        0
        (loop [i start
               n 0.0]
          (if (< i (count s))
            (let [c #?(:clj (int (.charAt s i))
                       :cljs (.charCodeAt s i))]
              (if (or (< c 48) (> c 57))
                0
                (let [next-n (if (< n 4294967296.0)
                               (+ (* n 10) (- c 48))
                               n)]
                  (recur (inc i) next-n))))
            (clamp (if neg (- n) n))))))))

(defn bin [op l r]
  (cond
    (and (= op "+") (string? l) (string? r)) (str l r)
    (and (= op "+") (integer? l) (integer? r)) (clamp (+ (double l) (double r)))
    (and (= op "-") (integer? l) (integer? r)) (clamp (- (double l) (double r)))
    (and (= op "*") (integer? l) (integer? r)) (clamp (* (double l) (double r)))
    (and (= op "/") (integer? l) (integer? r)) (if (= r 0) 0 (clamp (quot l r)))
    (and (= op "%") (integer? l) (integer? r)) (if (= r 0) 0 (clamp (rem l r)))
    :else (throw (ex-info "unknown op or bad types" {:op op :l l :r r}))))

(defn apply-fn [f v]
  (if (string? f)
    (case f
      "id-str" v
      "upper" (.toUpperCase ^String v)
      "show-int" (str v)
      "show-bool" (if v "true" "false")
      "read-int" (read-int v)
      "count" (count (get v "items")))
    (let [fn-name (get f "fn")]
      (case fn-name
        "sort"
        (let [field (get f "field")
              dir (get f "dir")
              items (get v "items")
              el (get v "of")]
          {"t" "list"
           "of" el
           "items" (sort-items items field dir)})

        "project"
        (let [field (get f "field")
              items (get v "items")
              el (get v "of")
              field-type (some (fn [fd] (when (= (get fd "name") field) (get fd "ty")))
                               (get el "fields"))]
          {"t" "list"
           "of" field-type
           "items" (mapv (fn [item]
                           (let [got (field-of item field)]
                             (if (nil? got) (zero field-type) got)))
                         items)})

        "filter"
        (throw (ex-info "filter is evaluated in eval-expr" {}))
        
        (throw (ex-info "unknown function" {:f f}))))))

(defn eval-expr [x cell-lookup field-lookup]
  (cond
    (not (map? x)) x ;; a bare value is a literal (Haxe op-val canon); CLJ
                     ;; contains? on a string would throw, CLJS would nil it
    (contains? x "lit") (get x "lit")
    (contains? x "cell") (cell-lookup (get x "cell"))
    (contains? x "field") (field-lookup (get x "field"))
    (contains? x "op")
    (let [op (get x "op")
          l (eval-expr (get x "l") cell-lookup field-lookup)
          r (eval-expr (get x "r") cell-lookup field-lookup)]
      (bin op l r))
    (contains? x "fn")
    (let [f (get x "fn")
          of-expr (get x "of")]
      (if (and (map? f) (= (get f "fn") "filter"))
        (let [src-val (eval-expr of-expr cell-lookup field-lookup)
              items (get src-val "items")
              el (get src-val "of")
              field-name (get f "field")
              to-val (eval-expr (get f "to") cell-lookup field-lookup)
              filtered-items (filterv (fn [item]
                                        (let [got (field-of item field-name)]
                                          (and (some? got) (eq-val got to-val))))
                                      items)]
          {"t" "list" "of" el "items" filtered-items})
        (let [of-val (eval-expr of-expr cell-lookup field-lookup)]
          (apply-fn f of-val))))))

(defn expr-cells [x]
  (cond
    (contains? x "lit") []
    (contains? x "field") []
    (contains? x "cell") [(get x "cell")]
    (contains? x "op") (into (expr-cells (get x "l")) (expr-cells (get x "r")))
    (contains? x "fn") (let [f (get x "fn")]
                         (if (and (map? f) (= (get f "fn") "filter"))
                           (into (expr-cells (get x "of")) (expr-cells (get f "to")))
                           (expr-cells (get x "of"))))))

(defn topo-order [derived-from derived-sources]
  (let [in-degree (reduce (fn [acc cid]
                            (let [srcs (get derived-sources cid)
                                  deg (count (filter #(contains? derived-from %) srcs))]
                              (assoc acc cid deg)))
                          {}
                          (keys derived-from))
        queue (vec (filter #(= 0 (get in-degree %)) (keys derived-from)))]
    (loop [queue queue
           order []
           in-deg in-degree]
      (if (empty? queue)
        order
        (let [cid (first queue)
              next-queue (subvec queue 1)
              [next-queue' next-in-deg] (reduce
                                          (fn [[q idg] other]
                                            (let [srcs (get derived-sources other)]
                                              (if (some #{cid} srcs)
                                                (let [deg (dec (get idg other))]
                                                  [(if (= deg 0) (conj q other) q)
                                                   (assoc idg other deg)])
                                                [q idg])))
                                          [next-queue in-deg]
                                          (keys derived-from))]
          (recur next-queue' (conj order cid) next-in-deg))))))

(defn- seat [node-id slot]
  (str node-id "\t" slot))

(defn- seed [kinds paths slots n path-str]
  (let [nid (get n "id")
        k (get n "k")]
    (vswap! kinds assoc nid k)
    (vswap! paths assoc nid path-str)
    (cond
      (some #{k} ["stack" "each" "grid" "screen"])
      (let [kids (get n "kids")]
        (doseq [i (range (count kids))]
          (seed kinds paths slots (nth kids i) (str path-str ".kids[" i "]"))))

      (= k "text")
      (vswap! slots assoc (seat nid "text") (get n "content" ""))

      (= k "button")
      (vswap! slots assoc (seat nid "label") (get n "label" ""))

      :else nil)))

(defn- run-edges [state touched]
  (let [due (set touched)
        edges (:edges state)
        slots (volatile! (:slots state))
        evals (volatile! (:evals state))
        budget (:budget state)]
    (doseq [i (range (count edges))]
      (when (contains? due i)
        (let [e (nth edges i)
              src (get e "src")]
          (when (and (string? src) (not (clojure.string/starts-with? src ".")))
            (let [val (get (:cells state) src)
                  slot-val (apply-fn (get e "fn") val)
                  seat-id (seat (get e "dst") (get e "slot"))]
              (vswap! evals inc)
              (when (and budget (> @evals budget))
                (refuse "eval" "step budget exhausted"))
              (vswap! slots assoc seat-id slot-val))))))
    (assoc state :slots @slots :evals @evals)))

(defn init [doc]
  (let [cell-ty (volatile! {})
        cells (volatile! {})
        derived-from (volatile! {})
        derived-sources (volatile! {})
        derived-by-src (volatile! {})]
    (doseq [c (get doc "cells")]
      (let [cid (get c "id")
            cty (get c "ty")]
        (vswap! cell-ty assoc cid cty)
        (if-let [from (get c "from")]
          (do
            (vswap! derived-from assoc cid from)
            (let [srcs (expr-cells from)]
              (vswap! derived-sources assoc cid srcs)
              (vswap! cells assoc cid (zero cty))
              (doseq [src srcs]
                (vswap! derived-by-src update src (fn [old] (conj (or old []) cid))))))
          (vswap! cells assoc cid (get c "init")))))
    (let [derived-order (topo-order @derived-from @derived-sources)
          _ (doseq [cid derived-order]
              (let [from (get @derived-from cid)
                    val (eval-expr from (fn [c] (get @cells c)) (fn [f] (throw (ex-info "field in derived cell" {:field f}))))]
                (vswap! cells assoc cid val)))
          kinds (volatile! {})
          paths (volatile! {})
          slots (volatile! {})
          _ (seed kinds paths slots (get doc "root") "root")
          edges (get doc "edges" [])
          by-cell (volatile! {})
          _ (doseq [i (range (count edges))]
              (let [e (nth edges i)
                    src (get e "src")]
                (when (and (string? src) (not (clojure.string/starts-with? src ".")))
                  (vswap! by-cell update src (fn [old] (conj (or old []) i))))))
          rt {:app doc
              :cell-ty @cell-ty
              :cells @cells
              :slots @slots
              :kinds @kinds
              :paths @paths
              :by-cell @by-cell
              :edges edges
              :derived-from @derived-from
              :derived-sources @derived-sources
              :derived-by-src @derived-by-src
              :derived-order derived-order
              :evals 0
              :budget nil}]
      (run-edges rt (range (count edges))))))

(defn cell-val [rt cid]
  (get (:cells rt) cid))

(defn slot-val [rt nid slot]
  (get (:slots rt) (seat nid slot)))

(defn pulse [rt writes]
  (let [errors (volatile! [])]
    (doseq [i (range (count writes))]
      (let [w (nth writes i)
            cid (get w "cell")
            val (get w "val")]
        (cond
          (not (contains? (:cell-ty rt) cid))
          (vswap! errors conj {:path (str "writes[" i "].cell") :msg (str "no cell named \"" cid "\"")})

          :else
          (let [held (get (:cell-ty rt) cid)
                vty (ty-of-val val)]
            (cond
              (not (eq-ty vty held))
              (vswap! errors conj {:path (str "writes[" i "].val")
                                   :msg (str "cell \"" cid "\" is " (ty-name held)
                                             ", the write holds " (ty-name vty))})

              (contains? (:derived-from rt) cid)
              (vswap! errors conj {:path (str "writes[" i "].cell")
                                   :msg (str "cell \"" cid "\" is derived, only its sources may be written")})

              :else nil)))))
    (if (seq @errors)
      {:ok false :refusal (first @errors)}
      (let [cells (volatile! (:cells rt))
            changed (volatile! {})
            touched (volatile! [])]
        (doseq [w writes]
          (let [cid (get w "cell")
                val (get w "val")]
            (vswap! cells assoc cid val)
            (vswap! changed assoc cid true)
            (when-let [fed (get (:by-cell rt) cid)]
              (vswap! touched concat fed))))

        (doseq [cid (:derived-order rt)]
          (let [srcs (get (:derived-sources rt) cid)
                dirty (some #(contains? @changed %) srcs)]
            (when dirty
              (let [before (get @cells cid)
                    after (eval-expr (get (:derived-from rt) cid)
                                     (fn [c] (get @cells c))
                                     (fn [f] (throw (ex-info "field in derived cell" {:field f}))))]
                (when-not (eq-val before after)
                  (vswap! cells assoc cid after)
                  (vswap! changed assoc cid true)
                  (when-let [fed (get (:by-cell rt) cid)]
                    (vswap! touched concat fed)))))))

        (let [next-rt (assoc rt :cells @cells)]
          {:ok true :rt (run-edges next-rt @touched)})))))

(defn- parse-press-id [kinds nid]
  (if (contains? kinds nid)
    [nid nil]
    (let [cut (.lastIndexOf ^String nid "__")]
      (if (> cut 0)
        (let [base (.substring ^String nid 0 cut)
              row (.substring ^String nid (+ cut 2))]
          (if (contains? kinds base)
            [base row]
            [nid nil]))
        [nid nil]))))

(defn- find-node [n target-id]
  (if (= (get n "id") target-id)
    n
    (when-let [kids (get n "kids")]
      (some #(find-node % target-id) kids))))

(defn- row-field [rt name list-cell row]
  (if (or (nil? row) (nil? list-cell))
    (refuse "press.act" (str "field \"" name "\" has no row: this press came from no repeater"))
    (let [list-val (get (:cells rt) list-cell)
          item (resolve-path list-val [{"k" "key" "v" row}])]
      (if (nil? item)
        (refuse "press.act" (str "no row keyed \"" row "\""))
        (let [v (field-of item name)]
          (if (nil? v)
            (refuse "press.act" (str "row \"" row "\" carries no field \"" name "\""))
            v))))))

(defn- op-val [rt x list-cell row]
  (eval-expr x
             (fn [c] (get (:cells rt) c))
             (fn [name] (row-field rt name list-cell row))))

(defn resolve-path [val steps]
  (reduce (fn [cur step]
            (when cur
              (case (get step "k")
                "field" (field-of cur (get step "v"))
                "key" (let [k (get step "v")]
                        (when (= (get cur "t") "list")
                          (some (fn [item]
                                  (when (= (item-key item) k)
                                    item))
                                (get cur "items"))))
                nil)))
          val
          steps))

(defn patch-in [val steps to]
  (if (empty? steps)
    to
    (let [step (first steps)
          rest-steps (rest steps)
          sk (get step "k")
          sv (get step "v")]
      (cond
        (and (= sk "field") (= (get val "t") "rec"))
        (let [fields (get val "fields")
              target-idx (some (fn [[idx f]] (when (= (get f "k") sv) idx))
                               (map-indexed vector fields))]
          (if target-idx
            (let [sub (patch-in (get (nth fields target-idx) "v") rest-steps to)]
              (if (nil? sub)
                nil
                (assoc val "fields" (assoc fields target-idx {"k" sv "v" sub}))))
            nil))

        (and (= sk "key") (= (get val "t") "list"))
        (let [items (get val "items")
              target-idx (some (fn [[idx item]] (when (= (item-key item) sv) idx))
                               (map-indexed vector items))]
          (if target-idx
            (let [sub (patch-in (nth items target-idx) rest-steps to)]
              (if (nil? sub)
                nil
                (assoc val "items" (assoc items target-idx sub))))
            nil))

        :else nil))))

(defn- put-field [fs f]
  (let [idx (first (keep-indexed (fn [i x] (when (= (get x "k") (get f "k")) i)) fs))]
    (if (nil? idx)
      (conj fs f)
      (assoc fs idx f))))

(defn- bind-row [path row]
  (let [root (get path "root")
        steps (get path "steps" [])
        bound-steps (mapv (fn [s]
                            (if (= (get s "k") "row")
                              {"k" "key" "v" (or row "")}
                              s))
                          steps)]
    {"root" root "steps" bound-steps}))

(defn- flip [v]
  (if (boolean? v)
    (not v)
    (throw (ex-info "gate 2 admitted toggle on non-bool" {:v v}))))

(defn- incr-val [v]
  (if (integer? v)
    (clamp (inc v))
    (throw (ex-info "gate 2 admitted incr on non-int" {:v v}))))

(defn- write-action [rt act row]
  (let [act-type (get act "a")
        cell (get act "cell")]
    (case act-type
      "set" [{"cell" cell "val" (get act "to")}]

      "toggle"
      (let [path (get act "path")
            p (bind-row path row)
            p-root (get p "root")
            p-steps (get p "steps")
            cur (resolve-path (get (:cells rt) p-root) p-steps)]
        (if (nil? cur)
          (refuse "press.act.path" (str "toggle resolves nothing in cell \"" p-root "\""))
          (let [next-val (patch-in (get (:cells rt) p-root) p-steps (flip cur))]
            (if (nil? next-val)
              (refuse "press.act.path" (str "toggle resolves nothing in cell \"" p-root "\""))
              [{"cell" p-root "val" next-val}]))))

      "incr"
      [{"cell" cell "val" (incr-val (get (:cells rt) cell))}]

      "append"
      (let [list-cell (get act "list")
            seq-cell (get act "seq")
            cur-list (get (:cells rt) list-cell)
            items (vec (get cur-list "items" []))
            n (get (:cells rt) seq-cell)
            list-type (get (:cell-ty rt) list-cell)
            elem-type (get list-type "of")
            new-fields (volatile! (get (zero elem-type) "fields"))
            _ (vswap! new-fields put-field {"k" "key" "v" (str "i" n)})
            _ (doseq [f (get act "fields")]
                (let [fname (get f "name")
                      fval (op-val rt (get f "from") list-cell row)]
                  (vswap! new-fields put-field {"k" fname "v" fval})))
            new-rec {"t" "rec" "fields" @new-fields}
            updated-items (conj items new-rec)
            out (volatile! [{"cell" list-cell "val" (assoc cur-list "items" updated-items)}
                            {"cell" seq-cell "val" (incr-val n)}])]
        (doseq [f (get act "fields")]
          (let [from (get f "from")]
            (when (contains? from "cell")
              (let [c (get from "cell")
                    zero-val (zero (get (:cell-ty rt) c))]
                (vswap! out conj {"cell" c "val" zero-val})))))
        @out)

      "drop"
      (let [list-cell (get act "list")
            key-expr (get act "key")
            cur-list (get (:cells rt) list-cell)
            items (get cur-list "items" [])
            k (let [kv (op-val rt key-expr list-cell row)]
                (if (string? kv)
                  kv
                  (refuse "press.act.key" (str "drop names a row by key, the operand held " (ty-name (ty-of-val kv))))))
            kept (filterv (fn [item] (not= (item-key item) k)) items)]
        (if (= (count kept) (count items))
          (refuse "press.act.key" (str "no row keyed \"" k "\""))
          [{"cell" list-cell "val" (assoc cur-list "items" kept)}]))

      "patch"
      (let [path (get act "path")
            p (bind-row path row)
            p-root (get p "root")
            p-steps (get p "steps")
            to-val (op-val rt (get act "to") nil row)
            next-val (patch-in (get (:cells rt) p-root) p-steps to-val)]
        (if (nil? next-val)
          (refuse "press.act.path" (str "patch resolves nothing in cell \"" p-root "\""))
          [{"cell" p-root "val" next-val}]))

      "move"
      (let [from-cell (get act "from")
            to-cell (get act "to")
            key-val (get act "key")
            before-val (get act "before")
            fcur (get (:cells rt) from-cell)
            tcur (get (:cells rt) to-cell)
            fitems (get fcur "items" [])
            moving (volatile! nil)
            kept (filterv (fn [v]
                            (let [match (= (item-key v) key-val)]
                              (when match (vreset! moving v))
                              (not match)))
                          fitems)
            titems (if (= from-cell to-cell)
                     kept
                     (vec (get tcur "items" [])))]
        (if @moving
          (let [updated-titems
                (if before-val
                  (let [res (volatile! [])]
                    (doseq [v titems]
                      (if (= (item-key v) before-val)
                        (do
                          (vswap! res conj @moving)
                          (vswap! res conj v))
                        (vswap! res conj v)))
                    @res)
                  (conj titems @moving))]
            [{"cell" from-cell "val" (assoc fcur "items" kept)}
             {"cell" to-cell "val" (assoc tcur "items" updated-titems)}])
          [{"cell" from-cell "val" fcur}
           {"cell" to-cell "val" tcur}])))))

(defn press [rt id]
  (try
    (let [[nid row] (parse-press-id (:kinds rt) id)]
      (if-not (contains? (:kinds rt) nid)
        {:ok false :refusal {:gate :g2 :path "press.id" :msg (str "no node named \"" nid "\"")}}
        (let [node (find-node (get-in rt [:app "root"]) nid)
              k (get node "k")]
          (if (= k "button")
            (let [act (get node "act")
                  writes (write-action rt act row)]
              (pulse rt writes))
            {:ok false :refusal {:gate :g2 :path (get (:paths rt) nid)
                                 :msg (str "\"" nid "\" is "
                                           (case k
                                             "stack" "a stack"
                                             "text" "a text"
                                             "button" "a button"
                                             "input" "an input"
                                             "each" "a repeater"
                                             "img" "an image"
                                             "grid" "a grid"
                                             "screen" "a router"
                                             "a")
                                           " node; only buttons press")}}))))
    #?(:clj (catch clojure.lang.ExceptionInfo e
              (let [data (ex-data e)]
                (if (= (:gate data) :g2)
                  {:ok false :refusal data}
                  (throw e))))
       :cljs (catch :default e
               (let [data (ex-data e)]
                 (if (= (:gate data) :g2)
                   {:ok false :refusal data}
                   (throw e)))))))


(defn edit [rt id text]
  (if-not (contains? (:kinds rt) id)
    {:ok false :refusal {:gate :g2 :path "edit.id" :msg (str "no node named \"" id "\"")}}
    (let [node (find-node (get-in rt [:app "root"]) id)
          k (get node "k")]
      (if (= k "input")
        (let [cell (get node "cell")
              writes [{"cell" cell "val" text}]]
          (pulse rt writes))
        {:ok false :refusal {:gate :g2 :path (get (:paths rt) id)
                             :msg (str "\"" id "\" is "
                                       (case k
                                         "stack" "a stack"
                                         "text" "a text"
                                         "button" "a button"
                                         "input" "an input"
                                         "each" "a repeater"
                                         "img" "an image"
                                         "grid" "a grid"
                                         "screen" "a router"
                                         "a")
                                       " node; only inputs edit")}}))))

(defn step [rt now]
  (let [clock-cell (get-in rt [:app "clock"])]
    (if (nil? clock-cell)
      rt
      (let [res (pulse rt [{"cell" clock-cell "val" now}])]
        (if (:ok res)
          (:rt res)
          (throw (ex-info "clock tick refused" (:refusal res))))))))

(defn eval-doc [doc events budget]
  (let [initial-rt (assoc (init doc) :budget budget)]
    (loop [evts events
           rt initial-rt]
      (if (empty? evts)
        rt
        (let [evt (first evts)
              op-val (or (get evt :op) (get evt "op"))
              op (cond
                   (keyword? op-val) op-val
                   (string? op-val) (keyword op-val)
                   :else op-val)
              id (or (get evt :id) (get evt "id"))
              text (or (get evt :text) (get evt "text"))
              dt (or (get evt :dt) (get evt "dt"))]
          (case op
            :press
            (let [res (press rt id)]
              (if (:ok res)
                (recur (rest evts) (:rt res))
                (throw (ex-info "eval refused" (:refusal res)))))

            :edit
            (let [res (edit rt id text)]
              (if (:ok res)
                (recur (rest evts) (:rt res))
                (throw (ex-info "eval refused" (:refusal res)))))

            :tick
            (let [clock-cell (get-in rt [:app "clock"])
                  current-now (get (:cells rt) clock-cell 0)
                  next-now (+ current-now dt)
                  next-rt (step rt next-now)]
              (recur (rest evts) next-rt))

            ;; Golem events (SPEC 05) — provenance markers, not runtime ops.
            ;; They carry :who :golem in the envelope; the kernel fold passes
            ;; through them so the single ledger stays the one state channel.
            (:golem-propose :golem-accept :golem-refuse)
            (recur (rest evts) rt)

            (throw (ex-info "unknown event op" {:evt evt}))))))))

(defn- field-slot [rt nid slot item]
  (if (nil? item)
    nil
    (first (keep (fn [e]
                   (when (and (= (get e "dst") nid) (= (get e "slot") slot))
                     (let [src (get e "src")]
                       (when (map? src)
                         (let [fname (get src "field")
                               v (field-of item fname)]
                           (when (some? v)
                             (apply-fn (get e "fn") v)))))))
                 (get-in rt [:app "edges"])))))

(defn- said [rt nid slot txt-map item]
  (if-let [live (field-slot rt nid slot item)]
    live
    (if-let [t (get txt-map nid)]
      t
      (get (:slots rt) (seat nid slot) ""))))

(defn- scoped-id [id item]
  (let [k (field-of item "key")]
    (if (string? k)
      (str id "__" k)
      id)))

(defn- fold-kind [rt k nid txt-map item]
  (case k
    "text" {"content" (said rt nid "text" txt-map item)}
    "button" {"label" (said rt nid "label" txt-map item)
              "act" (get (find-node (get-in rt [:app "root"]) nid) "act")}
    "input" (let [n (find-node (get-in rt [:app "root"]) nid)]
              {"cell" (get n "cell") "placeholder" (get n "placeholder")})
    "img" (let [n (find-node (get-in rt [:app "root"]) nid)]
            {"src" (get n "src") "alt" (if (contains? txt-map nid) (get txt-map nid) (get n "alt"))})
    "stack" (let [n (find-node (get-in rt [:app "root"]) nid)]
              {"dir" (get n "dir") "gap" (get n "gap")
               "kids" (fold-kids rt (get n "kids") txt-map item)})
    "grid" (let [n (find-node (get-in rt [:app "root"]) nid)]
             {"cols" (get n "cols") "gap" (get n "gap")
              "kids" (fold-kids rt (get n "kids") txt-map item)})
    "each" (let [n (find-node (get-in rt [:app "root"]) nid)
                 src (get n "src")
                 list-val (get (:cells rt) src)
                 items (get list-val "items" [])
                 tmpl (sort-by #(get % "pos") (get n "kids"))
                 rows (volatile! [])]
             (doseq [item items]
               (doseq [e tmpl]
                 (vswap! rows conj (fold-kid rt e txt-map item (count @rows)))))
             {"dir" "v" "gap" "within-group" "kids" @rows})

    "screen" (let [n (find-node (get-in rt [:app "root"]) nid)
                   at (get n "at")
                   cur-screen (get (:cells rt) at "")
                   kids (get n "kids")
                   only (some #(when (= (get % "id") cur-screen) %) kids)]
               {"at" at
                "kids" (if only [(fold-kid rt only txt-map item 0)] [])})))

(defn- fold-kid [rt e txt-map item at]
  (let [nid (get e "id")
        pos #?(:clj (format "%08d" at)
               :cljs (.padStart (str at) 8 "0"))
        k (get e "k")
        folded-kind (fold-kind rt k nid txt-map item)]
    (merge {"id" (if (nil? item) nid (scoped-id nid item))
            "pos" pos
            "k" (if (= k "each") "stack" k)}
           folded-kind
           (when-let [st (get e "style")] {"style" st}))))

(defn- fold-kids [rt kids txt-map item]
  (let [sorted (sort-by #(get % "pos") kids)]
    (vec (map-indexed (fn [idx kid]
                        (fold-kid rt kid txt-map item idx))
                      sorted))))

(defn fold-app [rt txt-map]
  (let [cells (mapv (fn [c]
                      (let [cid (get c "id")
                            cty (get c "ty")]
                        {"id" cid
                         "ty" cty
                         "init" (get (:cells rt) cid (zero cty))}))
                    (get-in rt [:app "cells"]))
        rk (get-in rt [:app "root" "k"])]
    {"v" (get-in rt [:app "v"])
     "cells" cells
     "edges" []
     "root" (merge {"id" (get-in rt [:app "root" "id"])
                    "k" (if (= rk "each") "stack" rk)}
                   (fold-kind rt rk (get-in rt [:app "root" "id"]) txt-map nil)
                   (when-let [st (get-in rt [:app "root" "style"])] {"style" st}))}))

(defn- said-view [rt nid slot item]
  (if-let [live (field-slot rt nid slot item)]
    live
    (get (:slots rt) (seat nid slot) "")))

(defn- bound-view [v]
  (if (string? v)
    v
    (throw (ex-info "gate 2 admitted an input on non-str" {:v v}))))

(defn- child-view [rt e item]
  (let [nid (get e "id")
        pos (get e "pos")
        k (get e "k")
        m (volatile! {"id" (if (nil? item) nid (str nid "__" (key-of item)))
                      "k" k
                      "pos" pos})]
    (when-let [st (get e "style")]
      (vswap! m assoc "style" st))
    (case k
      "stack"
      (do
        (vswap! m assoc "dir" (get e "dir"))
        (vswap! m assoc "gap" (get e "gap"))
        (vswap! m assoc "kids" (mapv #(child-view rt % item) (get e "kids"))))

      "grid"
      (do
        (vswap! m assoc "cols" (get e "cols"))
        (vswap! m assoc "gap" (get e "gap"))
        (vswap! m assoc "kids" (mapv #(child-view rt % item) (get e "kids"))))

      "img"
      (do
        (vswap! m assoc "src" (get e "src"))
        (vswap! m assoc "alt" (get e "alt")))

      "text"
      (vswap! m assoc "content" (said-view rt nid "text" item))

      "button"
      (do
        (vswap! m assoc "label" (said-view rt nid "label" item))
        (vswap! m assoc "act" (get e "act")))

      "input"
      (do
        (vswap! m assoc "cell" (get e "cell"))
        (vswap! m assoc "placeholder" (get e "placeholder"))
        (vswap! m assoc "value" (bound-view (get (:cells rt) (get e "cell")))))

      "each"
      (let [src (get e "src")
            items (get (get (:cells rt) src) "items" [])
            sorted-kids (sort-by #(get % "pos") (get e "kids"))
            kids-views (volatile! [])]
        (doseq [it items]
          (doseq [kid sorted-kids]
            (vswap! kids-views conj (child-view rt kid it))))
        (vswap! m assoc "src" src)
        (vswap! m assoc "kids" @kids-views))

      "screen"
      (let [at (get e "at")
            cur-screen (get (:cells rt) at "")
            kids (get e "kids")
            only (some #(when (= (get % "id") cur-screen) %) kids)]
        (vswap! m assoc "at" at)
        (vswap! m assoc "kids" (if only [(child-view rt only item)] []))))
    @m))

(defn- key-of [item]
  (let [k (field-of item "key")]
    (if (string? k) k "?")))

(defn render-view [rt]
  (let [root (get-in rt [:app "root"])
        nid (get root "id")
        k (get root "k")
        m (volatile! {"id" nid "k" k})]
    (when-let [st (get root "style")]
      (vswap! m assoc "style" st))
    (case k
      "stack"
      (do
        (vswap! m assoc "dir" (get root "dir"))
        (vswap! m assoc "gap" (get root "gap"))
        (vswap! m assoc "kids" (mapv #(child-view rt % nil) (get root "kids"))))

      "grid"
      (do
        (vswap! m assoc "cols" (get root "cols"))
        (vswap! m assoc "gap" (get root "gap"))
        (vswap! m assoc "kids" (mapv #(child-view rt % nil) (get root "kids"))))

      "img"
      (do
        (vswap! m assoc "src" (get root "src"))
        (vswap! m assoc "alt" (get root "alt")))

      "text"
      (vswap! m assoc "content" (said-view rt nid "text" nil))

      "button"
      (do
        (vswap! m assoc "label" (said-view rt nid "label" nil))
        (vswap! m assoc "act" (get root "act")))

      "input"
      (do
        (vswap! m assoc "cell" (get root "cell"))
        (vswap! m assoc "placeholder" (get root "placeholder"))
        (vswap! m assoc "value" (bound-view (get (:cells rt) (get root "cell")))))

      "each"
      (let [src (get root "src")
            items (get (get (:cells rt) src) "items" [])
            sorted-kids (sort-by #(get % "pos") (get root "kids"))
            kids-views (volatile! [])]
        (doseq [it items]
          (doseq [kid sorted-kids]
            (vswap! kids-views conj (child-view rt kid it))))
        (vswap! m assoc "src" src)
        (vswap! m assoc "kids" @kids-views))

      "screen"
      (let [at (get root "at")
            cur-screen (get (:cells rt) at "")
            kids (get root "kids")
            only (some #(when (= (get % "id") cur-screen) %) kids)]
        (vswap! m assoc "at" at)
        (vswap! m assoc "kids" (if only [(child-view rt only nil)] []))))
    (to-json-str @m)))

(defn state-hash [s]
  (let [len (count s)]
    (loop [i 0
           acc 0]
      (if (< i len)
        (let [c #?(:clj (int (.charAt s i))
                   :cljs (.charCodeAt s i))]
          (recur (inc i) (bit-and (+ (* acc 31) c) 0x3FFFFFFF)))
        acc))))

(defn get-state-hash [rt]
  (state-hash (to-json-str (fold-app rt {}))))

(def expected-hashes
  {"board" 731695905
   "brand" 1068874117
   "cargo" 1003131478
   "cart" 1065361116
   "clock" 240479076
   "desk" 292961580
   "feat" 1034798921
   "feed" 52891844
   "field" 343922787
   "foot" 814717747
   "gallery" 948521415
   "hero" 190980484
   "hours" 554172377
   "menu" 1027937855
   "price" 967843893
   "queue" 366908999
   "split" 645705744
   "stock" 121491037
   "studio" 916854693
   "todos" 993568028
   "tracker" 445655985})
