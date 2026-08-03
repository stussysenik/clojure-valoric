(ns valoric.kernel
  "The headless brain (SPEC 01). Closed vocabularies, nothing more until
  Wave 1: a keyword outside these sets is not expressible — no open union,
  no escape hatch, no :other. The vocabulary is the grammar."
  (:refer-clojure :exclude [type]))

(def ir-version 1)

(def node-kinds #{:col :row :txt :btn :input :each :img :grid :screens})

(def action-data #{:set :show :hide :goto :press :nav})

(def types #{:str :int :bool :float})

(def prop-names #{:gap :pad :w :h :align :justify :bg :color :radius
                  :stroke :shadow :motion :font :weight :measure
                  :track :wrap :hide :pos})
