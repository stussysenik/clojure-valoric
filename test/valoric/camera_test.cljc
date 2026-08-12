(ns valoric.camera-test
  "Task 3b camera gates (SPEC 03 §4): anchored zoom is an equation — the
  scene point under the pointer is invariant; the zoom is a per-mille int in
  the closed range [250…2000]; the camera is byte-stable."
  (:require [clojure.test :refer [deftest is testing]]
            [clojure.edn :as edn]
            [valoric.camera :as cam]))

(defn- device-drift
  "How far the anchored scene point moved, in device px: the screen position
  of the old scene point through the new camera, minus the pointer."
  [c1 c2 p]
  (let [[nx ny] (cam/screen-of c2 (cam/scene-of c1 p))
        [px py] p]
    [(Math/abs (- nx px)) (Math/abs (- ny py))]))

(deftest zoom-at-invariance
  ;; SPEC 03 §4: the scene point under the pointer is invariant. The zoom is
  ;; an int and the pan rounds to whole px, so the equation holds to under
  ;; one device pixel — asserted, not assumed.
  (doseq [zoom [250 375 500 1000 1500 2000]
          pan [[0 0] [-120 40] [200 -80]]
          p [[0 0] [64 32] [333 787] [999 500]]
          f [1.1 0.909 1.25 0.8]]
    (let [c1 {:pan pan :zoom zoom}
          c2 (cam/zoom-at c1 p f)
          [dx dy] (device-drift c1 c2 p)]
      (is (< dx 1.0) (pr-str {:from c1 :p p :f f :drift-x dx}))
      (is (< dy 1.0) (pr-str {:from c1 :p p :f f :drift-y dy})))))

(deftest zoom-at-clamps-at-the-bounds
  ;; the closed range [250…2000] is a law: a zoomed-out-of-range request
  ;; returns the boundary, and AT the boundary the camera is returned
  ;; unchanged — pan included, so the invariant holds trivially.
  (let [low {:pan [30 40] :zoom 250}
        high {:pan [-30 -40] :zoom 2000}]
    (is (= low (cam/zoom-at low [0 0] 0.1)))
    (is (= low (cam/zoom-at low [0 0] 0.5)))
    (is (= high (cam/zoom-at high [0 0] 9.0)))
    (is (= high (cam/zoom-at high [0 0] 3.0)))
    (is (= 250 (:zoom (cam/zoom-at {:pan [0 0] :zoom 1000} [0 0] 0.1))))
    (is (= 2000 (:zoom (cam/zoom-at {:pan [0 0] :zoom 1000} [0 0] 5.0))))))

(deftest zoom-stays-a-per-mille-int
  ;; :zoom is a per-mille int in [250…2000] for any factor, however many
  ;; steps — the byte-stable shape the gate greps.
  (let [f [1.1 0.909 1.414 0.707 1.05 0.95]]
    (loop [c cam/default-camera steps 0]
      (when (< steps 60)
        (let [c' (cam/zoom-at c [100 100] (nth f (mod steps 6)))]
          (is (integer? (:zoom c')))
          (is (<= 250 (:zoom c') 2000))
          (is (and (integer? (nth (:pan c') 0)) (integer? (nth (:pan c') 1))))
          (recur c' (inc steps)))))))

(deftest screen-scene-round-trip
  ;; screen-of ∘ scene-of is the identity (the same equation, both ways).
  (doseq [zoom [250 1000 2000]
          pan [[0 0] [123 -456]]
          p [[0 0] [12.5 800.25] [-40 999]]]
    (let [[sx sy] (cam/screen-of {:pan pan :zoom zoom} (cam/scene-of {:pan pan :zoom zoom} p))]
      (is (< (Math/abs (- sx (nth p 0))) 0.01))
      (is (< (Math/abs (- sy (nth p 1))) 0.01)))))

(deftest camera-is-byte-stable
  ;; the camera is data: pr-str/read-string round-trips it exactly (the
  ;; workbench persists chrome through the same reader/printer law).
  (doseq [c [{:pan [0 0] :zoom 1000}
             {:pan [-13 7] :zoom 250}
             {:pan [2048 -33] :zoom 2000}]]
    (is (= c (edn/read-string (pr-str c))))))
