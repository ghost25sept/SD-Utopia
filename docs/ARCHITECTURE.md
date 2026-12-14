# Architecture Decision Record — Phase 1

## ADR-001: Local-first deployment
The school LAN uses the local application and local PostgreSQL as the operational primary. Loss of internet must not prevent authorized staff from using the local service.

## ADR-002: Cloud is not a second writable primary
The initial cloud service is a controlled sync receiver and encrypted backup target. Avoid active-active writes to the same student records in Phase 1.

## ADR-003: Modular monolith
One API deployment with clear domain modules is preferred over microservices for a single-school deployment.

## ADR-004: Browser offline boundary
PWA caching is limited to the application shell and non-sensitive static assets. Sensitive student records and authentication secrets must not be placed in unrestricted browser caches or localStorage.

## ADR-005: Network separation
Staff devices use a staff VLAN/LAN. Guest Wi-Fi must not reach server/database management ports. PostgreSQL is not exposed directly to the internet.

## ADR-006: Recovery
RAID is availability assistance, not backup. Maintain encrypted, versioned backups on a separate device and cloud storage, and periodically test restoration.
