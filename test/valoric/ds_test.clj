(ns valoric.ds-test
  "Wave 0 gates for the design system (SPEC 01 §2, SPEC 04).
  NOT PROVEN here: emitted CSS (Wave 3), the cls helper, class sets."
  (:require [clojure.test :refer [deftest is]]
            [clojure.data.json :as json]
            [clojure.edn :as edn]
            [valoric.ds :as ds]))

(deftest tokens-edn-is-a-faithful-port
  ;; the ported substrate — the monochrome/chromatic ramps, the type scale,
  ;; spacing, geometry, every value-bearing token EXCEPT the indirection layers
  ;; — is still the verbatim port of reference/ds/tokens.json; reference/ stays
  ;; read-only. Excluded from the byte-compare: "themes" (the D-C20 dark delta),
  ;; "surface"/"border" (additive neutral ramps), and "semantic" (a repointable
  ;; indirection layer — semantic maps a stable role name to a ramp step, and
  ;; is meant to be repointed; its integrity is proved by the resolution tests
  ;; below, not by a hand-ported literal)
  (is (= (dissoc (json/read-str (slurp "reference/ds/tokens.json")) "semantic")
         (dissoc (edn/read-string (slurp "ds/tokens.edn"))
                 "themes" "surface" "border" "semantic"))))

(deftest dark-ramp-set-is-derived-not-hand-copied
  ;; D-C20: the dark theme is a ramp swap under the same semantic roles —
  ;; tokens.edn gains a dark ink/paper set, DERIVED by test from the light
  ;; ramps, never hand-picked. Derivation: project each light step's relative
  ;; luminance onto the ink-100 (#141414) ↔ paper-0 (#FFFFFF) axis.
  (letfn [(lin [v] (let [c (/ v 255)]
                     (if (<= c 0.03928) (/ c 12.92) (Math/pow (/ (+ c 0.055) 1.055) 2.4))))
          (lum [hex] (+ (* 0.2126 (lin (Integer/parseInt (subs hex 1 3) 16)))
                        (* 0.7152 (lin (Integer/parseInt (subs hex 3 5) 16)))
                        (* 0.0722 (lin (Integer/parseInt (subs hex 5 7) 16)))))
          (dark-of [hex]
            (let [k (lum hex)
                  c (Math/round (+ (* 255 (- 1 k)) (* 20 k)))]
              (format "#%02X%02X%02X" c c c)))
          (theme [ramp]
            (get-in (edn/read-string (slurp "ds/tokens.edn")) ["themes" "dark" ramp]))
          (light [ramp step] (get-in (edn/read-string (slurp "ds/tokens.edn")) [ramp step]))]
    (doseq [[ramp steps] [["ink" ["30" "50" "70" "100"]]
                          ["paper" ["0" "10" "20" "30" "40" "50"]]]]
      (is (= steps (keys (theme ramp))) (str ramp " keeps the light step set"))
      (doseq [step steps]
        (is (= (dark-of (light ramp step)) (get (theme ramp) step))
            (str "dark-" ramp "-" step " is the projection of light-" ramp "-" step))))
    ;; the ends cross: dark paper-0 == light ink-100 (the black end), dark
    ;; ink-100 is the near-white projection of light ink-100
    (is (= (get-in (edn/read-string (slurp "ds/tokens.edn")) ["ink" "100"])
           (get (theme "paper") "0")))
    ;; the dark set is neutral-only: ink/paper plus the additive surface/border
    ;; ramps — no crayon ramp, no semantic override; the four meanings and all
    ;; crayon roles resolve identically in both themes
    (is (= #{"ink" "paper" "surface" "border"}
           (set (keys (get-in (edn/read-string (slurp "ds/tokens.edn")) ["themes" "dark"])))))))

(deftest scale-sets-equal-token-keys
  (let [t (ds/tokens)]
    (doseq [[ramp expected] {:ink ds/ink-tones :blue ds/blue-tones
                             :amber ds/amber-tones :green ds/green-tones
                             :red ds/red-tones :paper ds/paper-tones}]
      (is (= (set (map (fn [step] (keyword (str (name (ds/ramp-names ramp)) step)))
                       (keys (get t (name ramp)))))
             expected)))))

(deftest spec-sets-match-derived
  (is (= #{:ik30 :ik50 :ik70 :ik100} ds/ink-tones))
  (is (= #{:pa0 :pa10 :pa20 :pa30 :pa40 :pa50} ds/paper-tones))
  (is (= #{:bl10 :bl20 :bl40 :bl60 :bl70 :bl80} ds/blue-tones))
  (is (= #{:am10 :am20 :am40 :am60 :am70} ds/amber-tones))
  (is (= #{:gr10 :gr20 :gr60 :gr70} ds/green-tones))
  (is (= #{:rd10 :rd40 :rd60 :rd70} ds/red-tones))
  (is (= #{:ts-m2 :ts-m1 :ts0 :ts1 :ts2 :ts3 :ts4 :ts5 :ts6 :ts7
           :ts-mono-m2 :ts-mono-m1 :ts-mono0}
         ds/type-steps))
  (is (= #{:r-s :r-m :r-l :r-full} ds/radius))
  (is (= #{:mo-fast :mo-base :mo-slow :mo-ease} ds/motion))
  (is (= #{:sk-hair :sk-thin :sk-thick} ds/stroke)))

(deftest color-roles-come-from-tokens
  (is (= (into #{} (map keyword) (keys (get (ds/tokens) "semantic")))
         ds/color-roles))
  (is (= 16 (count ds/color-roles))))

(deftest space-steps-on-scale
  (is (= #{2 4 8 12 16 32 64} ds/space-steps)))

(deftest mono-step-aliases-resolve
  ;; the corpus spells mono steps "_1"/"_2" (SPEC 04 §3 tm2/tm3)
  (is (= "tm2" (ds/type-class "_1")))
  (is (= "tm3" (ds/type-class "_2")))
  (is (= "tm2" (ds/type-class "mono_1")))
  (is (= "tm3" (ds/type-class "mono_2")))
  (is (= "tm1" (ds/type-class "mono0"))))

(deftest frame-sizes-equal-token-keys
  ;; SPEC 03 §4: the device frames are the workbench section's :frame presets —
  ;; the workbench chrome derives from tokens, never hand-copies px values
  (let [t (get-in (ds/tokens) ["workbench" "frame"])]
    (is (= (set (keys t)) (set (map name (keys (ds/frame-sizes))))))
    (is (= #{"desktop" "phone" "tablet"} (set (keys t))))
    (doseq [k (keys t)]
      (is (= (get t k) (ds/frame-size (keyword k)))
          (str k " preset equals the token value")))))
