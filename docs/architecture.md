# FleetOps System Architecture

## Overview
FleetOps is designed as a modular, domain-driven, multi-tenant SaaS application for enterprise fleet and supply chain management.

```
+----------------------------------------------------------+
�              React 18 TypeScript Frontend                �
� (Vite, Tailwind CSS, TanStack Query, Leaflet, Recharts)  �
+----------------------------------------------------------+
                             � REST / JSON (JWT + Tenant ID)
+----------------------------?-----------------------------+
�                 Nginx Ingress / Gateway                  �
+----------------------------------------------------------+
                             �
+----------------------------?-----------------------------+
�          Spring Boot 3.3.x Backend (Java 21)             �
�  +-- Tenant Isolation Filter                             �
�  +-- Spring Security & JWT Filter                        �
�  +-- Domain Modules (Fleets, Trips, Tracking, Billing)   �
�  +-- Kafka Event Producers & Telemetry Consumer          �
+----------------------------------------------------------+
               �                             �
    +----------?----------+       +----------?----------+
    �  PostgreSQL 16 DB   �       �   Redis 7 & Kafka   �
    �  (Flyway Migrations)�       �  (Cache & Events)   �
    +---------------------+       +---------------------+
```

## Key Architectural Principles
1. **Strict Multi-Tenancy**: Tenant context is resolved on every request via JWT claims or `X-Tenant-ID` headers and propagated through `TenantContext`.
2. **Domain-Driven Modularity**: 30+ enterprise domains organized into decoupled packages with explicit service contracts and repositories.
3. **Event-Driven Workflows**: Kafka handles asynchronous operational triggers (TripStarted, GeofenceBreach, ExpiryAlert, InvoiceGenerated).
