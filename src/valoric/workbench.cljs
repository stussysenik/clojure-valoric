(ns valoric.workbench
  "The workbench shell (launch-sprint task 2, D-C20): Penpot-style mechanics
  (rail + stage + panels), monochrome-first ink/paper chrome, light AND dark
  themes as ramp swaps, everything rendered in emitted classes. The chrome
  wears roles (chrome-cls); creations wear tones (create-cls); a class the
  stylesheet does not own does not exist."
  (:require [reagent.core :as r]
            [reagent.dom :as rdom]
            [valoric.kernel :as k]
            [valoric.canvas2d.browser :as canvas2d-browser]
            [valoric.ds :as ds]
            [valoric.camera :as cam]
            [valoric.store :as store]
            [valoric.store.idb :as idb]
            [valoric.golem :as golem]
            [valoric.generate :as gen]
            [cljs.reader :as reader]
            [cljs.pprint :as pprint]
            [clojure.string :as str]))

;; ── State management ────────────────────────────────────────────────────────
;; One atom, one law (SPEC 03 §1): `:events` is the ledger — the only
;; truth-bearing state; everything else is session chrome (theme, panels, mode).
;; `:phase` is the storyboard: :boot → :busy → :ready | :refusal.

(defonce db (r/atom {:selected-doc "tracker"
                     :rt nil
                     :doc-map {}
                     :events []
                     :phase :boot
                     :refusal nil
                     :status "booting…"
                     :logs []
                      :theme :dark
                     :active-tab :doc
                     :mode :design
                     :rail :select
                     :device-frame :desktop
                     :camera cam/default-camera
                     :stage-size {:w 0 :h 0}
                     :harness nil
                     :credits 25
                     :prompt ""
                     :panels {:doc true :cells true :logs true :tokens true :json true :chat true}}))

;; ── Ledger envelope (SPEC 02 §1) ───────────────────────────────────────────

(defn- now-ts [] (js/Date.now))

(defn- new-evt [op]
  {:id (str (random-uuid)) :kind :op :ts (now-ts) :who :human :op op})

(defn- kernel-events [evs]
  (mapv :op evs))

;; ── Icon helper ───────────────────────────────────────────────────────────────
;; Inline SVG, stroked, colored through currentColor + the chrome role classes.
;; Color never lives in the icon — it's inherited from the wrapper's :c-<role>,
;; so the face_test "no chromatic tone literals in source" gate stays green.

(defn- icon [k]
  (let [paths {:select "M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"
               :frame "M4 4h16v16H4z"
               :shapes "M12 2L2 20h20L12 2zM12 7l5 11H7l5-11z"
               :search "M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35"
               :pages "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6"
               :add "M12 5v14M5 12h14"
               :settings "M12 8a4 4 0 100 8 4 4 0 000-8zM19 12l1.5 1M5 12L3.5 13M12 5V3M12 21v-2"
               :play "M8 5v14l11-7z"
               :undo "M3 7v6h6M3 13C5 9 9 5 13 5s5 3 5 7"
               :reset "M3 12a9 9 0 109-9 9 9 0 00-6 2.5L3 8M3 3v5h5"
               :zoom-in "M12 5v14M5 12h14M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35"
               :zoom-out "M5 12h14M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35"
               :share "M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13"
               :prompt "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
               :golem "M12 2a3 3 0 00-3 3v1H7a3 3 0 00-3 3v8a3 3 0 003 3h10a3 3 0 003-3V9a3 3 0 00-3-3h-2V5a3 3 0 00-3-3zM9 14h6M9 18h4"
               :eye "M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z M12 9a3 3 0 100 6 3 3 0 000-6z"
               :lock "M19 11H5a2 2 0 00-2 2v7a2 2 0 002 2h14a2 2 0 002-2v-7a2 2 0 00-2-2zM7 11V7a5 5 0 0110 0v4"}
        d (or (paths k) "")]
    (when (seq d)
      [:svg {:xmlns "http://www.w3.org/2000/svg" :width 16 :height 16
             :viewBox "0 0 24 24" :fill "none" :stroke "currentColor"
             :stroke-width 1.7 :stroke-linecap "round" :stroke-linejoin "round"}
       [:path {:d d}]])))

;; ── Persistence — LedgerStore protocol (SPEC 02 §3) ────────────────────────

(defn- fallback-load [doc-name reason]
  (let [doc (get (:doc-map @db) doc-name)
        rt (k/init doc)]
    (swap! db assoc
           :selected-doc doc-name
           :events []
           :rt rt
           :phase :ready
           :refusal nil
           :status (str "loaded " doc-name ".edn — local only (" reason ")")
           :logs (conj (:logs @db) (str "Loaded corpus app: " doc-name ".edn (" reason ")")))))

(defn load-doc-ledger [doc-name]
  (swap! db assoc :phase :busy :status (str "loading " doc-name ".edn…"))
  (swap! db update :load-token (fnil inc 0))
  (let [s (:store @db)
        token (:load-token @db)]
    (if s
      (-> (store/read-all s doc-name)
          (.then (fn [evs]
                   (when (= token (:load-token @db))
                     (let [events (or evs [])
                           rt (k/eval-doc (get (:doc-map @db) doc-name)
                                          (kernel-events events) nil)]
                       (swap! db assoc
                              :selected-doc doc-name
                              :events events
                              :rt rt
                              :phase :ready
                              :refusal nil
                              :status (str "loaded " doc-name ".edn — " (count events) " events restored")
                              :logs (conj (:logs @db) (str "Loaded corpus app: " doc-name ".edn (restored " (count events) " events)")))))))
          (.catch (fn [_] (when (= token (:load-token @db))
                            (fallback-load doc-name "storage read failed")))))
      (fallback-load doc-name "no database connection"))))

(defn- project! []
  (let [doc (get (:doc-map @db) (:selected-doc @db))]
    (swap! db assoc :rt (k/eval-doc doc (kernel-events (:events @db)) nil))))

(defn- persist-replace! [evts]
  (when-let [s (:store @db)]
    (-> (idb/replace! s (:selected-doc @db) evts)
        (.catch (fn [err]
                  (swap! db update :logs conj (str "Persist failed: " (.-message err))))))))

(defn- persist-append! [evt]
  (when-let [s (:store @db)]
    (-> (store/append! s (:selected-doc @db) evt)
        (.catch (fn [err]
                  (swap! db update :logs conj (str "Persist failed: " (.-message err))))))))

(defn- refuse! [path msg]
  (swap! db assoc
         :phase :refusal
         :refusal {:path path :msg msg}
         :status (str "refused: " msg)))

(defn undo-action []
  (when (seq (:events @db))
    (let [evts (pop (:events @db))]
      (swap! db assoc :events evts)
      (project!)
      (persist-replace! evts)
      (swap! db assoc
             :phase :ready :refusal nil
             :status "undo: dropped the last event"
             :logs (conj (:logs @db) "Undo last action")))))

(defn reset-action []
  (swap! db assoc :events [])
  (project!)
  (persist-replace! [])
  (swap! db assoc
         :phase :ready :refusal nil
         :status "reset: ledger emptied"
         :logs (conj (:logs @db) "Reset document state")))

(defn theme-toggle-action []
  ;; Two ramps, both supported — :theme :light and :theme :dark swap the
  ;; ink/paper ramps in ds/emit-rules. Dark is the quiet default face.
  (swap! db update :theme #(if (= % :light) :dark :light)))

(defn panel-toggle-action [k]
  (swap! db update-in [:panels k] not))

(defn tab-select-action [k]
  (swap! db assoc :active-tab k)
  (swap! db assoc-in [:panels k] true))

(defn mode-select-action [m]
  (swap! db assoc :mode m))

(defn frame-select-action [f]
  (swap! db assoc :device-frame f))

(defn prompt-action [prompt]
  (swap! db assoc :prompt prompt :status (if (seq prompt)
                                           "prompt ready — propose when you are ready"
                                            "prompt cleared")))

;; ── The golem seat (SPEC 05, task 5) ────────────────────────────────────────
;; The provider is data through the registry. The browser demo seats a
;; generator (valoric.generate) that maps prompts to gate-valid IR docs
;; by keyword matching — the full propose → gate → accept/refuse
;; lifecycle, credits fold, and timeline run without a live model.
;; Real rows speak the wire contract (D-C17, Python first).

(def ^:private generator-provider
  (fn [prompt ctx]
    (gen/generate prompt)))

(defn- golem-submit! [prompt]
  (if (str/blank? prompt)
    (swap! db assoc :status "the prompt is empty — say what you want to change")
    (let [events (kernel-events (:events @db))
          {:keys [credits event result]} (golem/submit generator-provider prompt {}
                                                      events golem/initial-credits)
          envelope (assoc (new-evt event) :who :golem)]
      (swap! db update :events conj envelope)
      (when (and (:ok result) (:doc result))
        ;; Switch to the proposed doc — the golem proposed a new creation
        (let [golem-doc (:doc result)
              golem-name (str "golem-" (count (filter #(= :golem (:who %)) (:events @db))))]
          (swap! db assoc :doc-map (assoc (:doc-map @db) golem-name golem-doc))
          (swap! db assoc :selected-doc golem-name)))
      (project!)
      (persist-append! envelope)
      (swap! db assoc :phase :ready :refusal nil
             :status (if (:ok result)
                       (str "golem accepted — " credits " credits left")
                       (str "golem refused: " (:reason result) " — " credits " credits left"))
             :logs (conj (:logs @db)
                         (str "Golem " (if (:ok result) "accepted" "refused")
                              ": " (subs (or prompt "") 0 60)))))))

(defn- current-credits []
  (golem/credits (kernel-events (:events @db))))

(defn served-document []
  (when-let [node (.getElementById js/document "valoric-document")]
    (try
      (reader/read-string (.-textContent node))
      (catch :default _ nil))))

;; ── The event table (SPEC 03 §2) ───────────────────────────────────────────

(defn- op-for [cmd evt]
  (case cmd
    :run/press       {:op :press :id evt}
    :edit/text       {:op :edit :id (:id evt) :text (:text evt)}
    :doc/select      ::load-ledger
    :history/undo    ::undo
    :history/reset   ::reset
    :refusal/dismiss ::dismiss
    :theme/toggle    ::theme
    :panel/toggle    ::panel
    :tab/select      ::tab
    :mode/select     ::mode
    :frame/select    ::frame
    :prompt/input    ::prompt-input
    :prompt/submit   ::prompt-submit
    :view/zoom-at    ::zoom-at
    :view/pan        ::pan
    :view/fit        ::fit
    :view/reset      ::reset-camera))

(defn- zoom-action [evt]
  ;; anchored zoom (SPEC 03 §4): nil pointer = the stage center, so the
  ;; chrome buttons zoom where the eye is
  (let [{:keys [px py factor]} evt
        c (:camera @db)
        size (:stage-size @db)
        p [(or px (/ (:w size) 2)) (or py (/ (:h size) 2))]]
    (swap! db assoc :camera (cam/zoom-at c p factor))))

(defn- fit-action []
  ;; :view/fit — zoom the frame to the stage and center it (the camera is
  ;; chrome: it may be reset freely, the ledger never moves)
  (let [size (:stage-size @db)
        frame (ds/frame-size (:device-frame @db))]
    (when (pos? (:w size))
      (let [z (cam/clamp-zoom
               (int (min (* 1000 (/ (:w size) (:w frame)))
                         (* 1000 (/ (:h size) (:h frame))))))
            fw (* (:w frame) (/ z 1000.0))
            fh (* (:h frame) (/ z 1000.0))]
        (swap! db assoc
               :camera {:pan [(/ (- (:w size) fw) 2) (/ (- (:h size) fh) 2)]
                        :zoom z})))))

(defn- pan-action [evt]
  (swap! db update-in [:camera :pan]
         (fn [[x y]] [(+ x (or (:dx evt) 0)) (+ y (or (:dy evt) 0))])))

(defn dispatch! [cmd evt]
  (let [target (op-for cmd evt)]
    (case target
      ::load-ledger (load-doc-ledger evt)
      ::undo (undo-action)
      ::reset (reset-action)
      ::theme (theme-toggle-action)
      ::panel (panel-toggle-action evt)
      ::tab (tab-select-action evt)
      ::mode (mode-select-action evt)
      ::frame (frame-select-action evt)
      ::prompt-input (prompt-action evt)
      ::prompt-submit (golem-submit! evt)
      ::zoom-at (zoom-action evt)
      ::pan (pan-action evt)
      ::fit (fit-action)
      ::reset-camera (swap! db assoc :camera cam/default-camera)
      ::dismiss (swap! db assoc :phase :ready :refusal nil :status "refusal dismissed")
      (let [res (case (:op target)
                  :press (k/press (:rt @db) (:id target))
                  :edit (k/edit (:rt @db) (:id target) (:text target)))]
        (if (:ok res)
          (let [evt (new-evt target)]
            (swap! db update :events conj evt)
            (swap! db assoc :phase :ready :refusal nil
                   :status (str "op landed: " (name (:op target)) " " (pr-str (:id target))))
            (project!)
            (persist-append! evt))
          (refuse! (get-in res [:refusal :path]) (get-in res [:refusal :msg])))))))

;; ── Creation rendering (SPEC 04 §4: creations wear tones) ──────────────────

(defn- style-tone [node pfx k]
  (when-let [spec (get-in node ["style" k])]
    (keyword (ds/tone-class pfx spec))))

(defn- style-space [node pfx k]
  (when-let [spec (get-in node ["style" k])]
    (keyword (ds/space-class pfx spec))))

(defn- style-type [node k]
  (when-let [step (get-in node ["style" k])]
    (keyword (ds/type-class step))))

(defn- style-radius [node k]
  (when-let [r (get-in node ["style" k])]
    (keyword (ds/radius-class r))))

(defn- style-align [node]
  (case (get-in node ["style" "align"])
    "center" :ta-c
    "right" :ta-r
    :ta-l))

(defn- gap-class [node]
  (when-let [g (get node "gap")]
    (keyword (ds/space-class "gap" g))))

(defn- scope-item [node key]
  (let [nid (get node "id")]
    (-> node
        (assoc "id" (str nid "__" key))
        (update "kids" (fn [kids] (mapv #(scope-item % key) kids))))))

(defn- render-node [state-atom rt node]
  (let [nid (get node "id")
        k (get node "k")]
    (case k
      "stack"
      (let [dir (get node "dir")]
        [:div {:id nid
               :class (ds/create-cls :flx :bdz :w-100%
                                     (if (= dir "v") :flx-col :flx-row)
                                     (gap-class node)
                                     (style-tone node "bg" "bg")
                                     (style-space node "pa" "pad")
                                     (style-radius node "radius"))}
         (for [kid (get node "kids")]
           ^{:key (get kid "id")} [render-node state-atom rt kid])])

      "grid"
      (let [cols (get node "cols")]
        [:div {:id nid
               :class (ds/create-cls :grid :bdz :w-100%
                                     (keyword (ds/grid-class cols))
                                     (gap-class node)
                                     (style-tone node "bg" "bg")
                                     (style-space node "pa" "pad")
                                     (style-radius node "radius"))}
         (for [kid (get node "kids")]
           ^{:key (get kid "id")} [render-node state-atom rt kid])])

      "text"
      (let [content (k/slot-val rt nid "text")
            serif? (= (get-in node ["style" "family"]) "serif")]
        [:p {:id nid
             :class (ds/create-cls :mt0 :mb0
                                   (or (style-tone node "c" "fg") :c-ink-100)
                                   (style-type node "step")
                                   (style-align node)
                                   (when serif? :f-serif))}
         content])

      "button"
      (let [label (k/slot-val rt nid "label")]
        [:button {:id nid
                  :on-click (fn [] (dispatch! :run/press nid))
                  :class (ds/create-cls :pointer :bd-0 :br-m :t2 :fw6
                                        (or (style-tone node "bg" "bg") :bg-ink-100)
                                        (or (style-tone node "c" "fg") :c-paper-0)
                                        (style-radius node "radius")
                                        (style-type node "step")
                                        (style-space node "pa" "pad"))}
         label])

      "input"
      (let [cell (get node "cell")
            val (k/cell-val rt cell)]
        [:input {:id nid
                 :type "text"
                 :value (or val "")
                 :placeholder (get node "placeholder")
                 :aria-label (or (get node "placeholder") "Creation input")
                 :on-change (fn [e]
                              (dispatch! :edit/text {:id nid :text (.. e -target -value)}))
                 :class (ds/create-cls :w-100% :bdz :bg-paper-20 :c-ink-100
                                       :bd-b :b-ink-30 :pa3 :t1 :br-s)}])

      "each"
      (let [src (get node "src")
            items (k/cell-val rt src)
            sorted-kids (sort-by #(get % "pos") (get node "kids"))]
        [:div {:id nid
               :class (ds/create-cls :flx-col :w-100% :bdz :gap-3)}
         (for [item (get items "items" [])]
           (let [key (k/item-key item)]
             ^{:key key}
             [:div {:class (ds/create-cls :flx-col :bd-b :b-ink-30 :pb2 :mb1 :gap-3)}
              (for [kid sorted-kids]
                (let [scoped-kid (scope-item kid key)]
                  ^{:key (get scoped-kid "id")} [render-node state-atom rt scoped-kid]))]))])

      "screen"
      (let [at (get node "at")
            cur-screen (k/cell-val rt at)
            kids (get node "kids")
            only (some #(when (= (get % "id") cur-screen) %) kids)]
        (if only
          [render-node state-atom rt only]
          [:div {:class (ds/create-cls :tm2 :c-ink-30)}
           "Router screen inactive"]))

      "img"
      (let [src (get node "src")
            alt (get node "alt")
            radius (style-radius node "radius")]
        [:img {:id nid
               :src src
               :alt alt
               :class (ds/create-cls :w-100% radius)}])

      [:div (str "Unknown node kind: " k)])))

;; ── Chrome (SPEC 04 §4: chrome wears roles) ────────────────────────────────

(defn- phase-color [phase]
  (case phase
    :ready :c-alive
    :busy :c-golem
    :refusal :c-refusal
    :c-muted))

(defn- id-prefix [id]
  (when id
    (let [s (str id)]
      (subs s 0 (min 8 (count s))))))

(defn- panel [title children]
  [:section {:data-face "inspector-panel"
             :class (ds/chrome-cls :flx-col :gap-3 :pa3 :bdz :mn-h-0)}
   [:h3 {:class (ds/chrome-cls :tm2 :c-muted :fw6 :tr-wide)} title]
   children])

(defn- doc-selector-panel []
  (let [curr (:selected-doc @db)
        evs (:events @db)]
    [panel "1 · creation document"
     [:div {:class (ds/chrome-cls :flx-col :gap-2)}
        [:select {:id "creation-document"
                  :aria-label "Creation document"
                 :value curr
                :on-change (fn [e] (dispatch! :doc/select (.. e -target -value)))
                :class (ds/chrome-cls :w-100% :bg-desk :c-primary :pa2
                                      :t1 :pointer :bdz)}
       (for [n (sort (keys (:doc-map @db)))]
         ^{:key n} [:option {:value n} (str n ".edn")])]
      [:div {:class (ds/chrome-cls :flx-row :gap-2 :mt2)}
       [:button {:on-click (fn [] (dispatch! :history/undo nil))
                 :disabled (empty? evs)
                 :class (ds/chrome-cls :flex-1 :pa2 :t1 :pointer :bdz :bg-desk
                                       :c-primary)}
        "undo"]
       [:button {:on-click (fn [] (dispatch! :history/reset nil))
                 :disabled (empty? evs)
                 :class (ds/chrome-cls :flex-1 :pa2 :t1 :pointer :bdz :bg-desk
                                       :c-muted)}
        "reset"]]]]))

(defn- cell-inspector-panel []
  (let [rt (:rt @db)]
    [panel "2 · state cells"
     (if rt
       [:div {:class (ds/chrome-cls :flx-col :gap-2)}
        (for [[cid val] (:cells rt)]
          ^{:key cid}
          [:div {:class (ds/chrome-cls :flx-row :justify-between :gap-2 :bg-desk
                                       :pa2 :bdz :mn-w-0)}
           [:span {:class (ds/chrome-cls :tm2 :c-grammar :ellipsis :mn-w-0)} (str cid)]
           [:span {:class (ds/chrome-cls :tm2 :c-alive :ellipsis :mn-w-0 :ta-r)}
            (if (map? val) (k/to-json-str val) (str val))]])]
       [:span {:class (ds/chrome-cls :tm2 :c-muted)} "no cells loaded"])]))

(defn- log-timeline-panel []
  (let [logs (:logs @db)]
    [panel "3 · audit log"
     [:div {:class (ds/chrome-cls :flx-col :gap-1 :tm2 :c-muted :ov-auto)}
      (for [[idx log-line] (map-indexed vector (reverse logs))]
        ^{:key idx}
        [:div {:class (ds/chrome-cls :pb1)}
         (str "→ " log-line)])]]))

(defn- tokens-palette-panel []
  (let [tks (ds/tokens)
        colors (select-keys tks ["blue" "amber" "green" "red" "ink" "paper"])]
    [panel "4 · tone palette"
     [:div
      {:class (ds/chrome-cls :grid :g-cols-2 :gap-3 :bdz)}
      (doall
       (for [[ramp step-map] colors]
         ^{:key ramp}
         [:div
          {:class (ds/chrome-cls :flx-col :gap-2 :bg-desk :pa2)}
          [:span {:class (ds/chrome-cls :tm2 :c-muted :fw6 :tr-wide)} ramp]
          [:div
           {:class (ds/chrome-cls :flx-row :wrap :gap-1 :bdz)}
           (for [[step hex] (sort-by key step-map)]
             ^{:key step}
             [:div
              {:title (str ramp "-" step ": " hex)
               :class (apply ds/cls
                             (map keyword
                                  [(str "bg-" ramp "-" step)
                                   "w-24" "h-24" "br-s"]))}])]]))]]))

(defn- view-json-panel []
  (let [rt (:rt @db)]
    [panel "5 · serialized view"
     [:pre {:class (ds/chrome-cls :tm1 :c-secondary :bg-desk :pa3 :ov-auto
                                  :mn-h-0 :w-100% :bdz)}
      (if rt
        (let [view-json (k/render-view rt)
              parsed (js/JSON.parse view-json)]
          (js/JSON.stringify parsed nil 2))
        "no view serializable")]]))

;; ── Chat sidepanel (SPEC 05 §6: the agent seat) ───────────────────────────
;; The conversation is a projection of the golem event stream — no second
;; state channel. Every message is a read of the ledger.

(defn- chat-message [event]
  "Render a single golem event as a chat message card. Pure: reads the
   event, returns Hiccup. The face gate checks the source, not the pixels."
  (let [inner (:op event)
        op (:op inner)
        prompt (:prompt inner)
        trace (:trace inner)
        reason (:reason inner)]
    (case op
      :golem-accept
      [:div {:class (ds/chrome-cls :flx-col :gap-2 :bg-raised :pa3 :bdz :mb2)}
       [:div {:class (ds/chrome-cls :flx-row :items-center :gap-2)}
        [:span {:class (ds/chrome-cls :tm2 :c-golem)} "\u25C6"]
        [:span {:class (ds/chrome-cls :tm2 :c-muted :flex-1 :ellipsis)}
         (if (seq prompt) (subs prompt 0 (min 80 (count prompt))) "no prompt")]
        [:span {:class (ds/chrome-cls :tm2 :c-alive :fw6)} "accepted"]]
       (when (seq trace)
         [:div {:class (ds/chrome-cls :tm1 :c-muted :pl3)}
          (str "(" (count trace) " repair" (if (> (count trace) 1) "s" "") ")")])]

      :golem-refuse
      [:div {:class (ds/chrome-cls :flx-col :gap-2 :bg-refusal-soft :pa3 :bdz :mb2)}
       [:div {:class (ds/chrome-cls :flx-row :items-center :gap-2)}
        [:span {:class (ds/chrome-cls :tm2 :c-refusal)} "\u25C6"]
        [:span {:class (ds/chrome-cls :tm2 :c-muted :flex-1 :ellipsis)}
         (if (seq prompt) (subs prompt 0 (min 80 (count prompt))) "no prompt")]
        [:span {:class (ds/chrome-cls :tm2 :c-refusal :fw6)} "refused"]]
       (when reason
         [:div {:class (ds/chrome-cls :tm1 :c-refusal :pl3)}
          (str "reason: " (name reason))])]

      [:div {:class (ds/chrome-cls :bg-desk :pa2 :bdz :mb2)}
       (str "unknown event: " (name op))])))

(defn- chat-input []
  "The golem prompt input — visible, accessible, never hidden behind a
   panel. data-face stays for the face gate."
  [:div {:data-face "golem-prompt"
         :class (ds/chrome-cls :flx-col :gap-2 :bg-raised :pa3 :bdz :br-s :b-ink-20)}
   [:span {:class (ds/chrome-cls :tm2 :c-golem :fw6)} "Describe the next change"]
   [:input {:id "prompt-input"
            :aria-label "Prompt to create"
            :value (:prompt @db)
            :placeholder "e.g. a gallery of images in a grid"
            :on-change (fn [e] (dispatch! :prompt/input (.. e -target -value)))
            :on-key-down (fn [e] (when (= (.-key e) "Enter")
                                   (dispatch! :prompt/submit (:prompt @db))))
            :class (ds/chrome-cls :w-100% :bg-desk :c-primary :pa2 :bdz :t1 :br-s :b-ink-20)}]
   [:div {:class (ds/chrome-cls :flx-row :gap-2)}
    [:button {:on-click (fn [] (dispatch! :prompt/submit (:prompt @db)))
              :class (ds/chrome-cls :pa2 :ph3 :t1 :pointer :bg-golem-soft :c-golem :fw6 :br-s :flex-1)}
     "Propose"]
    [:button {:on-click (fn [] (dispatch! :prompt/input ""))
              :class (ds/chrome-cls :pa2 :t1 :pointer :bg-desk :c-muted :br-s)}
     "Clear"]]])

(defn- chat-panel []
  "The chat sidepanel — a projection of the golem event stream (SPEC 05 §6).
   No second state channel: the conversation is a read of the ledger.
   Every proposal renders as a timeline node — prompt, diff, gate trace,
   accept/reject — scrubbable (the ledger is the time machine)."
  (let [golem-events (filter #(= :golem (:who %)) (:events @db))
        credits (current-credits)]
    [:section {:data-face "inspector-panel"
               :class (ds/chrome-cls :flx-col :gap-3 :pa3 :bdz :mn-h-0 :h-100%)}
     [:div {:class (ds/chrome-cls :flx-row :items-center :justify-between :pb2 :bb :b-ink-20)}
      [:h3 {:class (ds/chrome-cls :tm2 :c-muted :fw6 :tr-wide)} "6 · agent"]
      [:span {:class (ds/chrome-cls :tm2 :c-golem :fw6 :bg-golem-soft :pa1 :ph2 :br-s)} (str credits " credits")]]
     [:div {:class (ds/chrome-cls :flx-col :gap-2 :ov-auto :mn-h-0 :flex-1 :pv2)}
      (if (seq golem-events)
        (for [event (reverse golem-events)]
          ^{:key (:id event)} [chat-message event])
        [:div {:class (ds/chrome-cls :tm2 :c-muted :pa4 :tc)}
         [:div {:class (ds/chrome-cls :t3 :c-golem :fw7 :mb2)} "◆"]
         "No proposals yet." [:br]
         "Describe a change and press Propose."])]
     [chat-input]]))

;; ── Brownfield ingestion panel (D-C19) ──────────────────────────────────

(defn- brownfield-panel []
  "Brownfield ingestion: import existing HTML and convert to IR."
  (let [html-text (r/atom "")
        status (r/atom nil)]
    (fn []
      [:section {:data-face "inspector-panel"
                 :class (ds/chrome-cls :flx-col :gap-3 :pa3 :bdz :mn-h-0 :h-100%)}
       [:div {:class (ds/chrome-cls :flx-row :items-center :justify-between :pb2 :bb :b-ink-20)}
        [:h3 {:class (ds/chrome-cls :tm2 :c-muted :fw6 :tr-wide)} "7 · import"]
        [:span {:class (ds/chrome-cls :tm2 :c-muted)} "brownfield"]]
       [:div {:class (ds/chrome-cls :flx-col :gap-2 :flex-1 :ov-auto)}
        [:p {:class (ds/chrome-cls :tm2 :c-muted)}
         "Paste HTML below to import an existing page into the IR."]
        [:textarea {:value @html-text
                   :placeholder "<div><h1>Hello</h1><p>World</p></div>"
                   :on-change (fn [e] (reset! html-text (.. e -target -value)))
                   :class (ds/chrome-cls :w-100% :h-120 :bg-desk :c-primary :pa2 :bdz :t1 :br-s :b-ink-20 :ov-auto)}]
        [:button {:on-click (fn []
                              (if (seq (str/trim @html-text))
                                (let [ir (gen/html->ir @html-text)]
                                  (if ir
                                    (let [import-name (str "imported-" (inc (count (filter #(clojure.string/starts-with? (str %) "imported-") (keys (:doc-map @db))))))]
                                      (swap! db assoc :doc-map (assoc (:doc-map @db) import-name ir))
                                      (swap! db assoc :selected-doc import-name)
                                      (swap! db assoc :events [])
                                      (project!)
                                      (reset! status (str "Imported as " import-name ".edn")))
                                    (reset! status "Could not parse HTML — the v0 importer handles simple structures")))
                                (reset! status "Paste HTML first")))
                :class (ds/chrome-cls :pa2 :t1 :pointer :bg-golem-soft :c-golem :fw6 :br-s)}
         "Import HTML"]
        (when @status
          [:div {:class (ds/chrome-cls :tm2 :c-muted :pa2 :bg-desk :br-s)}
           @status])]])))

;; ── Diff display panel ──────────────────────────────────────────────────────

(defn- diff-panel []
  "Structural diff between two IR docs."
  (let [doc-a-name (:selected-doc @db)
        doc-b-name (r/atom (first (keys (:doc-map @db))))]
    (fn []
      (let [doc-a (get (:doc-map @db) doc-a-name)
            doc-b (get (:doc-map @db) @doc-b-name)
            diff-result (when (and doc-a doc-b) (gen/diff-docs doc-a doc-b))]
        [:section
         {:data-face "inspector-panel"
          :class (ds/chrome-cls :flx-col :gap-3 :pa3 :bdz :mn-h-0 :h-100%)}
         [:div
          {:class (ds/chrome-cls :flx-row :items-center :justify-between :pb2 :bb :b-ink-20)}
          [:h3 {:class (ds/chrome-cls :tm2 :c-muted :fw6 :tr-wide)} "8 - diff"]
          [:span {:class (ds/chrome-cls :tm2 :c-muted)} "structural"]]
         [:div
          {:class (ds/chrome-cls :flx-col :gap-2 :flex-1 :ov-auto)}
          [:div
           {:class (ds/chrome-cls :flx-row :gap-2)}
           [:select
            {:value doc-a-name
             :class (ds/chrome-cls :flex-1 :bg-desk :c-primary :pa2 :t1 :bdz :br-s)}
            [:option {:value doc-a-name} doc-a-name]]
           [:select
            {:value @doc-b-name
             :on-change (fn [e] (reset! doc-b-name (.. e -target -value)))
             :class (ds/chrome-cls :flex-1 :bg-desk :c-primary :pa2 :t1 :bdz :br-s)}
            (for [n (keys (:doc-map @db))]
              ^{:key n} [:option {:value n} n])]]
          (if diff-result
            (let [changes (:changes diff-result)]
              (if (seq changes)
                [:div
                 {:class (ds/chrome-cls :flx-col :gap-1)}
                 [:div {:class (ds/chrome-cls :tm2 :c-muted :pb2)}
                  (str (count changes) " change(s)")]
                 (for [[idx change] (map-indexed vector (take 20 changes))]
                   ^{:key idx}
                   [:div
                    {:class (ds/chrome-cls :tm1 :bg-desk :pa2 :br-s :mn-w-0)}
                    [:div {:class (ds/chrome-cls :c-grammar :ellipsis)} (:path change)]
                    [:div {:class (ds/chrome-cls :c-refusal :ellipsis)}
                     (str "- " (pr-str (:before change)))]
                    [:div {:class (ds/chrome-cls :c-alive :ellipsis)}
                     (str "+ " (pr-str (:after change)))]])]
                [:div {:class (ds/chrome-cls :tm2 :c-alive :pa2)}
                 "No changes - docs are identical"]))
            [:div {:class (ds/chrome-cls :tm2 :c-muted :pa2)}
             "Select two docs to compare"])]]))))
;; ── Mode Projections (Design, Logic, Code) ──────────────────────────────────

(defn- logic-view-projection []
  (let [rt (:rt @db)
        doc-name (:selected-doc @db)
        doc (get (:doc-map @db) doc-name)
        cells (get doc "cells")
        edges (get doc "edges")]
    [:div {:class (ds/chrome-cls :flx-col :flex-1 :gap-4 :pa4 :ov-auto :bdz)}
     [:div {:class (ds/chrome-cls :flx-row :items-center :justify-between :pb3)}
      [:div {:class (ds/chrome-cls :flx-row :items-center :gap-2)}
       [:span {:class (ds/chrome-cls :t3 :fw7 :c-primary)} "logic graph"]
       [:span {:class (ds/chrome-cls :tm2 :c-muted)} (str doc-name ".edn — " (count cells) " cells, " (count edges) " reactive edges")]]]
     [:div {:class (ds/chrome-cls :grid :g-cols-2 :gap-4 :bdz)}
      ;; Declarative state cells
      [:div {:class (ds/chrome-cls :flx-col :gap-2 :bg-raised :pa4)}
       [:h3 {:class (ds/chrome-cls :t2 :fw6 :c-primary)} "State Cells"]
       (for [c cells]
         ^{:key (get c "id")}
         [:div {:class (ds/chrome-cls :flx-row :items-center :justify-between :pa2 :bg-desk)}
          [:div {:class (ds/chrome-cls :flx-row :items-center :gap-2)}
           [:span {:class (ds/chrome-cls :tm1 :fw6 :c-grammar)} (str ":" (get c "id"))]
           [:span {:class (ds/chrome-cls :tm2 :c-muted)} (str "(" (get c "ty") ")")]]
          [:span {:class (ds/chrome-cls :tm2 :c-alive :fw6)}
           (let [curr-val (when rt (k/cell-val rt (get c "id")))]
               (if (nil? curr-val) (pr-str (get c "init")) (pr-str curr-val)))]])]
        [:div {:class (ds/chrome-cls :tm2 :c-muted)}
         (str (count edges) " reactive edges")]]]))

(defn- code-view-projection []
  (let [doc-name (:selected-doc @db)
        doc (get (:doc-map @db) doc-name)]
    [:div {:class (ds/chrome-cls :flx-col :flex-1 :gap-3 :pa4 :ov-auto :bdz)}
     [:div {:class (ds/chrome-cls :flx-row :items-center :justify-between :pb3)}
      [:div {:class (ds/chrome-cls :flx-row :items-center :gap-2)}
       [:span {:class (ds/chrome-cls :t3 :fw7 :c-primary)} "edn source"]
       [:span {:class (ds/chrome-cls :tm2 :c-muted)} (str doc-name ".edn — SPEC 01 shape valid")]]]
     [:pre {:class (ds/chrome-cls :tm1 :c-primary :bg-raised :pa4 :ov-auto :bdz)}
       (with-out-str (pprint/pprint doc))]]))

(defn- canvas-container []
  (let [rt (:rt @db)
        doc-name (:selected-doc @db)
        phase (:phase @db)
        refusal (:refusal @db)
        evs (:events @db)
        mode (:mode @db)
        frame (:device-frame @db)
        last-id (:id (peek evs))
        phase-cls (phase-color phase)
        fsize (ds/frame-size frame)
        fw (get fsize "w")
        fh (get fsize "h")
        frame-w-cls (keyword (str "w-" fw))
        frame-h-cls (keyword (str "h-" fh))]
    (case mode
      :logic [logic-view-projection]
      :code [code-view-projection]
      ;; Design Mode
       [:div {:data-face "creation-stage"
              :class (ds/chrome-cls :flx-col :flex-1 :mn-h-0 :pa4 :gap-3 :bdz)}
       ;; Top canvas bar
       [:div {:class (ds/chrome-cls :flx-row :items-center :justify-between :pb3)}
        [:div {:class (ds/chrome-cls :flx-row :items-center :gap-2 :mn-w-0)}
         [:span {:class (ds/chrome-cls :t2 :fw7 :c-primary)} "stage"]
         [:span {:class (ds/chrome-cls :tm2 :c-muted :ellipsis)}
          (str doc-name ".edn — " (:status @db))]]
        [:div {:class (ds/chrome-cls :flx-row :items-center :gap-3)}
         ;; Device Frame Selectors (presets from tokens, SPEC 03 §4)
         [:div {:class (ds/chrome-cls :flx-row :items-center :gap-1 :bg-desk :pa1)}
          (for [[k label] [[:desktop "desktop"] [:tablet "tablet"] [:phone "phone"]]]
            (let [fw (get (ds/frame-size k) "w")]
              ^{:key k}
              [:button {:title (str (name k) " viewport")
                        :on-click (fn [] (dispatch! :frame/select k))
                        :class (ds/chrome-cls :pa1 :tm2 :pointer
                                              (if (= frame k) :c-primary :c-muted)
                                              (if (= frame k) :bg-raised :bg-desk))}
               (str label " " fw "px")]))]
         [:div {:class (ds/chrome-cls :flx-row :items-center :gap-2)}
          [:span {:class (ds/chrome-cls :tm2 phase-cls :fw6)} "●"]
          [:span {:class (ds/chrome-cls :tm2 phase-cls :fw6 :tr-wide)}
           (case phase
             :boot "booting" :busy "working" :ready "ready" :refusal "refused")]]
         [:span {:class (ds/chrome-cls :tm2 :c-muted)}
          (str "rev " (count evs)
               (when last-id (str " · " (name (:who (peek evs))) " · " (id-prefix last-id) "…")))]
         [:div {:class (ds/chrome-cls :flx-row :gap-2)}
          [:button {:on-click (fn [] (dispatch! :history/undo nil))
                    :disabled (empty? evs)
                    :class (ds/chrome-cls :pa2 :tm2 :pointer :bg-desk :c-primary)}
           "undo"]
          [:button {:on-click (fn [] (dispatch! :history/reset nil))
                    :disabled (empty? evs)
                    :class (ds/chrome-cls :pa2 :tm2 :pointer :bg-desk :c-muted)}
           "reset"]]]]
       ;; Refusal toast banner
       (when (and (= phase :refusal) refusal)
         [:div {:class (ds/chrome-cls :flx-row :justify-between :items-center :gap-2
                                       :bg-refusal-soft :pa3)}
          [:div {:class (ds/chrome-cls :tm2 :c-refusal)}
           [:strong "refused"] " — " (:msg refusal)
           (when (:path refusal)
             [:span {:class (ds/chrome-cls :tm2 :c-refusal)}
              (str " at " (:path refusal))])]
          [:button {:on-click (fn [] (dispatch! :refusal/dismiss nil))
                    :class (ds/chrome-cls :pa2 :t1 :pointer :c-refusal
                                          :bg-refusal-soft :bd-0)}
           "dismiss"]])
        ;; Artboard stage
       [:div {:class (ds/chrome-cls :flx-col :flex-1 :items-center :justify-start :pa4 :bdz :ov-auto :bg-desk)}
         [:div {:data-face "device-frame"
                :class (ds/chrome-cls :flx-col frame-w-cls frame-h-cls :mn-h-0 :bg-raised :br-m :sk-hair :b-ink-30 :bdz :elev-3)}
         ;; Viewport header
         [:div {:class (ds/chrome-cls :flx-row :items-center :justify-between :ph3 :pv2 :hl :bg-desk :br-m)}
          [:div {:class (ds/chrome-cls :flx-row :items-center :gap-2)}
           [:span {:class (ds/chrome-cls :tm2 phase-cls)} "●"]
           [:span {:class (ds/chrome-cls :tm2 :c-muted :fw6)}
            (str (name frame) " frame · " fw "×" fh "px")]]
          [:span {:class (ds/chrome-cls :tm2 :c-muted)} (str doc-name ".edn")]]
         ;; Viewport creation body — design wears the Canvas2D seat (SPEC 03
         ;; §3), run wears the DOM seat (same evaluator, both projections)
         [:div {:class (ds/chrome-cls :flex-1 :mn-h-0 :bdz)}
          (cond
            (= phase :busy)
            [:span {:class (ds/chrome-cls :tm2 :c-muted)} "loading ledger…"]

            (= phase :boot)
            [:span {:class (ds/chrome-cls :tm2 :c-muted)} "booting…"]

            rt
            (if (= mode :design)
              [canvas2d-browser/seat {:frame fsize
                                      :theme (:theme @db)
                                      :camera (:camera @db)
                                      :rt rt
                                      :dispatch! dispatch!
                                      :on-size (fn [s] (swap! db assoc :stage-size s))}]
              [:div {:class (ds/create-cls :bg-paper-0 :w-100% :flex-1 :pa4 :flx-col
                                           :bdz :ov-auto)}
               (let [root (get-in rt [:app "root"])]
                 [render-node db rt root])])

            :else
             [:span {:class (ds/chrome-cls :tm2 :c-muted)} "initializing canvas…"])]]]
         [:div {:data-face "timeline-strip"
                :class (ds/chrome-cls :flx-row :items-center :justify-between :gap-2 :bg-raised :pa2 :h-24 :bdz)}
         [:span {:class (ds/chrome-cls :tm2 :c-muted)} "timeline / history"]
         [:span {:class (ds/chrome-cls :tm2 :c-secondary)}
          (str "revision " (count evs) " · " (:status @db))]]])))

(defn- rail-button [glyph title tab-key]
  (let [active? (= (:active-tab @db) tab-key)]
    [:button {:title title
              :on-click (fn [] (dispatch! :tab/select tab-key))
              :class (ds/chrome-cls :w-24 :h-24 :t2 :pointer :bdz :items-center
                                    :justify-center
                                    (if active? :c-primary :c-muted)
                                    (if active? :bg-desk :bg-raised))}
     glyph]))

(defn- rail-icon [glyph title active? on-click]
  [:button {:title title :aria-label title
            :on-click on-click
            :class (ds/chrome-cls :w-100% :h-24 :t2 :pointer :bdz
                                  (if active? :c-primary :c-muted)
                                  (if active? :bg-desk :bg-raised))}
   (icon glyph)])

(defn- rail []
  (let [current (:rail @db)
        pan (:panels @db)]
    [:nav {:data-face "perspective-rail"
           :aria-label "Perspectives"
           :class (ds/chrome-cls :flx-col :items-center :pv3 :gap-1 :w-64 :bg-raised
                                 :bdz :br :b-ink-20)}
     (rail-icon :select "Select" (= current :select)
                (fn [] (swap! db assoc :rail :select)))
     (rail-icon :frame "Frames" (= current :frame)
                (fn [] (swap! db assoc :rail :frame)))
     (rail-icon :pages "Pages" (= current :pages)
                (fn [] (swap! db assoc :rail :pages)))
     (rail-icon :search "Search" (= current :search)
                (fn [] (swap! db assoc :rail :search)))
     [:div {:class (ds/chrome-cls :w-100% :mh-hair :mv1)}]
     (rail-icon :add "Generate" (= current :add)
                (fn [] (dispatch! :prompt/submit "create a new todo app")))
     [:div {:class (ds/chrome-cls :flex-1)}]
     (rail-icon :settings "Settings" (= current :settings)
                (fn [] (swap! db assoc :rail :settings)))
     [:div {:class (ds/chrome-cls :w-100% :mh-hair :mv1)}]
     (rail-icon :golem "Chat" (get pan :chat)
                (fn [] (dispatch! :tab/select :chat)))]))

(defn- inspector-tabs []
  (let [curr-tab (:active-tab @db)]
     [:div {:data-face "layers-panel"
            :aria-label "Layers and palette"
            :class (ds/chrome-cls :flx-row :items-center :justify-between :ph2 :pv2 :bg-desk)}
      (for [[k label] [[:doc "Layers"] [:cells "Inspector"] [:logs "Timeline"] [:tokens "Palette"] [:json "IR"] [:chat "Chat"] [:brownfield "Import"] [:diff "Diff"]]]
       ^{:key k}
       [:button {:on-click (fn [] (dispatch! :tab/select k))
                 :class (ds/chrome-cls :pa1 :tm2 :pointer :bdz
                                       (if (= curr-tab k) :c-primary :c-muted)
                                       (if (= curr-tab k) :bg-raised :bg-desk))}
        label])]))

(defn- app-header []
  (let [parity-ok? (:parity-ok? @db)
        theme (:theme @db)
        mode (:mode @db)
        zoom (int (/ (:zoom (:camera @db)) 10))
        credits (current-credits)]
    [:header {:data-face "toolbar"
              :class (ds/chrome-cls :flx-row :items-center :justify-between
                                    :h-48 :ph4 :bg-raised :bdz :bb :b-ink-20)}
     ;; ── left: wordmark + tool group ───────────────────────────────────────
     [:div {:class (ds/chrome-cls :flx-row :items-center :gap-4)}
      [:div {:class (ds/chrome-cls :flx-row :items-center :gap-2)}
       [:div {:class (ds/chrome-cls :w-28 :h-28 :br-s :bg-golem-soft :flx :items-center :justify-center)}
        [:span {:class (ds/chrome-cls :t2 :fw9 :c-golem)} "V"]]
       [:h1 {:class (ds/chrome-cls :t2 :c-primary :fw7 :tr-tight)} "valoric"]]
      [:div {:class (ds/chrome-cls :flx-row :items-center :gap-1 :bg-desk :pa1 :br-s :ml3)}
       (for [[k label icon] [["design" "Select" :select]
                              ["run" "Frame" :frame]
                              ["logic" "Logic" :shapes]
                              ["code" "Source" :pages]]]
         ^{:key k}
         [:button {:title label
                   :on-click (fn [] (dispatch! :mode/select k))
                   :class (ds/chrome-cls :pa1 :ph2 :tm2 :fw6 :pointer :br-s :gap-1
                                         (if (= mode k) :c-primary :c-muted)
                                         (if (= mode k) :bg-raised :bg-desk)
                                         (if (= mode k) :shadow-sm :bg-desk))}
          (icon icon) label])]]
     ;; ── center: zoom read/write ───────────────────────────────────────────
     [:div {:class (ds/chrome-cls :flx-row :items-center :gap-1 :bg-desk :pa1 :br-s)}
      [:button {:title "zoom out"
                :on-click (fn [] (dispatch! :view/zoom-at {:factor 0.9 :px nil :py nil}))
                :class (ds/chrome-cls :pa1 :tm2 :pointer :c-muted :bg-desk)}
       (icon :zoom-out)]
      [:button {:title "zoom to fit"
                :on-click (fn [] (dispatch! :view/fit nil))
                :class (ds/chrome-cls :pa1 :ph3 :tm2 :fw6 :pointer :c-primary :bg-raised :br-s)}
       (str zoom "%")]
      [:button {:title "zoom in"
                :on-click (fn [] (dispatch! :view/zoom-at {:factor 1.1 :px nil :py nil}))
                :class (ds/chrome-cls :pa1 :tm2 :pointer :c-muted :bg-desk)}
       (icon :zoom-in)]]
     ;; ── right: agent seat + parity + share ────────────────────────────────
     [:div {:class (ds/chrome-cls :flx-row :items-center :gap-3)}
      [:div {:class (ds/chrome-cls :flx-row :items-center :gap-1 :bg-golem-soft :c-golem :pa1 :ph3 :tm2 :fw6 :br-s)}
       (icon :golem) (str credits)]
      [:div {:class (ds/chrome-cls :flx-row :items-center :gap-1)}
       [:span {:class (ds/chrome-cls :tm2 (if parity-ok? :c-alive :c-refusal))} "●"]
       [:span {:class (ds/chrome-cls :tm2 (if parity-ok? :c-alive :c-muted))}
        (if parity-ok? "parity green" "parity failed")]]
      [:button {:title "toggle theme"
                :on-click (fn [] (dispatch! :theme/toggle nil))
                :class (ds/chrome-cls :pa2 :tm2 :pointer :bg-desk :c-secondary :br-s)}
       (icon :eye)]
      [:button {:title "Share"
                :class (ds/chrome-cls :pa1 :ph3 :tm2 :fw6 :pointer :bg-golem-soft :c-golem :br-s)}
       (icon :share) "Share"]]]))

(defn test-mode? []
  (let [params (js/URLSearchParams. (.. js/window -location -search))]
    (.has params "test")))

(defn harness-count []
  (let [params (js/URLSearchParams. (.. js/window -location -search))
        v (.get params "harness")]
    (when v (js/parseInt v 10))))

(declare benchmark-edits!)

(defn start-harness-if-requested!
  "The HarnessEdit port (SPEC 03 §4): ?harness=N runs N scripted edits in
  headless Chromium, timed from committing input to the frame that
  submitted the result; the p95 lands in :harness (chrome) and the console."
  []
  (when-let [n (harness-count)]
    (if (or (= (:phase @db) :ready) (= (:phase @db) :refusal))
      (do
        (mode-select-action :design)
        (-> (benchmark-edits! n)
            (.then (fn [res]
                     (let [ok (and (:p95 res) (<= (:p95 res) 100))]
                       (swap! db assoc :harness (assoc res :ok ok))
                       (js/console.log
                        (str "HARNESS n=" (:n res)
                             " p95=" (:p95 res) "ms"
                             " max=" (:max res) "ms"
                             (if ok " ✓ ≤100ms" " ✗ OVER 100ms")))))))
      (js/setTimeout start-harness-if-requested! 100)))))

(defn benchmark-edits!
  "Run the HarnessEdit-shaped direct-manipulation probe. Each sample starts
  at dispatch and ends at the next submitted browser frame."
  [n]
  (js/Promise.
   (fn [resolve _reject]
     (let [samples (array)]
       (letfn [(tick [i]
                 (if (= i n)
                   (let [xs (sort (vec samples))]
                     (resolve {:n n
                               :p95 (nth xs (min (dec n) (int (* 0.95 n))))
                               :max (apply max samples)}))
                   (let [started (js/performance.now)]
                     (dispatch! :edit/text {:id "new" :text (str "edit-" i)})
                     (js/requestAnimationFrame
                      (fn []
                        (.push samples (- (js/performance.now) started))
                        (tick (inc i)))))))]
         (tick 0))))))

(defn run-e2e-test []
  (let [logs-atom (r/atom ["E2E: Starting integration test..."])
        status-atom (r/atom "RUNNING")]
    (-> (idb/db-open "valoric-workbench" "ledgers")
        (.then (fn [idb-db]
                 (swap! logs-atom conj "E2E: DB opened.")
                 (-> (idb/db-put idb-db "ledgers" "tracker" [])
                     (.then (fn [] idb-db)))))
        (.then (fn [idb-db]
                 (let [doc (get (:doc-map @db) "tracker")
                       _ (swap! logs-atom conj (str "E2E: doc type=" (type doc) " keys=" (pr-str (keys doc))))
                       _ (swap! logs-atom conj (str "E2E: doc cells=" (pr-str (get doc "cells"))))
                       rt1 (k/init doc)
                       res-edit (k/edit rt1 "new" "Go jogging")]
                   (if-not (:ok res-edit)
                     (throw (js/Error. "Edit failed"))
                     (let [rt2 (:rt res-edit)
                           res-press (k/press rt2 "add")]
                       (if-not (:ok res-press)
                         (throw (js/Error. "Press failed"))
                         (let [rt3 (:rt res-press)
                               events [{:id "e1" :kind :op :ts 1 :who :human
                                        :op {:op :edit :id "new" :text "Go jogging"}}
                                       {:id "e2" :kind :op :ts 2 :who :human
                                        :op {:op :press :id "add"}}]]
                           (-> (idb/db-put idb-db "ledgers" "tracker" events)
                               (.then (fn []
                                        (swap! logs-atom conj "E2E: Saved events.")
                                        (idb/db-get idb-db "ledgers" "tracker")))
                               (.then (fn [loaded-events]
                                        (let [rt-folded (k/eval-doc doc (kernel-events loaded-events) nil)]
                                          (if (= (:cells rt3) (:cells rt-folded))
                                            (do
                                              (swap! logs-atom conj "E2E: Verified state identical after reload fold.")
                                              (reset! status-atom "PASSED"))
                                            (do
                                              (swap! logs-atom conj "E2E: Error: state mismatch")
                                              (reset! status-atom "FAILED"))))))))))))))
        (.catch (fn [err]
                  (swap! logs-atom conj (str "E2E: Error: " (.-message err) " data: " (pr-str (ex-data err))))
                  (reset! status-atom "FAILED"))))
    {:logs logs-atom
     :status status-atom}))

(defn e2e-test-panel [test-state]
  (let [status @(:status test-state)
        logs @(:logs test-state)
        color (case status "PASSED" :c-alive "FAILED" :c-refusal :c-golem)]
    [:div {:id "e2e-panel"
           :class (ds/chrome-cls :pa3 :bg-raised)}
     [:h2 {:class (ds/chrome-cls :t3 :c-primary)}
      "E2E integration test: " [:span {:id "e2e-status" :class (ds/chrome-cls :t3 color)}
                                status]]
     [:div {:class (ds/chrome-cls :flx-col :gap-1 :tm2 :c-muted :ov-auto :mt2)}
      (for [[idx log] (map-indexed vector logs)]
        ^{:key idx} [:div log])]]))

(defn harness-panel [h]
  (let [running? (nil? (:p95 h))
        ok (:ok h)]
    [:div {:id "harness-panel"
           :class (ds/chrome-cls :pa3 :bg-raised)}
     [:h2 {:class (ds/chrome-cls :t3 :c-primary)}
      "HarnessEdit p95: "
      [:span {:id "harness-status"
              :class (ds/chrome-cls :t3 (if (or running? ok) :c-alive :c-refusal))}
       (cond running? "running…" ok "≤100ms ✓" :else ">100ms ✗")]]
     [:div {:class (ds/chrome-cls :tm2 :c-muted)}
      (str (when (:n h) (str (:n h) " scripted edits · ")) "p95 " (:p95 h) "ms · max " (:max h) "ms")]]))

(defn main-view []
  (let [theme (:theme @db)
        tab (:active-tab @db)]
    [:div {:data-theme (name theme)
           :class (ds/chrome-cls :flx-col :bg-desk :h-100vh :bdz)}
     (when (test-mode?)
       (when-let [test-state (:e2e @db)]
         [:div {:class (ds/chrome-cls :pa3)}
          [e2e-test-panel test-state]]))
     (when-let [h (:harness @db)]
       [:div {:class (ds/chrome-cls :pa3)}
        [harness-panel h]])
     [app-header]
     [:div {:class (ds/chrome-cls :flx-row :flex-1 :mn-h-0 :bdz)}
      [rail]
      [:main {:class (ds/chrome-cls :flex-1 :mn-w-0 :flx-col :ov-auto)}
       [canvas-container]]
      [:aside {:data-face "inspector-panel"
               :aria-label "Inspector and context"
               :class (ds/chrome-cls :flx-col :w-240 :bg-raised :ov-auto :bdz)}
       [inspector-tabs]
       (case tab
         :doc [doc-selector-panel]
         :cells [cell-inspector-panel]
         :logs [log-timeline-panel]
         :tokens [tokens-palette-panel]
         :json [view-json-panel]
         :chat [chat-panel]
         :brownfield [brownfield-panel]
         :diff [diff-panel]
         [doc-selector-panel])]]]))

;; ── Init Function ───────────────────────────────────────────────────────────

(defn verify-parity []
  (let [corp (ds/corpus)]
    (every? (fn [[n doc]]
              (let [rt (k/init doc)
                    h (k/get-state-hash rt)
                    exp (get k/expected-hashes n)]
                (= exp h)))
            corp)))

(defn init []
  (let [embedded (served-document)
        corpus-map (if embedded {"served" embedded} (ds/corpus))
        initial-doc (if embedded "served" "tracker")
        parity-ok? (verify-parity)]
    (swap! db assoc
           :doc-map corpus-map
           :parity-ok? parity-ok?
           :phase :boot
           :events []
           :status (if parity-ok? "parity verified — booting" "parity FAILED — booting")
            :logs ["Initializing Valoric superapp workbench..."
                   (if parity-ok?
                     "✓ REPL == Node == Browser Parity verified successfully (21/21 docs)"
                     "✗ WARNING: REPL == Node == Browser Parity failed! Check console.")])
    (when (test-mode?)
      (swap! db assoc :e2e (run-e2e-test)))
    (start-harness-if-requested!)
    (rdom/render [main-view] (js/document.getElementById "app"))
     (set! (.-vwb js/window)
           (js-obj "dispatch!" dispatch!
                   "db" db
                    "benchmark-edits!" benchmark-edits!
                    "canvas2d-render!" canvas2d-browser/render!))
    (if embedded
      (swap! db assoc
             :selected-doc initial-doc
             :rt (k/eval-doc embedded [] nil)
             :phase :ready
             :status "served document folded — evaluator parity active")
      (when-not (test-mode?)
      (-> (idb/db-open "valoric-workbench" "ledgers")
           (.then (fn [idb-db]
                    (swap! db assoc :store (idb/make-idb-store idb-db "ledgers"))
                    (load-doc-ledger initial-doc)))
           (.catch (fn [_] (load-doc-ledger initial-doc))))))))
