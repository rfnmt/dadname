#!/bin/sh
# The project's definition of "it works". Agents must get this to pass
# before handing off. Run it with: .ai/bin/aiw verify
#
# Put every automated check here, fastest first. Examples:
#   npm run lint && npm run typecheck && npm test
#   ruff check . && mypy . && pytest -q
#   go vet ./... && go test ./...
#   cargo clippy -- -D warnings && cargo test
set -e

echo "verify.sh is not configured for this project yet."
echo "Run the onboarding prompt (.ai/prompts/onboard.md) or edit .ai/verify.sh."
exit 1
