# FleetOps Database Architecture & Schema

FleetOps utilizes PostgreSQL with Flyway database migration versioning.

## Migration Structure
- `V1__init_security_and_tenant.sql`: Multi-tenant foundation, users, roles, permissions, teams, baseline vehicles and drivers.
- `V2__fleet_logistics_core.sql`: Assignments, routes, trips, live locations, geofences, customers, orders, shipments, deliveries.
- `V3__operations_finance.sql`: Warehouses, products, inventory movements, fuel transactions, maintenance work orders, inspections, expenses, invoices, payments.
- `V4__compliance_analytics_enterprise.sql`: Compliance records, incident investigations, documents, notifications, customer support tickets, audit trails.
- `V5__synthetic_demo_data.sql`: Realistic synthetic multi-tenant demo seed records.
