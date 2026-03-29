.PHONY: install start dev build test deploy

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

deploy:
	yarn deploy
