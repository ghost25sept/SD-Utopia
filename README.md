# SD Utopia — Phase 1 Foundation

A public demonstration scaffold for a hypothetical Indonesian public elementary school. This repository is not connected to a real school and is not a production school information system.

## Project status
- Repository visibility: Public.
- Use synthetic/demo data only. Never commit real student, parent, teacher, or school records.
- No production authentication, authorization, sync, or privacy review is complete.

## Architecture baseline
- Local-first: school LAN uses the local application/API and local PostgreSQL.
- Cloud: secure parent-facing access, encrypted backups, and a controlled sync gateway.
- Phase 1 starter: engineering foundation only; no production authentication or student-data workflows are implemented yet.

## Workspace
- `apps/web`: React + TypeScript + Vite frontend
- `apps/api`: Express + TypeScript backend
- `packages/shared`: shared contracts and utilities
- `prisma`: initial data model
- `infrastructure/local`: local PostgreSQL development environment
- `docs`: product and engineering decisions

## Requirements
- Node.js 22 LTS (or a compatible supported LTS release)
- npm 10+
- Docker Desktop / Docker Engine with Compose

## Start local development
1. Copy `.env.example` to `.env` and set a strong local-only `SESSION_SECRET`.
2. Start PostgreSQL: `docker compose -f infrastructure/local/docker-compose.yml up -d`
3. Install workspace dependencies: `npm install`
4. Generate Prisma client: `npm run db:generate`
5. Apply development schema: `npm run db:push`
6. Start apps: `npm run dev`

Frontend: http://localhost:5173  
API health: http://localhost:4000/health

## Important safety boundary
Do not enter real student, parent, teacher, NIK, address, health, or other personal data into this starter. Use synthetic data only until authentication, authorization, privacy controls, backups, and security review are implemented.

## Current milestone
P1 — repository and engineering foundation. This is a scaffold, not a deployable school information system.
