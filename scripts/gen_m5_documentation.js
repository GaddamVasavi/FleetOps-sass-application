const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

// 1. Architecture
write('docs/architecture.md', `
# FleetOps System Architecture

## Overview
FleetOps is designed as a modular, domain-driven, multi-tenant SaaS application for enterprise fleet and supply chain management.

\`\`\`
+----------------------------------------------------------+
¦              React 18 TypeScript Frontend                ¦
¦ (Vite, Tailwind CSS, TanStack Query, Leaflet, Recharts)  ¦
+----------------------------------------------------------+
                             ¦ REST / JSON (JWT + Tenant ID)
+----------------------------?-----------------------------+
¦                 Nginx Ingress / Gateway                  ¦
+----------------------------------------------------------+
                             ¦
+----------------------------?-----------------------------+
¦          Spring Boot 3.3.x Backend (Java 21)             ¦
¦  +-- Tenant Isolation Filter                             ¦
¦  +-- Spring Security & JWT Filter                        ¦
¦  +-- Domain Modules (Fleets, Trips, Tracking, Billing)   ¦
¦  +-- Kafka Event Producers & Telemetry Consumer          ¦
+----------------------------------------------------------+
               ¦                             ¦
    +----------?----------+       +----------?----------+
    ¦  PostgreSQL 16 DB   ¦       ¦   Redis 7 & Kafka   ¦
    ¦  (Flyway Migrations)¦       ¦  (Cache & Events)   ¦
    +---------------------+       +---------------------+
\`\`\`

## Key Architectural Principles
1. **Strict Multi-Tenancy**: Tenant context is resolved on every request via JWT claims or \`X-Tenant-ID\` headers and propagated through \`TenantContext\`.
2. **Domain-Driven Modularity**: 30+ enterprise domains organized into decoupled packages with explicit service contracts and repositories.
3. **Event-Driven Workflows**: Kafka handles asynchronous operational triggers (TripStarted, GeofenceBreach, ExpiryAlert, InvoiceGenerated).
`);

// 2. Database
write('docs/database.md', `
# FleetOps Database Architecture & Schema

FleetOps utilizes PostgreSQL with Flyway database migration versioning.

## Migration Structure
- \`V1__init_security_and_tenant.sql\`: Multi-tenant foundation, users, roles, permissions, teams, baseline vehicles and drivers.
- \`V2__fleet_logistics_core.sql\`: Assignments, routes, trips, live locations, geofences, customers, orders, shipments, deliveries.
- \`V3__operations_finance.sql\`: Warehouses, products, inventory movements, fuel transactions, maintenance work orders, inspections, expenses, invoices, payments.
- \`V4__compliance_analytics_enterprise.sql\`: Compliance records, incident investigations, documents, notifications, customer support tickets, audit trails.
- \`V5__synthetic_demo_data.sql\`: Realistic synthetic multi-tenant demo seed records.
`);

// 3. API
write('docs/api.md', `
# FleetOps REST API Reference

All endpoints are versioned under \`/api/v1\` and secured via Bearer JWT tokens.

## Primary Endpoints
| Endpoint | Method | Description |
|---|---|---|
| \`/api/v1/auth/login\` | POST | User authentication & JWT token generation |
| \`/api/v1/auth/register\` | POST | New organization tenant onboarding |
| \`/api/v1/tenants\` | GET/POST | Multi-tenant organization profile management |
| \`/api/v1/users\` | GET/POST | Enterprise team & user management |
| \`/api/v1/fleets\` | GET/POST | Fleet grouping & operational regions |
| \`/api/v1/vehicles\` | GET/POST | Fleet asset directory & specs |
| \`/api/v1/drivers\` | GET/POST | Driver credential & safety records |
| \`/api/v1/assignments\` | GET/POST | Driver-to-vehicle matching with conflict detection |
| \`/api/v1/trips\` | GET/POST | Route trip planning and lifecycle tracking |
| \`/api/v1/routes\` | GET/POST | Waypoint sequencing and route optimization |
| \`/api/v1/tracking/live\` | GET | Real-time fleet location telemetry |
| \`/api/v1/tracking/geofences\` | GET/POST | Circular & polygon geofencing boundaries |
| \`/api/v1/orders\` | GET/POST | Customer logistics order bookings |
| \`/api/v1/shipments\` | GET/POST | Consignments and tracking barcodes |
| \`/api/v1/warehouses\` | GET/POST | Warehouse storage and fulfillment depots |
| \`/api/v1/inventory\` | GET/POST | SKU catalog and stock adjustments |
| \`/api/v1/fuel\` | GET/POST | Fuel fill-ups and anomaly detection |
| \`/api/v1/maintenance\` | GET/POST | Work orders and scheduled servicing |
| \`/api/v1/expenses\` | GET/POST | Driver expenses and finance approvals |
| \`/api/v1/billing/invoices\` | GET/POST | Invoice generation and payment processing |
| \`/api/v1/compliance\` | GET/POST | Expiration monitoring for licenses & insurance |
| \`/api/v1/incidents\` | GET/POST | Safety accident and damage investigations |
| \`/api/v1/analytics/overview\` | GET | High-level executive KPIs and trends |
`);

// 4. Security
write('docs/security.md', `
# FleetOps Security & Compliance Architecture

## Security Measures
- **Password Security**: BCrypt with strength factor 12.
- **Token Security**: HMAC-SHA512 signed JWTs with short-lived access tokens (24 hours) and refresh token rotation.
- **Tenant Isolation**: Hibernate and interceptor-based context enforcement prevents cross-tenant data leakage.
- **RBAC Matrix**: 13 enterprise roles (\`ROLE_SUPER_ADMIN\`, \`ROLE_TENANT_ADMIN\`, \`ROLE_FLEET_MANAGER\`, \`ROLE_DISPATCHER\`, etc.) with granular method-level authorization (\`@PreAuthorize\`).
- **OWASP Hardening**: Strict CORS, CSP headers, X-Frame-Options, input validation using Bean Validation and Zod.
`);

// 5. Development & Deployment
write('docs/development.md', `
# FleetOps Local Development Guide

## Prerequisites
- Node.js 20+
- JDK 21+ & Maven 3.9+
- Docker & Docker Compose

## Quick Start
\`\`\`bash
# 1. Start Postgres, Redis, Kafka via Docker
docker-compose -f docker-compose.dev.yml up -d

# 2. Start Backend
cd backend
mvn spring-boot:run

# 3. Start Frontend
cd frontend
npm install
npm run dev
\`\`\`
`);

write('docs/deployment.md', `
# FleetOps Production Deployment Guide

## Docker Compose Deployment
\`\`\`bash
# Build and launch complete production stack
docker-compose up -d --build
\`\`\`
The application will be accessible at:
- Frontend: \`http://localhost\`
- Backend API: \`http://localhost:8080/api/v1\`
- Actuator Health: \`http://localhost:8080/actuator/health\`
`);

write('docs/testing.md', `
# FleetOps Testing Strategy

## Test Coverage
- **Backend**: JUnit 5, Mockito, Spring Boot Test covering services, security, conflict detection, and route optimization.
- **Frontend**: Vitest and React Testing Library for component and state verification.
- **E2E**: Playwright end-to-end specifications.

\`\`\`bash
# Run backend tests
cd backend && mvn test

# Run frontend tests
cd frontend && npm test
\`\`\`
`);

write('docs/multitenancy.md', `
# Multi-Tenancy Design in FleetOps

FleetOps enforces multi-tenancy at the data and application layers. Every domain entity inherits from \`TenantAwareEntity\` which injects \`tenant_id\`.
All database queries and operations are scoped to the active \`TenantContext\`.
`);

write('docs/fleet-workflows.md', `
# Fleet & Logistics Operational Workflows

Details the lifecycle transitions for Fleets, Vehicles, Drivers, Assignments, Trips, Orders, and Deliveries.
`);

write('docs/tracking.md', `
# GPS Telemetry Simulation & Geofencing

Details the simulated GPS stream, heading and speed calculation, and Haversine geofence breach detection.
`);

console.log('Documentation generated.');
