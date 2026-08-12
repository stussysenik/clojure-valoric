(ns valoric.canvas2d
  "Canvas2D backend for the semantic canvas projection (SPEC 03 §3,
  BackendKind :canvas2d — task 3b).
  Layout owns geometry; this namespace only turns rect-bearing nodes into
  backend commands. The command stream is host-neutral and drawable in JS:
  :fill-rect (with :radius for rounded corners), :text (centered, clipped,
  per-type-step font), :line (hairlines, input underlines), :image.
  Every style value resolves through the env's color walk (theme-aware,
  D-C20). The backend registry is closed: an unknown backend is refused."
  (:require [valoric.ds :as ds]
            [clojure.string :as str]))

(def backend-kinds #{:canvas2d})

(defn- color [e spec]
  ((:color e) spec))

(defn- node-color [e node key fallback]
  (color e (or (get-in node ["style" key]) fallback)))

(defn- step-of [e node]
  (get-in e [:type (or (get-in node ["style" "step"]) "0")]))

(defn- family-of [e node]
  (let [st (get-in node ["style" "family"])
        step (get-in node ["style" "step"] "")]
    (cond
      (= st "serif") (:serif e)
      (= st "mono") (:mono e)
      (or (str/starts-with? step "mono")
          (= step "_1") (= step "_2")) (:mono e)
      :else (:sans e))))

(defn- radius-of [e node h]
  (let [r (get-in node ["style" "radius"])]
    (cond
      (= r "full") (/ h 2)
      r (get-in e [:radius r] 0)
      :else 0)))

(defn- fill-command [e node color]
  (let [{:keys [x y w h]} (:rect node)]
    {:op :fill-rect :x x :y y :w w :h h :color color
     :radius (radius-of e node h)}))

(defn- text-command [e node text & [fg]]
  (let [{:keys [x y w h]} (:rect node)
        t (step-of e node)]
    {:op :text
     :text (str text)
     :x x :y (+ y (/ h 2)) :w w :h h
     :font (str (get t "w") " " (get t "s") "px " (family-of e node))
     :align (get-in node ["style" "align"])
     :color (node-color e node "fg" (or fg "ink-100"))}))

(defn- line-command [x1 y1 x2 y2 color]
  {:op :line :x1 x1 :y1 y1 :x2 x2 :y2 y2 :color color})

(defn- node-commands [e node]
  (let [k (get node "k")
        {:keys [x y w h]} (:rect node)
        kids (mapcat #(node-commands e %) (or (:kids node) (get node "kids") []))
        fill (when (contains? #{"stack" "grid" "each"} k)
               (fill-command e node (node-color e node "bg" "paper-0")))
        leaf (case k
               "text" [(text-command e node (get node "content" ""))]
               "button" [(fill-command e node (node-color e node "bg" "ink-100"))
                         (text-command e node (get node "label" "") "paper-0")]
               "input" [(fill-command e node (node-color e node "bg" "paper-20"))
                        (text-command e node
                                      (or (get node "value") (get node "placeholder") ""))
                        (line-command x (+ y h -0.5) (+ x w) (+ y h -0.5)
                                      (color e "ink-30"))]
               "img" [{:op :image :src (get node "src") :x x :y y :w w :h h}
                      (fill-command e node (color e "paper-10"))]
               [])
        hairline (when (= k "each")
                   (mapv (fn [kid]
                           (let [kr (:rect kid)]
                             (line-command x (+ (:y kr) (:h kr))
                                           (+ x w) (+ (:y kr) (:h kr))
                                           (color e "ink-30"))))
                         (or (:kids node) (get node "kids") [])))]
    (vec (concat (when fill [fill]) leaf kids hairline))))

(defn draw-commands
  "Return the complete Canvas2D command stream for a laid-out tree."
  [tree e]
  (node-commands e tree))

(defn render
  "Backend registry entry. Unknown backends are refused rather than falling
  through to a different renderer."
  [backend tree e]
  (if (= backend :canvas2d)
    (draw-commands tree e)
    (throw (ex-info "unsupported canvas backend" {:backend backend
                                                  :legal backend-kinds}))))
