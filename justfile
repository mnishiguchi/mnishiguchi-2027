hugo := "mise exec -- hugo"
npm := "mise exec -- npm"

default:
    @just --list

dev:
    {{hugo}} server

build:
    {{hugo}} --panicOnWarning --minify

test:
    {{npm}} run test:e2e

check: build test
