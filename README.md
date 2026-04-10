# Career One Stop

Production-grade monorepo MVP for a premium AI-powered remote job platform.

## Monorepo Structure
- `apps/web` — Next.js frontend
- `apps/api` — Express API
- `workers/ingestion` — source ingestion worker
- `workers/validation` — apply-link validation worker
- `packages/types` — shared contracts
- `packages/ai` — provider abstraction
- `packages/config` — shared config
- `packages/ui` — reusable UI package
- `docs/IMPLEMENTATION_PACKAGE.md` — full product/architecture write-up

## Quick Start
```bash
npm install
npm run dev:api
npm run dev:web
```
