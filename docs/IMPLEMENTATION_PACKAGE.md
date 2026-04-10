# Career One Stop — Implementation Package

## 1) Product Summary
Career One Stop is a premium global remote job discovery platform headquartered in **New Delhi, India**. It combines trusted multi-source job aggregation, four-hour freshness validation, and provider-agnostic AI matching (OpenAI/Gemini abstraction) to help candidates discover high-quality remote roles with confidence.

## 2) Feature Breakdown
- Global remote aggregation with source attribution.
- Four-hour refresh orchestration.
- Apply-link validation and mismatch rejection.
- AI relevance scoring, job summaries, query rewrite, and fit explanations.
- Candidate saved jobs, profile preferences, onboarding, and AI dashboard.
- Admin source health, validation monitoring, stale job controls.
- Differentiation signals: remote viability score, apply confidence, freshness verified, timezone compatibility, source trust.

## 3) Technical Architecture
- `apps/web`: Next.js TypeScript UI.
- `apps/api`: Express TypeScript API layer.
- `workers/ingestion`: source adapters and ingest cycle.
- `workers/validation`: apply-link verification cycle.
- `packages/ai`: model-provider abstraction.
- `packages/types`: shared contracts.
- `packages/config`: feature flags and config.
- `packages/ui`: reusable design components.

## 4) Database Schema
Implemented in Prisma schema at `apps/api/prisma/schema.prisma` with models:
`jobs`, `companies`, `job_sources`, `apply_link_validations`, `job_snapshots`, `users`, `saved_jobs`, `resumes`, `candidate_preferences`, `ai_match_results`, `crawl_runs`, `source_health`, `admin_users`, `audit_logs`.

## 5) API Design
- `GET /health`
- `GET /api/jobs`
- `GET /api/jobs/:id`
- `POST /api/jobs/:id/match`
- `GET /api/admin/health`

## 6) Background Job Design
- Ingestion worker adapter execution with source mode (`official_api`, `public_feed`, `placeholder_restricted`).
- Validation worker tracks job apply URL status and identity matches.
- Cron recommendation: every 4 hours (`0 */4 * * *`) for ingestion + validation.

## 7) AI Integration Design
- Provider-agnostic interface in `packages/ai`.
- Current mock provider implementations for OpenAI and Gemini patterns.
- Service layer in API delegates to `getAIClient(provider)`.

## 8) Design System Specification
- Premium dark-first visual style with gradients and glassy cards.
- Typography: bold heading hierarchy, compact metadata.
- Motion-ready card layout and modern nav shell.
- Differentiator badges embedded in job cards and detail surfaces.

## 9) Page-by-Page UX/Content Plan
Implemented routes:
1. Homepage (`/`)
2. Browse jobs (`/jobs`)
3. Job detail (`/jobs/[id]`)
4. AI matches (`/ai-matches`)
5. Saved jobs (`/saved`)
6. Candidate onboarding (`/onboarding`)
7. Sign in (`/auth/signin`) / sign up (`/auth/signup`)
8. About (`/about`)
9. Contact (`/contact`)
10. Employers (`/employers`)
11. Admin dashboard (`/admin`)
12. Source monitoring dashboard (`/sources`)

## 10) Full Frontend Code
See `apps/web/**` and shared UI components.

## 11) Full Backend Code
See `apps/api/**`.

## 12) Sample Worker Code
See `workers/ingestion/src/index.ts` and `workers/validation/src/index.ts`.

## 13) Seed/Demo Data
- API in-memory demo jobs in `apps/api/src/lib/data.ts`.
- Prisma seed entrypoint placeholder at `apps/api/prisma/seed.ts`.

## 14) Setup Instructions
1. Install dependencies: `npm install`.
2. Start API: `npm run dev:api`.
3. Start web: `npm run dev:web`.
4. Start workers:
   - `npm --workspace workers/ingestion run dev`
   - `npm --workspace workers/validation run dev`

## 15) Deployment Instructions
- Build all: `npm run build`.
- Web deploy target: Vercel or containerized Node runtime.
- API/workers deploy target: Docker/Kubernetes/Fly/Render with Redis + Postgres.
- Configure env vars via `.env` from `.env.example`.

## 16) Phase 2 Roadmap
- Real connector implementations for Greenhouse/Lever/Ashby APIs.
- Legally compliant partner integrations for additional job boards.
- Semantic retrieval via vector index.
- End-to-end auth (Clerk/NextAuth) and role-based admin controls.
- Observability: OpenTelemetry, queue lag dashboards.
- Email alerts + weekly digest personalization.
