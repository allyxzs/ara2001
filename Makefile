.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara2001 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara2001 demo
grafico:
	./bin/ara2001 grafico assets/grafico.svg
serve:
	./bin/ara2001 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara2001 grafico /tmp/ara2001-grafico-check.svg
	diff assets/grafico.svg /tmp/ara2001-grafico-check.svg
	./bin/ara2001 demo > /dev/null
	./bin/ara2001 plan exemplo/entrada.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
