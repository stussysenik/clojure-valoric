(ns valoric.canvas2d-test
  (:require [clojure.test :refer [deftest is testing]]
            [clojure.data.json :as json]
            [valoric.canvas :as canvas]
            [valoric.canvas2d :as canvas2d]
            [valoric.ds :as ds]
            [valoric.kernel :as k]))

(defn- measure [text size _] (* (count (str text)) size 0.6))

(deftest corpus-renders-through-canvas2d
  (doseq [[name doc] (ds/corpus)]
    (let [rt (k/init doc)
          tree (json/read-str (k/render-view rt))
          env (canvas/env {:frame {:w 375 :h 812} :theme :dark :measure measure})
          commands (canvas2d/render :canvas2d (canvas/layout tree env) env)]
      (is (seq commands) name)
      (is (every? :op commands) name))))

(deftest backend-kind-is-closed
  (is (= #{:canvas2d} canvas2d/backend-kinds))
  (is (thrown-with-msg? clojure.lang.ExceptionInfo
                        #"unsupported canvas backend"
                        (canvas2d/render :webgpu {} {}))))
