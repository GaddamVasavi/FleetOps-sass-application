# FleetOps � Enterprise Fleet & Logistics Management SaaS Platform

[![CI/CD Pipeline](https://github.com/fleetops/fleetops/actions/workflows/ci.yml/badge.svg)](https://github.com/fleetops/fleetops/actions)
[![License: Proprietary](https://img.shields.io/badge/License-Proprietary-blue.svg)](https://fleetops.io/terms)
[![Java: 21](https://img.shields.io/badge/Java-21-orange.svg)](https://adoptium.net/)
[![Spring Boot: 3.3.2](https://img.shields.io/badge/Spring%20Boot-3.3.2-green.svg)](https://spring.io/projects/spring-boot)
[![React: 18](https://img.shields.io/badge/React-18-61dafb.svg)](https://react.dev/)
[![TypeScript: 5.5](https://img.shields.io/badge/TypeScript-5.5-blue.svg)](https://www.typescriptlang.org/)

**FleetOps** is a production-grade, multi-tenant enterprise software-as-a-service (SaaS) platform designed for freight carriers, logistics operators, 3PL distributors, and private commercial fleets. The platform manages end-to-end supply chain operations, IoT fleet telematics, automated dispatching, warehouse storage, preventative maintenance, safety compliance, driver safety scoring, and billing reconciliation.

---

## ?? Key Functional Pillars

### 1. Multi-Tenant Organization Isolation & RBAC
- Complete logical data segregation backed by schema-level tenant keys and dynamic Hibernate/JPA context interceptors.
- Granular Role-Based Access Control (RBAC) across 13 built-in enterprise roles (`ROLE_SUPER_ADMIN`, `ROLE_TENANT_ADMIN`, `ROLE_FLEET_MANAGER`, `ROLE_DISPATCHER`, `ROLE_SAFETY_OFFICER`, `ROLE_DRIVER`, etc.).

### 2. Fleet & Asset Lifecycle Management
- Heavy duty commercial vehicles, trailers, delivery vans, reefers, and equipment.
- Real-time odometer tracking, maintenance history, fuel economy ratings, and warranty monitoring.

### 3. Dispatch Cockpit & Route Optimization
- Waypoint sequencing and traveling salesperson problem (TSP) 2-opt route optimization.
- Drag-and-drop driver assignment with real-time shift conflict and overlapping schedule detection.

### 4. IoT Telemetry Stream & Geofencing
- Simulated GPS telemetry feed with speed, bearing, fuel level, and odometer ingestion.
- Point-in-polygon and circular Haversine geofence breach detection with automated entry/exit events.

### 5. Warehouse, Inventory & Fulfillment
- Multi-facility warehouse management, SKU catalog, stock levels, reorder thresholds, and bin-level transfers.

### 6. Preventative Maintenance & Digital Inspections
- Mileage-based and calendar-based scheduled servicing, work order kanban, and parts inventory linkage.
- Pre-trip and post-trip digital vehicle inspection checklists with defect severity logging and cryptographic signatures.

### 7. Fuel Economy & Expense Approvals
- Fuel transaction logging, fuel economy indexes (L/100km & MPG), and tank capacity anomaly detection.
- Multi-tier driver expense submission and finance approval queues for tolls, lodging, and per-diem.

### 8. Freight Billing & Invoicing
- Dynamic tariff calculations (distance + weight + fuel surcharge + tax).
- Automated invoice generation, payment allocation, aging balance reports, and PDF previews.

### 9. Safety Compliance & Incident Investigations
- Driver CDL, medical certificate, vehicle registration, and insurance expiration monitors with 30/60/90-day alert triggers.
- Comprehensive safety accident logging, damage estimation, investigator assignment, and root cause analysis.

---

## ??? Technology Architecture

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, TanStack Query, React Hook Form, Zod, Recharts, Lucide Icons |
| **Backend** | Java 21, Spring Boot 3.3.2, Spring Security 6, Spring Data JPA, Hibernate, JJWT 0.12, Spring Kafka |
| **Database** | PostgreSQL 16 with Flyway Database Versioning Migrations (`V1` through `V5`) |
| **Cache & Messaging** | Redis 7, Apache Kafka & Zookeeper |
| **DevOps & Infra** | Docker, Docker Compose, Nginx Reverse Proxy, GitHub Actions CI/CD Pipeline |

---

## ?? Getting Started

### Option A: Local Docker Compose (Full Stack)
```bash
# Clone and enter the repository
git clone https://github.com/fleetops/fleetops.git
cd fleetops

# Build and start all services (Postgres, Redis, Kafka, Backend, Frontend, Nginx)
docker-compose up -d --build
```
- Frontend Web App: [http://localhost](http://localhost)
- Backend REST API: [http://localhost:8080/api/v1](http://localhost:8080/api/v1)
- Swagger OpenAPI UI: [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)
- Actuator Health Probe: [http://localhost:8080/actuator/health](http://localhost:8080/actuator/health)

### Default Demo Credentials
- **Global Admin**: `admin@globallogistics.com` / `Password123!`
- **Dispatcher**: `dispatcher@globallogistics.com` / `Password123!`
- **Apex Freight Admin**: `admin@apexfreight.com` / `Password123!`

---

## ?? Testing Suite

```bash
# Run backend JUnit 5 & Mockito test suite
cd backend
mvn clean test

# Run frontend Vitest unit and component tests
cd ../frontend
npm test

# Run Playwright E2E tests
npx playwright test
```

---

## ?? Detailed Documentation

- [System Architecture](docs/architecture.md)
- [Database Schema & Migrations](docs/database.md)
- [REST API Reference](docs/api.md)
- [Security & RBAC Matrix](docs/security.md)
- [Multi-Tenancy Isolation Guide](docs/multitenancy.md)
- [Fleet Operational Workflows](docs/fleet-workflows.md)
- [GPS Telemetry & Geofencing](docs/tracking.md)
- [Production Deployment Guide](docs/deployment.md)
- [Testing Strategy](docs/testing.md)

---
� 2026 FleetOps Technologies Inc. All rights reserved.
