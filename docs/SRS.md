# SD Utopia — Software Requirements Specification

**Version:** 1.0-draft  
**Date:** 14 December 2026  
**Target:** One Indonesian public elementary school  
**Scale assumption:** 300–600 enrolled students  
**Connectivity:** Internet may be intermittent  
**Deployment:** Hybrid, local-first

## 1. Purpose
SD Utopia supports school administration and academic operations through a shared platform for administrators, the principal, teachers, students, and parents/guardians.

## 2. Scope
Phase 1 includes identity and access foundations, school profile, student/teacher/class records, academic-year foundations, auditability, and the groundwork for local-first synchronization. Learning materials, attendance, grading, report cards, parent messaging, and advanced analytics are later phases.

## 3. User roles
- Administrator: manages system configuration and approved administrative records.
- Principal: monitors school operations and authorized reports.
- Teacher: accesses assigned classes and permitted student information.
- Student: accesses their own learning information in later phases.
- Parent/guardian: accesses only verified linked children in later phases.

Permissions must be enforced by the backend and scoped to the school and relevant class/student relationships.

## 4. Functional requirements
- FR-001: authenticate users and manage sessions.
- FR-002: enforce role- and resource-level authorization.
- FR-003: provide role-specific dashboards.
- FR-004: manage school profile.
- FR-005: create, read, update, archive student records.
- FR-006: create, read, update, archive teacher records.
- FR-007: manage classes and grade levels.
- FR-008: manage academic years and semesters.
- FR-009: preserve student enrollment history.
- FR-010: search and filter administrative records.
- FR-011: record critical administrative changes in audit logs.
- FR-012: expose synchronization health and queue status.
- FR-013: support controlled import/export with validation and auditability.

## 5. Non-functional requirements
- Security: password hashing, secure sessions, CSRF protection, rate limits, backend authorization.
- Privacy: data minimization, purpose limitation, retention rules, and child-data safeguards.
- Availability: authorized staff can use the local service during internet outages, provided local power/network/server remain available.
- Performance: responsive UI and paginated APIs; numeric targets require workload testing.
- Maintainability: modular monolith, typed contracts, migrations, documentation, and automated tests.
- Recovery: versioned encrypted backups with tested restoration.
- Synchronization: retry-safe, idempotent events; no silent last-write-wins for sensitive records.

## 6. Architecture
The school-local database is the operational primary. The cloud receives controlled synchronization events and encrypted backups. The first release is not active-active and does not allow arbitrary cloud writes into the local primary. Parent-facing access is served through a hardened cloud API using only explicitly approved and minimized data.

## 7. Phase 1 acceptance criteria
- Valid users can authenticate; invalid credentials are rejected safely.
- Unauthorized roles cannot access protected API resources.
- Administrative records can be created and updated with validation.
- Student class enrollment is historically traceable.
- Local staff workflows remain available during internet outages.
- Sync events are idempotent and safely retried.
- Duplicate event delivery does not duplicate records.
- Backups can be restored and verified.
- No critical security or data-loss defects remain.

## 8. Security and privacy constraints
Do not use real student or family data in development. Use synthetic fixtures until access control, audit logging, backup, retention, and security review are complete. Avoid collecting NIK, health details, precise home addresses, or other sensitive information unless there is a documented lawful need. Follow applicable Indonesian personal data protection rules, including special safeguards for children's data.

## 9. Open decisions
- Actual school building network layout and Wi-Fi coverage.
- Expected peak concurrent staff and parent users.
- Existing computer hardware and local technical support.
- Budget for server, UPS, backup media, internet, and cloud.
- Required data retention and backup recovery objectives.
- Approved workflow for parent identity and guardian relationship verification.
