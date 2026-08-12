(ns valoric.kernel-test
  (:require [clojure.test :refer [deftest is]]
            [valoric.kernel :as k]))

(deftest vocabularies-are-closed
  (is (every? keyword? k/node-kinds))
  (is (every? keyword? k/action-data))
  (is (every? keyword? k/types))
  (is (every? keyword? k/prop-names)))

(deftest no-open-unions
  (is (empty? (filter #{:other :any :custom :extend} k/prop-names))))

(deftest ir-version-is-closed
  (is (integer? k/ir-version))
  (is (= 1 k/ir-version)))

(deftest spec-literal-sets
  (is (= #{:col :row :txt :btn :input :each :img :grid :screens} k/node-kinds))
  (is (= #{:set :show :hide :goto :press :nav} k/action-data))
  (is (= #{:str :int :bool :float} k/types)))

;; ── Helper fixtures for the evaluator ───────────────────────────────────────

(defn- diamond []
  {"v" 0
   "cells" [{"id" "s" "ty" "str" "init" "hi"}
            {"id" "o" "ty" "int" "init" 1}]
   "edges" [{"src" "s" "fn" "id-str" "dst" "t1" "slot" "text"}
            {"src" "s" "fn" "upper" "dst" "t2" "slot" "text"}]
   "root" {"id" "col" "k" "stack" "dir" "v" "gap" "micro"
           "kids" [{"id" "t1" "pos" "a0" "k" "text" "content" ""}
                   {"id" "t2" "pos" "aG" "k" "text" "content" ""}
                   {"id" "t3" "pos" "az" "k" "text" "content" "static"}]}})

(defn- counter-app []
  {"v" 0
   "cells" [{"id" "count" "ty" "int" "init" 0}]
   "edges" [{"src" "count" "fn" "show-int" "dst" "cnt" "slot" "text"}]
   "root" {"id" "col" "k" "stack" "dir" "v" "gap" "within-group"
           "kids" [{"id" "cnt" "pos" "a0" "k" "text" "content" "0"}
                   {"id" "inc" "pos" "aG" "k" "button" "label" "+1"
                    "act" {"a" "incr" "cell" "count"}}]}})

(defn- clock-app []
  {"v" 0
   "cells" [{"id" "count" "ty" "int" "init" 0}
            {"id" "t" "ty" "int" "init" 0}]
   "edges" [{"src" "t" "fn" "show-int" "dst" "ms" "slot" "text"}]
   "root" {"id" "col" "k" "stack" "dir" "v" "gap" "within-group"
           "kids" [{"id" "ms" "pos" "a0" "k" "text" "content" "0"}
                   {"id" "inc" "pos" "aG" "k" "button" "label" "+1"
                    "act" {"a" "incr" "cell" "count"}}]}
   "clock" "t"})

(defn- tip-app []
  {"v" 0
   "cells" [{"id" "bill" "ty" "str" "init" "0"}
            {"id" "rate" "ty" "int" "init" 15}
            {"id" "tip" "ty" "int"
             "from" {"op" "/"
                     "l" {"op" "*" "l" {"fn" "read-int" "of" {"cell" "bill"}} "r" {"cell" "rate"}}
                     "r" {"lit" 100}}}
            {"id" "label" "ty" "str"
             "from" {"op" "+" "l" {"fn" "show-int" "of" {"cell" "tip"}} "r" {"lit" " (15%)"}}}]
   "edges" [{"src" "tip" "fn" "show-int" "dst" "tip-val" "slot" "text"}
            {"src" "label" "fn" "id-str" "dst" "tip-label" "slot" "text"}]
   "root" {"id" "col" "k" "stack" "dir" "v" "gap" "within-group"
           "kids" [{"id" "tip-label" "pos" "a0" "k" "text" "content" "0 (15%)"}
                   {"id" "tip-val" "pos" "aG" "k" "text" "content" "0"}
                   {"id" "inp" "pos" "az" "k" "input" "cell" "bill" "placeholder" "bill"}]}})

(defn- kitchen-app []
  {"v" 0
   "cells" [{"id" "s" "ty" "str" "init" "hi"}
            {"id" "n" "ty" "int" "init" 7}
            {"id" "b" "ty" "bool" "init" true}]
   "edges" [{"src" "s" "fn" "id-str" "dst" "t1" "slot" "text"}
            {"src" "n" "fn" "show-int" "dst" "t2" "slot" "text"}
            {"src" "b" "fn" "show-bool" "dst" "t3" "slot" "text"}
            {"src" "s" "fn" "upper" "dst" "put" "slot" "label"}]
   "root" {"id" "col" "k" "stack" "dir" "v" "gap" "between-sections"
           "kids" [{"id" "t1" "pos" "a0" "k" "text" "content" ""}
                   {"id" "t2" "pos" "aG" "k" "text" "content" ""}
                   {"id" "t3" "pos" "az" "k" "text" "content" ""}
                   {"id" "put" "pos" "aG0" "k" "button" "label" "" "act" {"a" "set" "cell" "s" "to" "x"}}
                   {"id" "tog" "pos" "aGG" "k" "button" "label" "T" "act" {"a" "toggle" "path" {"root" "b" "steps" []}}}
                   {"id" "inc" "pos" "aGz" "k" "button" "label" "+" "act" {"a" "incr" "cell" "n"}}
                   {"id" "in" "pos" "b0" "k" "input" "cell" "s" "placeholder" "type"}
                   {"id" "row" "pos" "bG" "k" "stack" "dir" "h" "gap" "micro"
                    "kids" [{"id" "t4" "pos" "a0" "k" "text" "content" "deep"}]}]}})

;; ── The Test Suite ──────────────────────────────────────────────────────────

(deftest test-genesis
  (let [rt (k/init (counter-app))]
    (is (= 0 (k/cell-val rt "count")))
    (is (= "0" (k/slot-val rt "cnt" "text")))
    (is (nil? (k/cell-val rt "nope")))
    (is (nil? (k/slot-val rt "cnt" "label")))))

(deftest test-unwritten
  (let [rt (k/init (kitchen-app))]
    (is (= "deep" (k/slot-val rt "t4" "text")))
    (is (= "T" (k/slot-val rt "tog" "label")))
    (is (= "HI" (k/slot-val rt "put" "label")))
    (is (= "7" (k/slot-val rt "t2" "text")))
    (is (= "true" (k/slot-val rt "t3" "text")))
    (is (nil? (k/slot-val rt "cnt" "text")))
    (is (nil? (k/slot-val rt "t4" "label")))
    (is (nil? (k/slot-val rt "in" "text")))
    (is (nil? (k/slot-val rt "col" "text")))))

(deftest test-glitch-freedom
  (let [rt (k/init (diamond))
        res1 (k/pulse rt [{"cell" "s" "val" "ok"}])
        _ (is (:ok res1))
        rt2 (:rt res1)]
    (is (= "ok" (k/slot-val rt2 "t1" "text")))
    (is (= "OK" (k/slot-val rt2 "t2" "text")))

    (let [res2 (k/pulse rt2 [{"cell" "s" "val" "a"} {"cell" "s" "val" "b"}])
          _ (is (:ok res2))
          rt3 (:rt res2)]
      (is (= "b" (k/slot-val rt3 "t1" "text")))

      (let [res3 (k/pulse rt3 [{"cell" "o" "val" 9}])
            _ (is (:ok res3))
            rt4 (:rt res3)]
        (is (= 9 (k/cell-val rt4 "o")))
        (is (= "b" (k/slot-val rt4 "t1" "text")))))))

(deftest test-snapshots
  (let [rt1 (k/init (diamond))
        res1 (k/pulse rt1 [{"cell" "s" "val" "new"}])
        _ (is (:ok res1))
        rt2 (:rt res1)]
    (is (= "hi" (k/slot-val rt1 "t1" "text")))
    (is (= "new" (k/slot-val rt2 "t1" "text")))
    (is (= "hi" (k/cell-val rt1 "s")))
    (is (= "new" (k/cell-val rt2 "s")))

    (let [res2 (k/pulse rt1 [{"cell" "s" "val" "other"}])
          _ (is (:ok res2))
          rt3 (:rt res2)]
      (is (= "new" (k/slot-val rt2 "t1" "text")))
      (is (= "other" (k/slot-val rt3 "t1" "text")))
      (is (= "hi" (k/slot-val rt1 "t1" "text"))))))

(deftest test-bad-writes
  (let [rt (k/init (diamond))]
    (is (not (:ok (k/pulse rt [{"cell" "zz" "val" 1}]))))
    (is (not (:ok (k/pulse rt [{"cell" "s" "val" 1}]))))
    (let [res (k/pulse rt [{"cell" "o" "val" 5} {"cell" "s" "val" 5}])]
      (is (not (:ok res)))
      (is (= 1 (k/cell-val rt "o"))))))

(deftest test-derived-init
  (let [rt (k/init (tip-app))]
    (is (= 0 (k/cell-val rt "tip")))
    (is (= "0 (15%)" (k/slot-val rt "tip-label" "text")))

    (let [res (k/pulse rt [{"cell" "bill" "val" "100"}])
          _ (is (:ok res))
          rt2 (:rt res)]
      (is (= 15 (k/cell-val rt2 "tip")))
      (is (= "15" (k/slot-val rt2 "tip-val" "text")))
      (is (= "15 (15%)" (k/slot-val rt2 "tip-label" "text")))

      (let [res2 (k/pulse rt2 [{"cell" "rate" "val" 20}])
            _ (is (:ok res2))
            rt3 (:rt res2)]
        (is (= 20 (k/cell-val rt3 "tip")))

        (let [res3 (k/pulse rt3 [{"cell" "bill" "val" "7"}])
              _ (is (:ok res3))
              rt4 (:rt res3)]
          ;; 7 * 20 / 100 = 1.4 -> truncates to 1
          (is (= 1 (k/cell-val rt4 "tip"))))))))

(deftest test-derived-unchanged
  (let [app {"v" 0
             "cells" [{"id" "x" "ty" "int" "init" 5}
                      {"id" "d" "ty" "int" "from" {"op" "*" "l" {"cell" "x"} "r" {"lit" 0}}}]
             "edges" [{"src" "d" "fn" "show-int" "dst" "t" "slot" "text"}]
             "root" {"id" "t" "k" "text"}}
        rt (k/init app)
        res (k/pulse rt [{"cell" "x" "val" 100}])
        _ (is (:ok res))
        rt2 (:rt res)]
    (is (= 0 (k/cell-val rt2 "d")))))

(deftest test-derived-write-refusal
  (let [app {"v" 0
             "cells" [{"id" "x" "ty" "int" "init" 5}
                      {"id" "d" "ty" "int" "from" {"cell" "x"}}]
             "edges" []
             "root" {"id" "t" "k" "text"}}
        rt (k/init app)]
    (is (not (:ok (k/pulse rt [{"cell" "d" "val" 99}]))))))

(deftest test-clocks
  (let [rt (k/init (clock-app))
        before (k/cell-val rt "count")
        deltas [16 16 17 16 33 16]
        final-rt (reduce (fn [state dt]
                           (let [now (k/cell-val state "t")
                                 res (k/pulse state [{"cell" "t" "val" (+ now dt)}])]
                             (is (:ok res))
                             (:rt res)))
                         rt
                         deltas)]
    (is (= 114 (k/cell-val final-rt "t")))
    (is (= before (k/cell-val final-rt "count")))
    (is (= "114" (k/slot-val final-rt "ms" "text")))))

(deftest test-predicate-dependency
  (let [rec-ty {"t" "rec" "fields" [{"name" "key" "ty" "str"} {"name" "tag" "ty" "str"}]}
        row (fn [k tag] {"t" "rec" "fields" [{"k" "key" "v" k} {"k" "tag" "v" tag}]})
        items [(row "x" "a") (row "y" "b") (row "z" "a")]
        app {"v" 0
             "cells" [{"id" "list" "ty" {"t" "list" "of" rec-ty} "init" {"t" "list" "of" rec-ty "items" items}}
                      {"id" "sel" "ty" "str" "init" "a"}
                      {"id" "p" "ty" "str" "from" {"cell" "sel"}}
                      {"id" "view" "ty" {"t" "list" "of" rec-ty}
                       "from" {"fn" {"fn" "filter" "field" "tag" "to" {"cell" "p"}} "of" {"cell" "list"}}}
                      {"id" "n" "ty" "int" "from" {"fn" "count" "of" {"cell" "view"}}}
                      {"id" "shown" "ty" "str" "from" {"fn" "show-int" "of" {"cell" "n"}}}]
             "edges" [{"src" "shown" "fn" "id-str" "dst" "t" "slot" "text"}]
             "root" {"id" "t" "k" "text"}}
        rt (k/init app)]
    (is (= "2" (k/slot-val rt "t" "text")))

    (let [res1 (k/pulse rt [{"cell" "list" "val" {"t" "list" "of" rec-ty "items" (conj items (row "w" "b") (row "v" "b"))}}
                            {"cell" "sel" "val" "b"}])
          _ (is (:ok res1))
          both (:rt res1)]
      (is (= "3" (k/slot-val both "t" "text")))

      (let [res2 (k/pulse rt [{"cell" "sel" "val" "b"}])
            _ (is (:ok res2))
            only (:rt res2)]
        (is (= "1" (k/slot-val only "t" "text")))))))

(deftest test-one-meaning
  (is (= 15 (k/read-int "15")))
  (is (= -12 (k/read-int "-12")))
  (is (= 0 (k/read-int "x")))
  (is (= 0 (k/read-int "1.5"))))

;; ── Append zero-fill regression (task 3, kernel.cljc:596) ──────────────────
;; The Haxe canon (Eval.hx AAppend): the new record starts from Ir.zero(elem),
;; the key is issued in place, then each act field overwrites in place. The
;; port skipped the zero-fill, so a fresh item carried no "done" field and the
;; next toggle refused ("toggle resolves nothing in cell …").

(defn- tracker-app []
  (let [rec-ty {"t" "rec"
                "fields" [{"name" "done" "ty" "bool"}
                          {"name" "key" "ty" "str"}
                          {"name" "txt" "ty" "str"}]}
        list-ty {"t" "list" "of" rec-ty}]
    {"v" 0
     "cells" [{"id" "habits" "ty" list-ty "init" {"t" "list" "of" rec-ty "items" []}}
              {"id" "draft" "ty" "str" "init" ""}
              {"id" "seq" "ty" "int" "init" 0}]
     "edges" [{"src" ".txt" "fn" "id-str" "dst" "name" "slot" "text"}
              {"src" ".done" "fn" "show-bool" "dst" "mark" "slot" "label"}]
     "root" {"id" "app" "k" "stack" "dir" "v" "gap" "within-group"
             "kids" [{"id" "new" "k" "input" "cell" "draft" "placeholder" "Habit"}
                     {"id" "add" "k" "button" "label" "Add"
                      "act" {"a" "append" "list" "habits" "seq" "seq"
                             "fields" [{"name" "txt" "from" {"cell" "draft"}}]}}
                     {"id" "list" "k" "each" "src" "habits"
                      "kids" [{"id" "mark" "k" "button" "label" ""
                               "act" {"a" "toggle" "path" {"root" "habits"
                                                           "steps" [{"k" "row" "v" ""}
                                                                    {"k" "field" "v" "done"}]}}}
                              {"id" "del" "k" "button" "label" "Drop"
                               "act" {"a" "drop" "list" "habits" "key" {"field" "key"}}}]}]}}))

(defn- habit-item [rt]
  (first (get (k/cell-val rt "habits") "items")))

(deftest append-zero-fills-then-toggle-lands
  (let [doc (tracker-app)
        rt1 (k/init doc)
        res1 (k/edit rt1 "new" "go jogging")
        _ (is (:ok res1))
        res2 (k/press (:rt res1) "add")
        _ (is (:ok res2))
        rt3 (:rt res2)
        habit (habit-item rt3)]
    (is (= "i0" (k/item-key habit)))
    (is (= 3 (count (get habit "fields"))) "zero-fill: done + key + txt, no dup")
    (is (= "go jogging" (k/field-of habit "txt")))
    (is (= false (k/field-of habit "done")) "zero-fill: done present, false")

    (let [res3 (k/press rt3 "mark__i0")]
      (is (:ok res3) "toggle on a fresh item lands")
      (is (= true (k/field-of (habit-item (:rt res3)) "done"))))

    (let [res4 (k/press rt3 "del__i0")]
      (is (:ok res4) "drop on a fresh item lands")
      (is (= 0 (count (get (k/cell-val (:rt res4) "habits") "items")))))))

(deftest field-of-returns-false-valued-fields
  ;; the value-bearing `some` pattern is blind to `false` (some wants a
  ;; logical true); field-of must read values, so it is keep/first.
  (let [rec {"t" "rec" "fields" [{"k" "done" "v" false} {"k" "key" "v" "i0"}]}]
    (is (= false (k/field-of rec "done")))
    (is (= "i0" (k/field-of rec "key")))
    (is (nil? (k/field-of rec "nope")))))
