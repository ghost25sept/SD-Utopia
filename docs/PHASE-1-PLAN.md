# Phase 1 Plan

## P1 — Repository and engineering foundation
- [x] Monorepo scaffold
- [x] React/Vite frontend shell
- [x] Express health endpoint
- [x] Shared package
- [x] PostgreSQL local development service
- [x] Initial Prisma schema
- [ ] Install dependencies and run typecheck/build
- [ ] Add CI workflow
- [ ] Review dependency versions and security advisories

## P2 — Design system
Tokens, accessible components, navigation, responsive layouts.

## P3 — Database foundation
Review schema with school workflows, add academic year and semester, enrollment history, permissions, and sync outbox before production migrations.

## P4 — Authentication and authorization
Implement Argon2id, secure server-side sessions, CSRF, rate limits, role and resource-level policies.

## P5 — Core administration
Implement school profile, students, teachers, classes, academic years, and enrollment.

## P6 — Dashboard and audit
Implement role-specific summaries and immutable audit events.

## P7 — Local infrastructure and sync
Add local deployment, outbox worker, sync gateway, backup and restore procedures.

## P8 — Testing and release candidate
Functional, authorization, offline, sync, recovery, and security tests.
