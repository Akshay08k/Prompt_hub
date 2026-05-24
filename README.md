# Prompt Hub MVP

Prompt Hub MVP now includes two implemented core products:

1. **Prompt Hub**
   - Prompt template CRUD
   - Search/filter/sort (including trending)
   - Placeholder schema extraction from `{variable}` tokens
   - In-app variable editor and full rendered prompt copy
   - Moderation states + fork/rating usage signals

2. **Project Starter Generator**
   - Stack presets (MERN, Next.js+Node, FastAPI+React)
   - Feature matrix (auth, DB, API style, state management, testing, linting, deployment)
   - Backend-style latest-compatible version resolution service
   - Compatibility guardrails and generated scaffold preview/export config

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

> Note: The repository still contains older prototype components that currently trigger existing lint findings unrelated to this MVP path.
