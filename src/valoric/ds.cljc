(ns valoric.ds
  "The design system (SPEC 01 §2, SPEC 04). ds/tokens.edn is the single
  source of truth (canon 2); every scale set here is derived from it by
  test, never hand-copied. A tone the design system lacks does not exist."
  (:require [clojure.edn :as edn]
            [clojure.string :as str])
  #?(:cljs (:require-macros [valoric.ds :refer [load-tokens-macro load-corpus-macro]])))

(def tokens-file "ds/tokens.edn")

#?(:clj
   (defmacro load-tokens-macro []
     (clojure.edn/read-string (slurp "ds/tokens.edn"))))

#?(:clj
   (defmacro load-corpus-macro []
     (let [dir (clojure.java.io/file "kernel/corpus")
           files (filter #(and (.isFile %)
                               (.endsWith (.getName %) ".edn")
                               (not (clojure.string/includes? (clojure.string/replace (.getPath %) "\\" "/") "/lang/")))
                         (file-seq dir))]
       (into {} (map (fn [f]
                       (let [name (clojure.string/replace (.getName f) #"\.edn$" "")]
                         [name (clojure.edn/read-string (slurp f))]))
                     files)))))

(defn tokens []
  #?(:clj (clojure.edn/read-string (slurp "ds/tokens.edn"))
     :cljs (load-tokens-macro)))

(defn corpus []
  (load-corpus-macro))

(def ramp-names
  "The tone abbreviations — a closed lexicon (D53), decided once, not
  derived: ink->ik, blue->bl, amber->am, green->gr, red->rd, paper->pa."
  {:ink :ik :blue :bl :amber :am :green :gr :red :rd :paper :pa})

(defn tone-set
  "The keyword set for one tone ramp, derived from the token keys:
  :pa0 :pa10 … from the paper ramp's steps. Members == token keys, by test."
  [ramp]
  (let [ab (name (ramp-names ramp))
        steps (keys (get (tokens) (name ramp)))]
    (into #{} (map (fn [step] (keyword (str ab step)))) steps)))

(def ink-tones (tone-set :ink))
(def paper-tones (tone-set :paper))
(def blue-tones (tone-set :blue))
(def amber-tones (tone-set :amber))
(def green-tones (tone-set :green))
(def red-tones (tone-set :red))

(def color-roles
  "Chrome paints only roles. Every semantic key is a role; tokens decide."
  (into #{} (map keyword) (keys (get (tokens) "semantic"))))

(def type-step-names
  "Token scale keys to type-step keywords: 0->:ts0, _1->:ts-m1,
  mono0->:ts-mono0, mono_1->:ts-mono-m1, mono_2->:ts-mono-m2."
  {"0" :ts0 "1" :ts1 "2" :ts2 "3" :ts3 "4" :ts4 "5" :ts5 "6" :ts6 "7" :ts7
   "_1" :ts-m1 "_2" :ts-m2
   "mono0" :ts-mono0 "mono_1" :ts-mono-m1 "mono_2" :ts-mono-m2})

(def type-steps
  (into #{} (map type-step-names)
        (keys (get-in (tokens) ["type" "scale"]))))

(def radius (into #{} (map #(keyword (str "r-" %))) (keys (get (tokens) "radius"))))
(def motion (into #{} (map #(keyword (str "mo-" %))) (keys (get (tokens) "motion"))))
(def stroke (into #{} (map #(keyword (str "sk-" %))) (keys (get (tokens) "stroke"))))

(def space-steps
  "The closed spacing values (px), for gate 1: gaps must be on scale."
  (into #{} (vals (get (tokens) "space"))))

;; ── SPEC 04 — the emitter: tokens → styles.css ─────────────────────────────
;; CSS is an emission surface of the typed scale, never an authoring surface.
;; Every rule below is generated from ds/tokens.edn; a class that is not in
;; the generated stylesheet does not exist (SPEC 04 §1). The gate asserts
;; golden bytes AND that every token-sourced value lives in the tokens.

(def ^:private space-keys
  ;; SPEC 04 §2 — steps 1..7 map the space tokens in order; there is no step 8
  ["micro" "inline" "unit" "group-pad" "between-groups" "between-sections" "page"])

(defn- hex-of
  "Resolve a color spec to its hex: a ramp step ('ink-100') or a semantic
  role ('text-primary' → 'ink-100') — the same walk the workbench renders
  with, so chrome and creations resolve colors identically."
  [spec]
  (let [t (tokens)]
    (loop [s spec]
      (if-let [sem (get-in t ["semantic" s])]
        (recur sem)
        (let [[ramp step] (str/split s #"-")]
          (get-in t [ramp step]))))))

(defn- px [v] (str v "px"))

(defn- step-num
  "Numeric order for a ramp step key ('60' → 60); non-numeric steps sort last."
  [s]
  #?(:clj (try (Long/parseLong s) (catch Exception _ 9999))
     :cljs (let [n (js/parseInt s 10)] (if (js/isNaN n) 9999 n))))

(defn emit-rules
  "The complete class table: [{:class \"pa3\" :props {\"padding\" \"8px\"}} …].
  :src is the token path the value was derived from — nil for layout
  primitives (fixed semantics, closed set, printed as such by the gate)."
  []
  (let [t (tokens)
        sp (get t "space")
        steps (mapv sp space-keys)
        typ (get-in t ["type" "scale"])
        ramp-steps {"ink" (keys (get t "ink")) "paper" (keys (get t "paper"))
                    "blue" (keys (get t "blue")) "amber" (keys (get t "amber"))
                    "green" (keys (get t "green")) "red" (keys (get t "red"))}
        type-class {"t0" "0" "t1" "1" "t2" "2" "t3" "3"
                    "d1" "5" "d2" "6" "d3" "7"
                    "tm1" "mono0" "tm2" "mono_1" "tm3" "mono_2"}
        radius {"br-s" "s" "br-m" "m" "br-l" "l" "br-full" "full"}
        elev {"elev-1" "1" "elev-2" "2" "elev-3" "3" "elev-hard" "hard"}
        stroke {"sk-thin" "thin" "sk-thick" "thick"}
        motion {"m-fast" "fast" "m-base" "base" "m-slow" "slow"}
        measure {"m-narrow" "narrow" "m-text" "text" "m-wide" "wide"}
        weight {"fw4" "book" "fw5" "med" "fw6" "fw6semi" "fw7" "bold" "fw9" "black"}
        track {"tr-tight" "tight" "tr-wide" "wide"}
        roles {"c-primary" ["color" "text-primary"]
               "c-secondary" ["color" "text-secondary"]
               "c-muted" ["color" "text-muted"]
               "bg-desk" ["background-color" "surface-desk"]
               "bg-raised" ["background-color" "surface-raised"]
               "c-grammar" ["color" "grammar"]
               "bg-grammar-soft" ["background-color" "grammar-soft"]
               "b-grammar" ["border-color" "grammar-border"]
               "c-golem" ["color" "golem"]
               "bg-golem-soft" ["background-color" "golem-soft"]
               "c-alive" ["color" "alive"]
               "bg-alive-soft" ["background-color" "alive-soft"]
               "c-refusal" ["color" "refusal"]
               "bg-refusal-soft" ["background-color" "refusal-soft"]
               "b-focus" ["border-color" "focus"]}
        sides {"pa" "padding" "pt" "padding-top" "pr" "padding-right"
               "pb" "padding-bottom" "pl" "padding-left"
               "ma" "margin" "mt" "margin-top" "mr" "margin-right"
               "mb" "margin-bottom" "ml" "margin-left"}
        axes {"ph" ["padding" "padding-left" "padding-right"]
              "pv" ["padding" "padding-top" "padding-bottom"]
              "mh" ["margin" "margin-left" "margin-right"]
              "mv" ["margin" "margin-top" "margin-bottom"]}
        spacing
        (concat
         (for [n (range 0 8)
               [pfx prop] sides]
           {:class (str pfx n) :props {prop (if (zero? n) "0" (px (nth steps (dec n))))}
            :src (when (pos? n) ["space" (nth space-keys (dec n))])})
         (for [n (range 1 8)
               [pfx [prop ax1 ax2]] axes]
           {:class (str pfx n)
            :props {prop (px (nth steps (dec n)))
                    ax1 (px (nth steps (dec n)))
                    ax2 (px (nth steps (dec n)))}
            :src ["space" (nth space-keys (dec n))]})
         (for [n (range 1 8)]
           {:class (str "gap-" n) :props {"gap" (px (nth steps (dec n)))}
            :src ["space" (nth space-keys (dec n))]}))
        typed
        (for [[cls k] type-class
              :let [st (get typ k)]]
          {:class cls
           :props {"font-size" (px (get st "s"))
                   "line-height" (px (get st "l"))
                   "font-weight" (str (get st "w"))}
           :src ["type" "scale" k]})
        toned
        (mapcat (fn [[ramp rs]]
                  (for [step (sort-by step-num rs)
                        :let [hex (get-in t [ramp step])]
                        [pfx prop] [["c-" "color"]
                                    ["bg-" "background-color"]
                                    ["b-" "border-color"]]]
                    {:class (str pfx ramp "-" step) :props {prop hex} :src [ramp step]}))
                ramp-steps)
        role-rules
        (for [[cls [prop role]] roles]
          {:class cls :props {prop (hex-of role)} :src ["semantic" role]})
        radius-rules
        (for [[cls k] radius]
          {:class cls :props {"border-radius" (if (= k "full") "999px" (px (get-in t ["radius" k])))}
           :src ["radius" k]})
        elev-rules
        (for [[cls k] elev]
          {:class cls :props {"box-shadow" (get-in t ["elevation" k])} :src ["elevation" k]})
        hl-rule
        [{:class "hl"
          :props {"border-top" (str "1px solid " (hex-of "hairline"))
                  "border-bottom" (str "1px solid " (hex-of "hairline"))}
          :src ["semantic" "hairline"]}]
        stroke-rules
        (for [[cls k] stroke]
          {:class cls :props {"border-width" (get-in t ["stroke" k])} :src ["stroke" k]})
        motion-rules
        (for [[cls k] motion]
          {:class cls
           :props {"transition-duration" (get-in t ["motion" k])
                   "transition-timing-function" (get-in t ["motion" "ease"])
                   "transition-property" "color, background-color, border-color, opacity, transform"}
           :src ["motion" k]})
        measure-rules
        (for [[cls k] measure]
          {:class cls :props {"max-width" (get-in t ["measure" k])} :src ["measure" k]})
        weight-rules
        (for [[cls k] weight]
          {:class cls
           :props {"font-weight" (if (= k "fw6semi")
                                   (str (get-in typ ["3" "w"]))
                                   (str (get-in t ["weight" k])))}
           :src (if (= k "fw6semi") ["type" "scale" "3" "w"] ["weight" k])})
        track-rules
        (for [[cls k] track]
          {:class cls :props {"letter-spacing" (get-in t ["track" k])} :src ["track" k]})
        serif-rule
        [{:class "f-serif" :props {"font-family" (get-in t ["type" "serif"])}
          :src ["type" "serif"]}]
        layout-primitives
        ;; fixed semantics, closed set — the gate prints that these are not
        ;; token-sourced (no token owns an overflow or a flex direction)
        (map (fn [[cls props]] {:class cls :props props :src nil})
             [["flx" {"display" "flex"}]
              ["flx-row" {"display" "flex" "flex-direction" "row"}]
              ["flx-col" {"display" "flex" "flex-direction" "column"}]
              ["items-center" {"align-items" "center"}]
              ["items-start" {"align-items" "flex-start"}]
              ["items-end" {"align-items" "flex-end"}]
              ["justify-center" {"justify-content" "center"}]
              ["justify-between" {"justify-content" "space-between"}]
              ["justify-start" {"justify-content" "flex-start"}]
              ["justify-end" {"justify-content" "flex-end"}]
              ["wrap" {"flex-wrap" "wrap"}]
              ["flex-1" {"flex" "1 1 0%"}]
              ["ov-auto" {"overflow" "auto"}]
              ["ov-hide" {"overflow" "hidden"}]
              ["mn-w-0" {"min-width" "0"}]
              ["mn-h-0" {"min-height" "0"}]
              ["ellipsis" {"overflow" "hidden" "text-overflow" "ellipsis"
                           "white-space" "nowrap"}]])
        sizing
        (for [n (distinct (vals (get t "workbench")))
              :when (integer? n)
              _ [pfx prop] [["w" "width"] ["h" "height"]]]
          {:class (str pfx "-" n) :props {prop (px n)}
           :src ["workbench" (str pfx)]})]
    (concat spacing typed toned role-rules radius-rules elev-rules hl-rule
            stroke-rules motion-rules measure-rules weight-rules track-rules
            serif-rule layout-primitives
            sizing
            [{:class "h-100vh" :props {"height" "100vh"} :src nil}
             {:class "w-100vw" :props {"width" "100vw"} :src nil}
             {:class "h-100%" :props {"height" "100%"} :src nil}
             {:class "w-100%" :props {"width" "100%"} :src nil}])))

(def classes
  "The closed class set — every class the generated stylesheet owns. The cls
  helper accepts only members; a class that is not here does not exist."
  (delay (into #{} (map :class) (emit-rules))))

(defn cls
  "The one class helper (SPEC 04 §1): (cls :pa3 :bg-desk :t2) → a class
  string. An unknown class or an off-scale literal throws — unrepresentable,
  not handled (canon 20)."
  [& ks]
  (let [set @classes]
    (doseq [k ks]
      (let [n (name k)]
        (when-not (contains? set n)
          (throw (ex-info (str "no such class: " (pr-str k)
                               " — a class the stylesheet does not own does not exist")
                          {:class k :closed-count (count set)})))))
    (clojure.string/join " " (map name ks))))

(defn emit-css
  "The generated stylesheet, from the class table. Pure: identical bytes for
  identical tokens (the golden gate compares this to the checked-in file)."
  []
  (let [body (clojure.string/join
              (for [{:keys [class props]} (emit-rules)]
                (str "." class "{"
                     (clojure.string/join (for [[k v] props] (str k ":" v ";")))
                     "}")))]
    (str "/* generated from ds/tokens.edn by valoric.ds/emit-css — do not edit;\n"
         "   a class that is not here does not exist (SPEC 04 §1) */\n" body "\n")))

#?(:clj
   (defn emit-file!
     "Write the generated stylesheet to public/styles.css (JVM only)."
     []
     (spit "public/styles.css" (emit-css))))
