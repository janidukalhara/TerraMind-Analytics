# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## TerraMind Analytics

A predictive municipal waste management dashboard for Sri Lankan municipal councils.

### Features
- Dark-themed analytics command center dashboard
- Real-time waste surge predictions powered by Hybrid AI (Gemini + BERT Fallback)
- Surge volume bar charts by waste type (Organic, Plastic, E-Waste)
- Zone risk matrix (Low/Medium/High/Critical) across Colombo zones
- AI Engine Test Lab — paste news text to trigger live AI predictions
- Full predictions & events log with filtering

### Architecture
- **Frontend**: React + Vite + Tailwind CSS + Recharts at `/` (artifact: `artifacts/terramind`)
- **Backend API**: Express 5 at `/api` (artifact: `artifacts/api-server`)
- **Database**: PostgreSQL via Drizzle ORM
- **AI**: Google Gemini API (primary) + keyword-based BERT fallback

### Database Tables
- `scraped_events`: event text ingested from news/feeds
- `predictions`: AI-generated waste surge predictions per zone

### API Endpoints
- `GET /api/dashboard-stats` — aggregated stats for the dashboard
- `GET /api/predictions` — all predictions
- `POST /api/trigger-analysis` — run AI analysis on raw text
- `GET /api/events` — scraped events log
- `GET /api/zone-risk` — risk level per zone
- `GET /api/waste-volume-by-type` — aggregated waste volume by type

### Environment Variables
- `GEMINI_API_KEY` — optional; if missing, system falls back to BERT mock
