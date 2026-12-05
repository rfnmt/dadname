# Dadname (دادنامه)

Legal-services website for dadname.com. Persian and right to left.
One Next.js + Payload CMS app on Postgres.

## Requirements

- Node, at the version in [.nvmrc](.nvmrc). With nvm, run `nvm install` in the repo.
- Docker with Compose (Docker Desktop or OrbStack), for the local database.

## Run locally

```sh
nvm install                # switch to the pinned Node version
npm install
cp .env.example .env       # then set PAYLOAD_SECRET (see below)
docker compose up -d       # start Postgres 16 on 127.0.0.1:5432
npm run dev
```

For `PAYLOAD_SECRET`, use a long random value, for example the output of
`openssl rand -hex 32`. `.env` is git-ignored. Never commit it.

Then open the URL that `npm run dev` prints, usually http://localhost:3000:

- `/`: the public site
- `/admin`: the CMS. On first visit it asks you to create the first admin user.

If port 3000 is in use, Next.js picks the next free port. To choose one
yourself, run `PORT=3005 npm run dev`.

The first run creates the database tables automatically.

## Stop or reset the database

```sh
docker compose down        # stop Postgres, keep the data
docker compose down -v     # stop and delete all local data
```

## Checks

```sh
npm run lint
npm run typecheck
npm run build
.ai/bin/aiw verify         # all three, in that order
```

## Production image

```sh
docker build -t dadname .
docker run --rm -p 3010:3000 \
  -e DATABASE_URI=postgres://postgres:postgres@host.docker.internal:5432/dadname \
  -e PAYLOAD_SECRET=<a long random value> \
  dadname
```

The image needs only `DATABASE_URI` and `PAYLOAD_SECRET`
(see [.env.example](.env.example)) and serves on port 3000.

The image does not create database tables. `/admin` works only against a
database that `npm run dev` has already set up, until migrations are added
(see KI-7 in [KNOWN_ISSUES.md](KNOWN_ISSUES.md)).
