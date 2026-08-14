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

(defn frame-sizes
  "The device frame presets (SPEC 03 §4): phone/tablet/desktop w+h from the
  tokens' workbench section — the single source, never hand-copied."
  []
  (get-in (tokens) ["workbench" "frame"]))

(defn frame-size
  "One preset as {:h int :w int}, or nil for a key the tokens do not name."
  [k]
  (get (frame-sizes) (name k)))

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

(def space-steps-order
  "The spacing ladder, in class order (SPEC 04 §2): space token key at each
  step 1..7 — the same ladder the emitter iterates. within-group shares the
  unit value, so it lands on the same step."
  ["micro" "inline" "unit" "group-pad" "between-groups" "between-sections" "page"])

(def space-aliases
  "Space keys whose value already has a step (same px, one class — canon 2:
  one concept per name, one class per value)."
  {"within-group" "unit"})

(def ^:private space-keys
  ;; SPEC 04 §2 — steps 1..7 map the space tokens in order; there is no step 8
  space-steps-order)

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

(defn- ramp-of
  "The ramp a color spec walks to ('ink-100' → \"ink\", 'text-primary' →
  'ink-100' → \"ink\"). Theme-dependence is decided at the ramp, by test."
  [spec]
  (let [t (tokens)]
    (loop [s spec]
      (if-let [sem (get-in t ["semantic" s])]
        (recur sem)
        (first (str/split s #"-"))))))

(defn dark-hex-of
  "D-C20: the dark theme is a ramp swap — same roles, swapped values. A
  monochrome spec (ink/paper) resolves through the derived dark ramp; a
  crayon spec resolves identically in both themes (the four meanings are
  fixed)."
  [spec]
  (let [t (tokens)
        resolved (loop [s spec]
                    (if-let [sem (get-in t ["semantic" s])]
                      (recur sem)
                      s))
        [ramp step] (str/split resolved #"-")
        dark (get-in t ["themes" "dark" ramp step])]
    (or dark (get-in t [ramp step]))))

(defn- px [v] (str v "px"))

(defn color-of
  "The hex of a color spec, per theme (D-C20): the dark theme is a ramp swap
  — monochrome specs (ink/paper, roles that walk there) resolve through the
  derived dark set; the four crayon meanings resolve identically in both
  themes. The canvas seat and the emitter resolve colors through the same
  walk."
  [spec theme]
  (if (= theme :dark) (dark-hex-of spec) (hex-of spec)))

(def dark-scope
  "D-C20: the dark theme is a scoped ramp swap — one class table, two value
  sets; the same classes resolve per theme, decided once at the root."
  "[data-theme=\"dark\"]")

(def roles-map
  "The role class table (SPEC 04 §4): chrome wears roles, creations wear
  tones. Every role class resolves through the semantic token map."
  {"c-primary" ["color" "text-primary"]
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
   "b-focus" ["border-color" "focus"]})

(def role-classes
  "The closed role class set — the chrome vocabulary's colored members,
  including the hairline group class."
  (delay (into #{"hl"} (map first) roles-map)))

(def chromatic-tones
  "The four crayon ramp classes (blue/amber/green/red) — meaning-bearing,
  refused in chrome (a chrome paint that is a tone is a lint failure)."
  (delay (into #{}
               (mapcat (fn [ramp]
                         (for [step (keys (get (tokens) ramp))
                               pfx ["c-" "bg-" "b-"]]
                           (str pfx ramp "-" step))))
               ["blue" "amber" "green" "red"])))

(def neutral-tones
  "The monochrome ramp classes (ink/paper) — the neutral axis, legal in both
  vocabularies (the D-C20 ink/paper chrome)."
  (delay (into #{}
               (mapcat (fn [ramp]
                         (for [step (keys (get (tokens) ramp))
                               pfx ["c-" "bg-" "b-"]]
                           (str pfx ramp "-" step))))
               ["ink" "paper"])))

(def display-steps
  "SPEC 04 §3 — the display register, refused in chrome: d1…d3, tm3."
  #{"d1" "d2" "d3" "tm3"})

(def type-class-map
  "Token scale keys → type class names (SPEC 04 §3): the same map the emitter
  renders with, so creations resolve steps identically."
  {"t0" "0" "t1" "1" "t2" "2" "t3" "3" "t4" "4"
   "d1" "5" "d2" "6" "d3" "7"
   "tm1" "mono0" "tm2" "mono_1" "tm3" "mono_2"})

(def radius-class-map
  {"br-s" "s" "br-m" "m" "br-l" "l" "br-full" "full"})

(defn space-step
  "Class index (1..7) of a space token key — the shared algebra for gaps and
  padding; a key outside the ladder is unrepresentable."
  [k]
  (let [idx (.indexOf space-steps-order (get space-aliases k k))]
    (when (neg? idx)
      (throw (ex-info (str "no such space step: " (pr-str k)) {:key k})))
    (inc idx)))

(defn space-class
  "A spacing class from a space token key: (space-class \"pa\" \"between-groups\")
  → \"pa5\", (space-class \"gap\" \"within-group\") → \"gap-3\". The class name
  is the step, the value is the token (SPEC 04 §2: padding and margin are
  dashless, the gap class carries the dash)."
  [pfx k]
  (str pfx (when (= pfx "gap") "-") (space-step k)))

(def type-step-aliases
  "Corpus spellings of the mono steps: the reference corpus writes \"_1\"
  where tokens.edn keys the same step \"mono_1\" (SPEC 04 §3, tm2/tm3)."
  {"_1" "mono_1" "_2" "mono_2"})

(defn type-class
  "The type class for a scale step key: \"4\" → \"t4\", \"6\" → \"d2\",
  \"_1\" → \"tm2\" (mono_1). A step the tokens lack is unrepresentable."
  [step]
  (let [s (str step)
        k (get type-step-aliases s s)
        [cls _] (first (filter #(= k (second %)) type-class-map))]
    (or cls (throw (ex-info (str "no such type step: " (pr-str step))
                            {:step step})))))

(defn radius-class
  "The radius class for a radius token key: \"s\" → \"br-s\"."
  [k]
  (let [[cls _] (first (filter #(= k (second %)) radius-class-map))]
    (or cls (throw (ex-info (str "no such radius: " (pr-str k)) {:key k})))))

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
        type-class type-class-map
        radius radius-class-map
        elev {"elev-1" "1" "elev-2" "2" "elev-3" "3" "elev-hard" "hard"}
        stroke {"sk-hair" "hair" "sk-thin" "thin" "sk-thick" "thick"}
        motion {"m-fast" "fast" "m-base" "base" "m-slow" "slow"}
        measure {"m-narrow" "narrow" "m-text" "text" "m-wide" "wide"}
        weight {"fw4" "book" "fw5" "med" "fw6" "fw6semi" "fw7" "bold" "fw9" "black"}
        track {"tr-tight" "tight" "tr-wide" "wide"}
        roles roles-map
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
                   "font-weight" (str (get st "w"))
                   "font-family" (if (str/starts-with? k "mono")
                                   (get-in t ["type" "mono"])
                                   (get-in t ["type" "sans"]))}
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
        dark-toned
        ;; D-C20: the dark theme — scoped overrides of the monochrome ramp
        ;; classes; the values are the derived dark set, never hand-picked
        (mapcat (fn [[ramp steps]]
                  (for [step (sort-by step-num steps)
                        :let [hex (get-in t ["themes" "dark" ramp step])]
                        [pfx prop] [["c-" "color"]
                                    ["bg-" "background-color"]
                                    ["b-" "border-color"]]]
                    {:class (str pfx ramp "-" step) :props {prop hex}
                     :src ["themes" "dark" ramp step]
                     :scope dark-scope}))
                (into {} (map (fn [[r m]] [r (keys m)]))
                      (select-keys (get-in t ["themes" "dark"]) ["ink" "paper"])))
        dark-role-rules
        ;; the same semantic roles, resolved through the swapped ramps — only
        ;; roles whose walk lands on ink/paper are theme-dependent, by test
        (for [[cls [prop role]] roles
              :when (contains? #{"ink" "paper"} (ramp-of role))]
          {:class cls :props {prop (dark-hex-of role)}
           :src ["semantic" role] :scope dark-scope})
        dark-surface-rules
        ;; surface/border roles (bg-desk, bg-raised) are theme-dependent too, but
        ;; their ramps fall outside the ink/paper filter above — resolve them
        ;; through themes.dark.surface / themes.dark.border explicitly
        (for [[cls [prop role]] roles
              :when (contains? #{"surface" "border"} (ramp-of role))]
          {:class cls :props {prop (dark-hex-of role)}
           :src ["semantic" role] :scope dark-scope})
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
          :src ["semantic" "hairline"]}
         ;; the same hairline, swapped under dark — the same role, derived values
         {:class "hl"
          :props {"border-top" (str "1px solid " (dark-hex-of "hairline"))
                  "border-bottom" (str "1px solid " (dark-hex-of "hairline"))}
          :src ["semantic" "hairline"] :scope dark-scope}]
        root-vars
        ;; CSS variables referenced by token values (stroke.hair → var(--hairline-w)):
        ;; the variable is emitted from the same token file, never hand-written
        [{:class nil
          :props {"--hairline-w" (str (get-in t ["hairline" "w"]) "px")}
          :src ["hairline" "w"]}]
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
                           "white-space" "nowrap"}]
              ["pointer" {"cursor" "pointer"}]
              ["bdz" {"box-sizing" "border-box"}]
              ["ta-l" {"text-align" "left"}]
              ["ta-c" {"text-align" "center"}]
              ["ta-r" {"text-align" "right"}]
              ["bd-0" {"border" "0"}]
              ["bd-b" {"border-bottom-width" "1px" "border-bottom-style" "solid"}]
              ["grid" {"display" "grid"}]
              ["g-cols-2" {"grid-template-columns" "repeat(2, 1fr)"}]
              ["g-cols-3" {"grid-template-columns" "repeat(3, 1fr)"}]
              ["g-cols-4" {"grid-template-columns" "repeat(4, 1fr)"}]
              ["g-cols-6" {"grid-template-columns" "repeat(6, 1fr)"}]
              ["relative" {"position" "relative"}]
              ["absolute" {"position" "absolute"}]
              ["top-0" {"top" "0"}]
              ["right-0" {"right" "0"}]
              ["bottom-0" {"bottom" "0"}]
              ["left-0" {"left" "0"}]
              ["z-10" {"z-index" "10"}]
              ["select-none" {"user-select" "none"}]
              ["op-50" {"opacity" "0.5"}]
              ["op-80" {"opacity" "0.8"}]
              ["bd-a" {"border-width" "1px" "border-style" "solid"}]])
        sizing
        (for [n (distinct (filter integer? (tree-seq map? vals (get t "workbench"))))
              [pfx prop] [["w" "width"] ["h" "height"]]]
          {:class (str pfx "-" n) :props {prop (px n)}
           :src ["workbench" (str pfx)]})]
    (concat spacing typed toned role-rules dark-toned dark-role-rules dark-surface-rules
            radius-rules elev-rules hl-rule root-vars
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
  (delay (into #{} (keep :class) (emit-rules))))

(defn tone-class
  "A tone class from a creation style value (SPEC 04 §4): (tone-class \"bg\"
  \"ink-100\") → \"bg-ink-100\". A semantic role is refused — creations wear
  tones, never roles (unrepresentable, not handled)."
  [pfx spec]
  (let [t (tokens)
        resolved (loop [s spec]
                   (if (get-in t ["semantic" s])
                     (throw (ex-info (str "creations wear tones, not roles: "
                                          (pr-str spec))
                                     {:spec spec}))
                     s))
        n (name resolved)
        cls (str pfx "-" n)]
    (when-not (contains? @classes cls)
      (throw (ex-info (str "no such tone class: " (pr-str cls)) {:spec spec})))
    cls))

(defn grid-class
  "A grid column class from a creation cols value: 3 → \"g-cols-3\". A column
  count the layout algebra lacks is unrepresentable."
  [n]
  (let [cls (str "g-cols-" n)]
    (when-not (contains? @classes cls)
      (throw (ex-info (str "no such grid class: " (pr-str n)) {:cols n})))
    cls))

(defn cls
  "The one class helper (SPEC 04 §1): (cls :pa3 :bg-desk :t2) → a class
  string. An unknown class or an off-scale literal throws — unrepresentable,
  not handled (canon 20)."
  [& ks]
  ;; nil = absence: a style spec the IR lacks contributes no class (the
  ;; creation resolver passes (when spec …) through the same entry point)
  (let [ks (remove nil? ks)
        set @classes]
    (doseq [k ks]
      (let [n (name k)]
        (when-not (contains? set n)
          (throw (ex-info (str "no such class: " (pr-str k)
                               " — a class the stylesheet does not own does not exist")
                          {:class k :closed-count (count set)})))))
    (clojure.string/join " " (map name ks))))

(defn chrome-cls
  "The chrome vocabulary (SPEC 04 §4): role classes and the neutral ink/paper
  axis, chrome type register, layout — never a chromatic tone, never a
  display step, never the serif. A violation throws — unrepresentable."
  [& ks]
  (doseq [k (remove nil? ks)]
    (let [n (name k)]
      (cond
        (contains? @chromatic-tones n)
        (throw (ex-info (str "chrome wears roles, not tones: " (pr-str k))
                        {:class k}))
        (contains? display-steps n)
        (throw (ex-info (str "display step refused in chrome: " (pr-str k))
                        {:class k}))
        (= n "f-serif")
        (throw (ex-info "the serif is refused in chrome" {:class k})))))
  (apply cls ks))

(defn create-cls
  "The creation vocabulary (SPEC 04 §4): tones and layout, any type step —
  never a role class. A violation throws — unrepresentable."
  [& ks]
  (doseq [k (remove nil? ks)]
    (let [n (name k)]
      (when (contains? @role-classes n)
        (throw (ex-info (str "creations wear tones, not roles: " (pr-str k))
                        {:class k})))))
  (apply cls ks))

(defn emit-css
  "The generated stylesheet, from the class table. Pure: identical bytes for
  identical tokens (the golden gate compares this to the checked-in file).
  Scoped rules (the D-C20 dark swap) render under their selector; a nil
  :class renders as :root."
  []
  (let [body (clojure.string/join
              (for [{:keys [class props scope]} (emit-rules)
                    :let [sel (if class
                                (if scope
                                  ;; the theme root may carry the class itself
                                  (str scope " ." class "," scope "." class)
                                  (str "." class))
                                ":root")]]
                (str sel "{"
                     (clojure.string/join (for [[k v] props] (str k ":" v ";")))
                     "}")))]
    (str "/* generated from ds/tokens.edn by valoric.ds/emit-css — do not edit;\n"
         "   a class that is not here does not exist (SPEC 04 §1) */\n" body "\n")))

#?(:clj
   (defn emit-file!
     "Write the generated stylesheet to public/styles.css (JVM only)."
     []
     (spit "public/styles.css" (emit-css))))
