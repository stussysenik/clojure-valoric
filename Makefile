.PHONY: dev build test clean setup

setup:
	@echo "=== Setting up npm dependencies ==="
	npm install

dev: setup
	@echo "=== Starting Valoric Workbench Dev Server ==="
	@echo "Once compiled, open: http://localhost:8080"
	npx shadow-cljs watch app

build: setup
	@echo "=== Building Production Release ==="
	npx shadow-cljs release app

test:
	@echo "=== Running JVM Clojure Tests ==="
	./verify.sh

clean:
	rm -rf node_modules
	rm -rf .shadow-cljs
	rm -rf public/js
