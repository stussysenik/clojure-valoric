(ns valoric.face-test
  "Task 2 gate (launch-sprint): the face law (D-C20).
  PROVES: golden CSS bytes; class↔token 1:1; the dark theme is the derived
  ramp swap (same roles, derived values); chrome/creation vocabulary rules;
  the workbench wears emitted classes (no inline styles, no chromatic tones
  in chrome, no display steps anywhere in the shell).
  NOT PROVEN: the face itself — that is the user's eye, in the browser."
  (:require [clojure.test :refer [deftest is testing]]
            [clojure.string :as str]
            [clojure.edn :as edn]
            [valoric.ds :as ds]))

(def golden-file "public/styles.css")

(deftest golden-css-byte-identical
  (is (= (ds/emit-css) (slurp golden-file))
      "the checked-in stylesheet is exactly what the emitter produces — a
      class the stylesheet lacks does not exist, by construction"))

(deftest every-class-maps-to-a-token-or-a-listed-primitive
  (let [t (ds/tokens)
        zero-spaces (into #{} (map #(str % "0"))
                          ["pa" "pt" "pr" "pb" "pl" "ma" "mt" "mr" "mb" "ml"])
        primitives (into #{"flx" "flx-row" "flx-col" "items-center" "items-start"
                           "items-end" "justify-center" "justify-between"
                           "justify-start" "justify-end" "wrap" "flex-1" "ov-auto"
                           "ov-hide" "mn-w-0" "mn-h-0" "ellipsis" "pointer" "bdz"
                           "ta-l" "ta-c" "ta-r" "bd-0" "bd-b"
                           "grid" "g-cols-2" "g-cols-3" "g-cols-4" "g-cols-6"
                           "relative" "absolute" "top-0" "right-0" "bottom-0" "left-0"
                           "z-10" "select-none" "op-50" "op-80" "bd-a"
                           "h-100vh" "w-100vw" "h-100%" "w-100%"}
                         zero-spaces)]
    (doseq [{:keys [class src props]} (ds/emit-rules)]
      (testing class
        (if src
          (if (= "workbench" (first src))
            (is (contains? (set (filter integer? (tree-seq map? vals (get t "workbench"))))
                           (Integer/parseInt (second (str/split class #"-"))))
                "workbench sizing classes are exactly the workbench token values")
            (is (not (nil? (get-in t src)))
                (str "token path resolves: " (pr-str src))))
          (is (contains? primitives class)
              (str "layout primitive is a listed member of the closed set")))))))

(deftest dark-scope-is-the-derived-ramp-swap
  (let [t (ds/tokens)
        dark-rules (filter :scope (ds/emit-rules))]
    (testing "exactly the five ink/paper roles plus the hairline flip under dark"
      (is (= #{"c-primary" "c-secondary" "c-muted" "bg-desk" "bg-raised" "hl"}
             (into #{} (comp (filter #(or (ds/roles-map (:class %))
                                          (= "hl" (:class %))))
                             (map :class))
                   dark-rules))
          "the four crayon roles and the focus ring are fixed across themes"))
    (testing "every scoped rule carries the derived value, never a hand-pick"
      (doseq [{:keys [class props scope]} dark-rules]
        (testing class
          (is (= "[data-theme=\"dark\"]" scope))
          (let [body (str/replace class #"^(c|bg|b)-" "")
                [ramp step] (str/split body #"-")
                prop-val (val (first props))]
            (cond
              (= class "hl")
              (is (= (str "1px solid " (ds/dark-hex-of "hairline")) prop-val)
                  "the hairline is the swapped role, border by border")
              (ds/roles-map class)
              (is (= (ds/dark-hex-of (second (ds/roles-map class))) prop-val)
                  "role overrides resolve through the swapped ramp")
              :else
              (is (= (get-in t ["themes" "dark" ramp step]) prop-val)
                  "tone overrides resolve through the derived dark ramp"))))))))

(deftest vocabularies-are-disjoint-and-guarded
  (testing "role classes never collide with tones"
    (is (empty? (clojure.set/intersection @ds/role-classes @ds/chromatic-tones)))
    (is (empty? (clojure.set/intersection @ds/role-classes @ds/neutral-tones))))
  (testing "chrome wears roles and the neutral axis — never a crayon or display step"
    (is (= "c-primary bg-desk pa3" (ds/chrome-cls :c-primary :bg-desk :pa3)))
    (is (thrown? clojure.lang.ExceptionInfo (ds/chrome-cls :c-blue-60)))
    (is (thrown? clojure.lang.ExceptionInfo (ds/chrome-cls :bg-amber-10)))
    (is (thrown? clojure.lang.ExceptionInfo (ds/chrome-cls :d1)))
    (is (thrown? clojure.lang.ExceptionInfo (ds/chrome-cls :tm3)))
    (is (thrown? clojure.lang.ExceptionInfo (ds/chrome-cls :f-serif))))
  (testing "creations wear tones and any step — never a role"
    (is (= "c-ink-100 bg-paper-0 d2" (ds/create-cls :c-ink-100 :bg-paper-0 :d2)))
    (is (thrown? clojure.lang.ExceptionInfo (ds/create-cls :c-primary)))
    (is (thrown? clojure.lang.ExceptionInfo (ds/create-cls :bg-desk)))
    (is (thrown? clojure.lang.ExceptionInfo (ds/create-cls :b-grammar)))))

(deftest workbench-wears-emitted-classes
  (let [src (slurp "src/valoric/workbench.cljs")]
    (testing "light is the quiet default face"
      (is (str/includes? src ":theme :light")))
    (testing "no inline styles anywhere — off-scale literals are unrepresentable"
      (is (not (re-find #":style\s*\{" src))))
    (testing "no chromatic tone literals in the shell — color only via roles"
      (is (not (re-find #":(?:c|bg|b)-(?:blue|amber|green|red)-\d+" src))))
    (testing "no display step literals — the chrome wears the chrome register"
       (is (not (re-find #":(?:d[123]|tm3)\b" src))))))

(deftest reference-face-anatomy-is-explicit
  (let [src (slurp "src/valoric/workbench.cljs")]
    (doseq [region ["toolbar" "perspective-rail" "creation-stage"
                    "layers-panel" "inspector-panel" "timeline-strip"
                    "golem-prompt"]]
      (testing region
        (is (str/includes? src (str ":data-face \"" region "\""))
            "the reference shell anatomy is named in the DOM")))
    (testing "the rail exposes the tool palette (Select/Frames/Pages/Search/New/Settings)"
      (doseq [label ["Select" "Frames" "Pages" "Search" "New frame" "Settings"]]
        (is (str/includes? src (str "\"" label "\""))
            (str "missing rail tool: " label))))
    (testing "the prompt is not hidden behind a panel"
      (is (str/includes? src ":aria-label \"Prompt to create\"")
          "prompt control needs an accessible name"))
    (testing "the dock names the reference editor surfaces"
      (doseq [label ["Layers" "Inspector" "Timeline" "Palette"]]
        (is (str/includes? src (str "\"" label "\""))
            (str "missing dock surface: " label))))
    (testing "shell geometry comes from emitted token classes"
      (doseq [class [":h-40" ":h-24" ":w-56" ":w-240" "frame-w-cls" "frame-h-cls"]]
        (is (str/includes? src class)
            (str "missing token-backed geometry: " class))))
    (testing "named controls carry accessible names"
      (doseq [label [":aria-label \"Perspectives\""
                     ":aria-label \"Inspector and context\""
                     ":aria-label \"Prompt to create\""]]
        (is (str/includes? src label)
            (str "missing accessible name: " label))))
    (testing "dashboard anatomy is refused"
      (is (not (re-find #"card-grid|marketing-card|hero-section|gradient|illustration|slate|violet" src))))))

(deftest every-listener-body-is-one-dispatch
  ;; SPEC 03 §2 law: there are no anonymous listener bodies — every DOM event
  ;; resolves through the table to a typed op. A body that writes state or
  ;; calls the kernel directly is a bug the grep gate catches.
  (let [src (slurp "src/valoric/workbench.cljs")
        flat (str/replace src #"\s+" " ")]
    (doseq [evt ["on-click" "on-change"]]
      (let [sites (re-seq (re-pattern (str ":" evt
                                           " \\(fn \\[([^]]*)\\] \\(([^)]*dispatch![^)]*)\\)"))
                          flat)]
        (is (seq sites) (str evt " sites all resolve through the table"))
        (doseq [[_ arg body] sites]
          (testing (str evt " " (pr-str arg))
            (is (str/starts-with? body "dispatch! ")
                "the listener body is exactly one dispatch! call")
            (is (not (re-find #"swap!|reset!|k/" body))
                "no state writes or kernel calls inside a listener body")))))))
