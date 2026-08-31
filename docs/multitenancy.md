# Multi-Tenancy Design in FleetOps

FleetOps enforces multi-tenancy at the data and application layers. Every domain entity inherits from `TenantAwareEntity` which injects `tenant_id`.
All database queries and operations are scoped to the active `TenantContext`.
