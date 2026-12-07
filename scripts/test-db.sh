#!/bin/sh
# Recreate dadname_test and build its schema from src/migrations (not push), so tests
# fail when a field change has no migration. Needs `docker compose up -d`.
set -e
docker compose exec -T postgres sh -c 'dropdb -U postgres --if-exists --force dadname_test && createdb -U postgres dadname_test'
DATABASE_URI=postgres://postgres:postgres@127.0.0.1:5432/dadname_test PAYLOAD_DB_PUSH=false \
  npx cross-env NODE_OPTIONS=--no-deprecation payload migrate > /dev/null
