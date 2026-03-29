.PHONY: install start dev build test deploy lint format format-check

install:
	yarn install --frozen-lockfile

start:
	yarn start

dev:
	yarn start

build:
	yarn build

test:
	CI=true yarn test --watchAll=false

lint:
	yarn eslint "src/**/*.{js,jsx}"

format:
	npx prettier --write "src/**/*.{js,jsx,css,md,json}"

format-check:
	npx prettier --check "src/**/*.{js,jsx,css,md,json}"

deploy:
	yarn deploy
