#!/bin/sh
# The project's definition of "it works". Run with: .ai/bin/aiw verify
# Fastest first.
set -e
npm run --silent lint
npm run --silent typecheck
npm run --silent build
npm run --silent test
