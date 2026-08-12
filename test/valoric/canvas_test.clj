(ns valoric.canvas-test
  "Task 3b canvas projection gates (SPEC 03 §3): the layout pass turns the
  kernel's semantic view tree (the render-view wire form — parsed JSON, the
  same bytes the browser parses) into rects. The JVM asserts the algebra:
  stacks v/h with space-token gaps, grids with equal columns, leaf sizing,
  and the hit-test that maps a pointer back to the scoped node id."
  (:require [clojure.test :refer [deftest is]]
            [clojure.data.json :as json]
            [valoric.kernel :as k]
            [valoric.ds :as ds]
            [valoric.canvas :as canvas]))

(defn- wire-tree
  "The view tree as the browser sees it: render-view's JSON string, parsed
  by the host JSON reader (the browser parses the same bytes with
  js/JSON.parse)."
  [rt]
  (json/read-str (k/render-view rt)))

(defn- stub-measure [text size _family]
  (* (count (str text)) size 0.6))

(defn- phone-env []
  (canvas/env {:frame {:w 375 :h 812} :theme :dark :measure stub-measure}))

(defn- button-id-at
  "The node under a scene point, by id — the hit-test through the laid-out
  tree."
  [tree e x y]
  (get (canvas/hit-test tree [x y]) "id"))

(defn- tracker-with-items [n]
  (let [doc (get (ds/corpus) "tracker")]
    (loop [rt (k/init doc) i 0]
      (if (< i n)
        (recur (:rt (k/press rt "add")) (inc i))
        rt))))

(deftest tracker-lays-out-inside-the-frame
  ;; the root box is the frame minus the body pad; the app is a v-stack:
  ;; head row, input, add button, the each list — in that order, with the
  ;; space-token gap between groups; the root height is the content height
  ;; (the frame scrolls, it never stretches)
  (let [rt (tracker-with-items 2)
        e (phone-env)
        tree (canvas/layout (wire-tree rt) e)
        root (:rect tree)
        kids (:kids tree)]
    (is (= {:x 16 :y 16 :w 343} (select-keys root [:x :y :w])))
     (is (>= (:h root)
             (- (+ (get-in (last kids) [:rect :y]) (get-in (last kids) [:rect :h]))
                (:y root)))
         "root height includes its trailing body pad")
    (is (= ["head" "new" "add" "list"] (mapv #(get % "id") kids)))
    (let [ys (mapv #(get-in % [:rect :y]) kids)]
      (is (apply < ys) "stacked in document order")
      (is (= 16 (- (get-in (nth kids 1) [:rect :y])
                   (+ (get-in (nth kids 0) [:rect :y]) (get-in (nth kids 0) [:rect :h]))))
          "the between-groups gap (16px) separates the head from the input"))))

(deftest h-stack-lays-kids-side-by-side
  ;; the head row: title and tally sit side by side; the row height is the
  ;; tallest child stretched to the padded row box
  (let [e (phone-env)
        tree (canvas/layout (wire-tree (tracker-with-items 0)) e)
        head (first (:kids tree))
        [title tally] (:kids head)]
    (is (= "h" (get head "dir")))
    (is (< (+ (get-in title [:rect :x]) (get-in title [:rect :w]))
           (get-in tally [:rect :x]))
        "title left of tally")
    (is (= (get-in title [:rect :h]) (get-in tally [:rect :h]))
        "row children stretch to the row height")
    (is (= (get-in head [:rect :h])
           (+ (* 2 12) (get-in title [:rect :h])))
        "head box = 2 × group-pad (12px) + tallest child")))
(deftest each-item-rows-stack-with-the-each-gap
  ;; two pressed items → two rows; rows are the each node's direct kids,
  ;; stacked with the each gap (unit, 8px)
  (let [e (phone-env)
        tree (canvas/layout (wire-tree (tracker-with-items 2)) e)
        each (last (:kids tree))
        [r0 r1] (:kids each)]
    (is (= "each" (get each "k")))
    (is (= ["row__i0" "row__i1"] (mapv #(get % "id") (:kids each))))
    (is (= 8 (- (get-in r1 [:rect :y]) (+ (get-in r0 [:rect :y]) (get-in r0 [:rect :h]))))
        "the each gap (unit, 8px) separates item rows")))

(deftest row-children-are-scoped-and-ordered
  ;; a row is name text + mark pill + drop button, left to right; the scoped
  ;; ids carry the item key (task 3a's scope-item law, in the wire form)
  (let [e (phone-env)
        tree (canvas/layout (wire-tree (tracker-with-items 1)) e)
        each (last (:kids tree))
        row (first (:kids each))
        [name mark del] (:kids row)]
    (is (= ["name__i0" "mark__i0" "del__i0"] (mapv #(get % "id") (:kids row))))
    (is (apply < (map #(get-in % [:rect :x]) (:kids row))))
    (is (= (get-in mark [:rect :w]) 24)
        "the mark pill's empty label falls back to the 24px minimum")))

(deftest hit-test-lands-on-scoped-buttons
  ;; the pointer maps through the camera equation and the hit-test back to
  ;; the node — the canvas seat's press path, tested as pure data
  (let [e (phone-env)
        tree (canvas/layout (wire-tree (tracker-with-items 2)) e)]
    (doseq [[id node] [["add" (nth (:kids tree) 2)]
                       ["mark__i1" (-> tree :kids last :kids second :kids second)]
                       ["del__i0" (-> tree :kids last :kids first :kids last)]]]
      (let [{:keys [x y w h]} (:rect node)]
        (is (= id (button-id-at tree e (+ x (/ w 2)) (+ y (/ h 2))))
            (str id " answers at its center"))
        (is (nil? (button-id-at tree e (dec x) (+ y (/ h 2))))
            (str id " does not answer one px outside"))))
    (is (nil? (button-id-at tree e 5 5))
        "the body pad answers nothing (no node there)")
    (is (nil? (canvas/hit-test tree [10 10]))
        "hit-test returns nil, not a container")))

(deftest grid-cols-are-equal-columns
  ;; a synthetic 3-col grid: equal column widths, rows wrap, the gap
  ;; separates cells, and the grid box is the sum of its rows
  (let [e (phone-env)
        tree {"id" "g" "k" "grid" "cols" 3 "gap" "unit"
              "kids" (mapv (fn [i] {"id" (str "c" i) "k" "text" "content" "x"}) (range 4))}
        laid (canvas/layout tree e)
        [a b c d] (:kids laid)
        cell (:rect a)]
    (is (= (:w cell) (:w (:rect b)) (:w (:rect c)) (:w (:rect d)))
        "all cells share the column width")
    (is (= 8 (- (:x (:rect b)) (+ (:x cell) (:w cell))))
        "the unit gap (8px) separates columns")
    (is (= (:y cell) (:y (:rect b)) (:y (:rect c)))
        "the first three cells sit in row 0")
    (is (> (:y (:rect d)) (+ (:y cell) (:h cell)))
        "the 4th cell wraps to row 1")
    (is (= (+ (:y cell) (:h cell) 8) (:y (:rect d)))
        "row 1 begins below row 0 plus the unit gap")
    (is (= 56 (get-in laid [:rect :h]))
        "grid box = 2 rows × line-height + gap + 2 × default pad")))
