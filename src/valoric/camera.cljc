(ns valoric.camera
  "The camera (SPEC 03 §4, launch-sprint task 3b): chrome state, never
  document state. One map {:pan [x y] :zoom z} with z a per-mille int —
  :zoom 1000 = 100%, legal [250…2000] — byte-stable. Anchored zoom is an
  equation: the scene point under the pointer is invariant. zoom-at is pure;
  the invariance is a gate (camera_test).")

(def min-zoom 250)
(def max-zoom 2000)
(def default-camera {:pan [0 0] :zoom 1000})

(defn clamp-zoom
  "The closed legal range: per-mille int in [250…2000]."
  [z]
  (max min-zoom (min max-zoom z)))

(defn screen-of
  "The device px of a scene point: screen = scene · z/1000 + pan."
  [{:keys [pan zoom]} [sx sy]]
  [(+ (nth pan 0) (/ (* sx zoom) 1000.0))
   (+ (nth pan 1) (/ (* sy zoom) 1000.0))])

(defn scene-of
  "The scene point under a device point: scene = (screen − pan) · 1000/z."
  [{:keys [pan zoom]} [dx dy]]
  [(* (- dx (nth pan 0)) (/ 1000.0 zoom))
   (* (- dy (nth pan 1)) (/ 1000.0 zoom))])

(defn- rnd [x]
  #?(:clj (Math/round x) :cljs (js/Math.round x)))

(defn zoom-at
  "Anchored zoom (SPEC 03 §4): the scene point under the pointer is
  invariant. factor is a multiplier (1.1 = +10%). The new pan is chosen so
  the pointer's scene point maps back to the same device point. The zoom is
  an integer per-mille and the pan rounds to whole device px, so the
  equation holds to under one device pixel — the gate asserts it. At the
  clamp bounds the camera is returned unchanged (pan included)."
  [{:keys [pan zoom] :as cam} [px py] factor]
  (let [z2 (clamp-zoom (rnd (* zoom factor)))]
    (if (= z2 zoom)
      cam
      (let [sx (* (- px (nth pan 0)) (/ 1000.0 zoom))
            sy (* (- py (nth pan 1)) (/ 1000.0 zoom))]
        {:pan [(rnd (- px (/ (* sx z2) 1000.0)))
               (rnd (- py (/ (* sy z2) 1000.0)))]
         :zoom z2}))))
