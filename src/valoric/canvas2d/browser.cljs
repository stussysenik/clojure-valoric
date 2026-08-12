(ns valoric.canvas2d.browser
  "Thin browser adapter for the host-neutral canvas2d command stream, and
  the design seat (task 3b): the workbench's Canvas2D stage. The seat
  projects the current fold (render-view → layout → commands, cached per
  fold), draws through the camera (chrome state — pan/zoom), and resolves
  every pointer interaction through the event table: hit-tested button →
  :run/press, drag → :view/pan, wheel → :view/zoom-at (anchored)."
  (:require [reagent.core :as r]
            [reagent.dom :as rdom]
            [valoric.canvas2d :as backend]
            [valoric.canvas :as canvas]
            [valoric.camera :as cam]
            [valoric.kernel :as k]
            [valoric.ds :as ds]))

;; ── the projection cache: commands are per-fold, the draw is per-camera ────

(defonce scene-atom (r/atom nil))
(defonce env-atom (r/atom nil))
(defonce cache-atom (r/atom nil))
(defonce props-atom (r/atom nil))
(defonce drag (r/atom nil))

(defn- paint! [ctx {:keys [color]}]
  (set! (.-fillStyle ctx) color)
  (set! (.-strokeStyle ctx) color))

(defn- path! [ctx {:keys [x y w h radius]}]
  (.beginPath ctx)
  (if (and radius (pos? radius) (exists? (.-roundRect ctx)))
    (.roundRect ctx x y w h radius)
    (.rect ctx x y w h)))

(defn draw!
  "Paint a command stream. The caller owns the transform (the camera);
  commands are in scene coordinates."
  [ctx commands]
  (doseq [{:keys [op] :as command} commands]
    (case op
      :fill-rect (do (paint! ctx command)
                     (path! ctx command)
                     (.fill ctx))
      :stroke-rect (do (paint! ctx command) (.strokeRect ctx (:x command) (:y command)
                                                          (:w command) (:h command)))
      :line (do (set! (.-strokeStyle ctx) (:color command))
                (set! (.-lineWidth ctx) 1)
                (.beginPath ctx)
                (.moveTo ctx (:x1 command) (:y1 command))
                (.lineTo ctx (:x2 command) (:y2 command))
                (.stroke ctx))
      :text (do (paint! ctx command)
                (set! (.-font ctx) (:font command))
                (set! (.-textBaseline ctx) "middle")
                (set! (.-textAlign ctx) (case (:align command) "center" "center"
                                                        "right" "right" "left"))
                (let [{:keys [x y w h]} command
                      tx (case (:align command) "center" (+ x (/ w 2))
                                              "right" (+ x w) x)]
                  (.save ctx)
                  (.beginPath ctx)
                  (.rect ctx x y w h)
                  (.clip ctx)
                  (.fillText ctx (:text command) tx y)
                  (.restore ctx)))
      :image nil
      (throw (js/Error. (str "unsupported canvas command: " op)))))
  commands)

(defn render!
  "The vwb contract: draw a laid-out tree's commands onto a canvas context."
  [ctx tree env]
  (draw! ctx (backend/draw-commands tree env)))

;; ── the seat ───────────────────────────────────────────────────────────────

(defn- ctx-measure
  "The injected measure: the same font the backend paints with, so layout
  and paint agree (SPEC 04 §3 register split)."
  [ctx]
  (fn [text size family]
    (set! (.-font ctx) (str "400 " size "px " family))
    (.-width (.measureText ctx (or text "")))))

(defn- project!
  "Recompute env + command stream for the current fold (cached per fold
  identity — the camera pans without re-laying-out)."
  [el {:keys [frame theme rt]}]
  (when el
    (let [e (canvas/env {:frame frame :theme theme
                         :measure (ctx-measure (.getContext el "2d"))})]
      (reset! env-atom e)
      (when-not (= rt (:rt @cache-atom))
        (let [tree (canvas/layout (js->clj (js/JSON.parse (k/render-view rt))
                                           :keywordize-keys false)
                                  e)]
          (reset! scene-atom tree)
          (reset! cache-atom {:rt rt
                              :commands (backend/draw-commands tree e)}))))))

(defn- draw-scene!
  [el {:keys [camera theme]}]
  (when (and el @env-atom @cache-atom)
    (let [ctx (.getContext el "2d")
          dpr (.-devicePixelRatio js/window)
          cw (.-clientWidth el)
          ch (.-clientHeight el)]
      (when (pos? cw)
        (set! (.-width el) (* cw dpr))
        (set! (.-height el) (* ch dpr))
        (let [{:keys [pan zoom]} camera
              zs (/ zoom 1000.0)
              scale (* dpr zs)]
          (set! (.-fillStyle ctx) (ds/color-of "surface-desk" theme))
          (.fillRect ctx 0 0 (.-width el) (.-height el))
          (.setTransform ctx scale 0 0 scale (* dpr (nth pan 0)) (* dpr (nth pan 1)))
          (set! (.-fillStyle ctx) (ds/color-of "surface-raised" theme))
          (.fillRect ctx 0 0 (/ cw zs) (/ ch zs))
          (draw! ctx (:commands @cache-atom)))))))

(defn- on-pointer-down [e]
  (let [{:keys [camera dispatch!]} @props-atom]
    (when dispatch!
      (let [ox (.-offsetX e)
            oy (.-offsetY e)
            hit (canvas/hit-test @scene-atom (cam/scene-of camera [ox oy]))]
        (if (= (get hit "k") "button")
          (dispatch! :run/press (get hit "id"))
          (reset! drag [ox oy]))))))

(defn- on-pointer-move [e]
  (when-let [[px py] @drag]
    (let [{:keys [dispatch!]} @props-atom]
      (when dispatch!
        (let [ox (.-offsetX e) oy (.-offsetY e)]
          (dispatch! :view/pan {:dx (- ox px) :dy (- oy py)})
          (reset! drag [ox oy]))))))

(defn- on-wheel [e]
  (let [{:keys [camera dispatch!]} @props-atom]
    (when dispatch!
      (.preventDefault e)
      (dispatch! :view/zoom-at {:px (.-offsetX e) :py (.-offsetY e)
                                :factor (if (neg? (.-deltaY e)) 1.1 0.909)}))))

(defn seat
  "The design stage (SPEC 03 §3): a canvas sized to its container; the
  scene is the current fold drawn through the camera. Props:
  {:frame :theme :camera :rt :dispatch! :on-size} — chrome state and the
  event table are the only inputs."
  [props]
  (let [cnode (r/atom nil)
        last-size (r/atom nil)]
    (r/create-class
     {:component-did-mount
      (fn [this]
        (let [el (rdom/dom-node this)]
          (reset! cnode el)
          (.addEventListener el "wheel" on-wheel #js {:passive false})
          (project! el @props-atom)
          (draw-scene! el @props-atom)
          (let [s {:w (.-clientWidth el) :h (.-clientHeight el)}]
            (reset! last-size s)
            (when-let [on-size (:on-size @props-atom)] (on-size s)))))

      :component-did-update
      (fn [_]
        (let [el @cnode]
          (when el
            (project! el @props-atom)
            (draw-scene! el @props-atom)
            (let [s {:w (.-clientWidth el) :h (.-clientHeight el)}]
              (when (and (:on-size @props-atom) (not= s @last-size))
                (reset! last-size s)
                ((:on-size @props-atom) s))))))

      :component-will-unmount
      (fn [this]
        (let [el (rdom/dom-node this)]
          (.removeEventListener el "wheel" on-wheel)))

      :reagent-render
      (fn [p]
        (reset! props-atom p)
        [:canvas {:class (ds/create-cls :w-100% :h-100% :bdz :select-none)
                  :on-pointer-down on-pointer-down
                  :on-pointer-move on-pointer-move
                  :on-pointer-up (fn [_] (reset! drag nil))
                  :on-pointer-leave (fn [_] (reset! drag nil))}])})))
