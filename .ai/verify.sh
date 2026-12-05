#!/bin/sh
# The project's definition of "it works". Run with: .ai/bin/aiw verify
# Fastest first. Tests and build get added once the app exists.
set -e
npm run --silent lint
npm run --silent typecheck
