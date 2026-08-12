(ns valoric.canvas
  "The canvas projection (SPEC 03 §3, launch-sprint task 3b). The kernel's
  view tree (render-view) is semantic — ids, kinds, content — never
  geometric. This namespace is the layout pass that turns it into rects
  (stacks v/h with space-token gaps, grids with cols, text/button/input/img
  sizing), and the hit-test that maps a pointer back to the node under it.
  Pure: the measure callback is injected (browser: ctx.measureText; JVM
  tests: a stub), so the pass is host-agnostic and gate-able on the JVM.
  The draw pass (valoric.canvas2d) only reads the rects."
  (:require [valoric.ds :as ds]
            [clojure.string :as str]))

(declare layout-one)

(defn- parse-int [s]
  #?(:clj (Integer/parseInt s)
     :cljs (js/parseInt s 10)))

(defn env
  "The layout environment: token-derived values plus the injected measure.
  :color resolves a style spec to a hex, per theme (dark = ramp swap, D-C20)."
  [{:keys [frame theme measure]}]
  (let [t (ds/tokens)]
    {:frame frame
     :space (get t "space")
     :type (get-in t ["type" "scale"])
     :radius (get t "radius")
     :sans (get-in t ["type" "sans"])
     :mono (get-in t ["type" "mono"])
     :serif (get-in t ["type" "serif"])
     :body-pad 16
     :each-gap 8
     :measure measure
     :color (fn [spec] (ds/color-of spec theme))}))

(defn- pad-of [node e]
  (or (get-in e [:space (get-in node ["style" "pad"])]) 4))

(defn- step-of [node e]
  (or (get-in e [:type (get-in node ["style" "step"] "0")])
      (get-in e [:type "0"])))

(defn- family-of [node e]
  (let [st (get-in node ["style" "family"])
        step (get-in node ["style" "step"] "0")]
    (cond
      (= st "serif") (:serif e)
      (= st "mono") (:mono e)
      (or (str/starts-with? step "mono")
          (= step "_1") (= step "_2")) (:mono e)
      :else (:sans e))))

(defn- leaf-rect
  "A leaf's rect at (x, y): text and button take their natural width unless
  the box constrains them (:natural false = stretch to the box width);
  input and img fill the box width. Heights come from the type scale's
  line-height and the node's padding."
  [node e box]
  (let [k (get node "k")
        pad (pad-of node e)
        t (step-of node e)
        x (:x box) y (:y box) w (:w box)]
    (case k
      "text"
      (let [mw (max 1 ((:measure e) (get node "content" "") (get t "s") (family-of node e)))]
        {:rect {:x x :y y :w (if (:natural box) mw (min mw w)) :h (get t "l")}})
      "button"
      (let [mw (max 24 (+ (* 2 pad) ((:measure e) (get node "label" "") (get t "s") (family-of node e))))]
        {:rect {:x x :y y :w (min mw w) :h (+ (get t "l") (* 2 pad))}})
      "input"
      {:rect {:x x :y y :w (if (:natural box) 0 w) :h (+ (get t "l") (* 2 pad) 2)}}
      "img"
      {:rect {:x x :y y :w w :h (max 24 (/ w 2))}}
      {:rect {:x x :y y :w w :h 24}})))

(defn- place [node rect]
  (assoc node :rect rect))

(defn- v-layout
  "A column: children at full inner width, stacked with the stack's
  space-token gap (an each node stacks its item rows with the each gap)."
  [node e box]
  (let [k (get node "k")
        pad (pad-of node e)
        gap (get-in e [:space (get node "gap")]
                    (if (= k "each") (:each-gap e) 0))
        ix (+ (:x box) pad)
        iw (max 0 (- (:w box) (* 2 pad)))
        iny (+ (:y box) pad)]
    (loop [kids (get node "kids") y iny out []]
      (if-let [kid (first kids)]
        (let [kid' (layout-one kid e {:x ix :y y :w iw})
              h (get-in kid' [:rect :h])]
          (recur (next kids) (+ y h gap) (conj out kid')))
        (assoc node :kids out
               :rect {:x (:x box) :y (:y box) :w (:w box)
                       :h (max 0 (+ (- y gap iny) (* 2 pad)))})))))

(defn- h-layout
  "A row: children at natural width (text/button), inputs split the leftover
  width; the row's height is the tallest child and children stretch to it —
  the same cross-axis law the DOM face renders with."
  [node e box]
  (let [pad (pad-of node e)
        gap (get-in e [:space (get node "gap")] 0)
        ix (+ (:x box) pad)
        iw (max 0 (- (:w box) (* 2 pad)))
        iny (+ (:y box) pad)
         laid (mapv #(layout-one % e {:x 0 :y 0 :w iw :natural true}) (get node "kids"))
        fixed (reduce + (map #(if (= (get % "k") "input") 0 (get-in % [:rect :w])) laid))
        n-inputs (count (filter #(= (get % "k") "input") laid))
        shared (if (pos? n-inputs)
                 (max 0 (/ (- iw fixed (* gap (max 0 (dec (count laid))))) n-inputs))
                 0)
        max-h (if (seq laid) (apply max (map #(get-in % [:rect :h]) laid)) 0)
        placed (loop [kids laid x ix out []]
                 (if-let [k' (first kids)]
                   (let [w (if (= (get k' "k") "input") shared (get-in k' [:rect :w]))]
                     (recur (next kids) (+ x w gap)
                            (conj out (place k' {:x x :y iny :w w :h max-h}))))
                   out))]
    (assoc node :kids placed
           :rect {:x (:x box) :y (:y box) :w (:w box) :h (+ (* 2 pad) max-h)})))

(defn- g-layout
  "A grid: cols equal columns, children fill row by row, each row's height
  is the tallest child, rows separated by the space-token gap."
  [node e box]
  (let [pad (pad-of node e)
        gap (get-in e [:space (get node "gap")] 0)
         raw-cols (get node "cols" 1)
         cols (max 1 (if (string? raw-cols) (parse-int raw-cols) (int raw-cols)))
        ix (+ (:x box) pad)
        iy (+ (:y box) pad)
        iw (max 0 (- (:w box) (* 2 pad)))
        cw (if (zero? iw) 0 (/ (- iw (* gap (dec cols))) cols))
         rows (partition-all cols (get node "kids"))
        placed (loop [rows rows y iy out []]
                 (if-let [row (first rows)]
                   (let [laid (mapv #(layout-one % e {:x 0 :y 0 :w cw}) row)
                         rh (apply max 0 (map #(get-in % [:rect :h]) laid))
                         row' (mapv (fn [n i]
                                      (place n {:x (+ ix (* i (+ cw gap))) :y y
                                                :w cw :h (get-in n [:rect :h])}))
                                    laid (range))]
                     (recur (next rows) (+ y rh gap) (into out row')))
                   out))
        last-y (if (seq placed)
                 (apply max (map #(+ (get-in % [:rect :y]) (get-in % [:rect :h])) placed))
                 iy)]
    (assoc node :kids placed
           :rect {:x (:x box) :y (:y box) :w (:w box) :h (+ (- last-y iy) (* 2 pad))})))

(defn layout-one
  "Layout one node inside a box. The box gives the available width; a
  :natural box asks for unconstrained (measured) widths — the h-stack's
  cross-axis query."
  [node e box]
  (case (get node "k")
    ("stack" "each")
    (if (or (= (get node "dir") "v") (= (get node "k") "each"))
      (v-layout node e box)
      (h-layout node e box))
    "grid" (g-layout node e box)
     "screen" (layout-one (first (get node "kids")) e box)
    (merge node (leaf-rect node e box))))

(defn layout
  "The projection: the semantic view tree → the same tree with :rect on every
  node, laid out inside the frame (root box = frame minus the body pad —
  the canvas face's creation body). Pure; identical trees in, identical
  rects out."
  [tree e]
  (let [fw (:w (:frame e))
        fh (:h (:frame e))
        bp (:body-pad e)]
    (layout-one tree e {:x bp :y bp :w (- fw (* 2 bp))})))

(defn hit-test
  "The deepest interactive node (button/input) whose rect contains the scene
  point, or nil. Children win over parents, later siblings over earlier —
  the painter's order, so what is drawn on top answers."
  [tree [x y]]
  (or (some #(hit-test % [x y])
            (reverse (or (:kids tree) (get tree "kids") [])))
      (let [r (:rect tree)]
        (when (and (contains? #{"button" "input"} (get tree "k"))
                   (<= (:x r) x (+ (:x r) (:w r)))
                   (<= (:y r) y (+ (:y r) (:h r))))
          tree))))
