# FleetOps REST API Reference

All endpoints are versioned under `/api/v1` and secured via Bearer JWT tokens.

## Primary Endpoints
| Endpoint | Method | Description |
|---|---|---|
| `/api/v1/auth/login` | POST | User authentication & JWT token generation |
| `/api/v1/auth/register` | POST | New organization tenant onboarding |
| `/api/v1/tenants` | GET/POST | Multi-tenant organization profile management |
| `/api/v1/users` | GET/POST | Enterprise team & user management |
| `/api/v1/fleets` | GET/POST | Fleet grouping & operational regions |
| `/api/v1/vehicles` | GET/POST | Fleet asset directory & specs |
| `/api/v1/drivers` | GET/POST | Driver credential & safety records |
| `/api/v1/assignments` | GET/POST | Driver-to-vehicle matching with conflict detection |
| `/api/v1/trips` | GET/POST | Route trip planning and lifecycle tracking |
| `/api/v1/routes` | GET/POST | Waypoint sequencing and route optimization |
| `/api/v1/tracking/live` | GET | Real-time fleet location telemetry |
| `/api/v1/tracking/geofences` | GET/POST | Circular & polygon geofencing boundaries |
| `/api/v1/orders` | GET/POST | Customer logistics order bookings |
| `/api/v1/shipments` | GET/POST | Consignments and tracking barcodes |
| `/api/v1/warehouses` | GET/POST | Warehouse storage and fulfillment depots |
| `/api/v1/inventory` | GET/POST | SKU catalog and stock adjustments |
| `/api/v1/fuel` | GET/POST | Fuel fill-ups and anomaly detection |
| `/api/v1/maintenance` | GET/POST | Work orders and scheduled servicing |
| `/api/v1/expenses` | GET/POST | Driver expenses and finance approvals |
| `/api/v1/billing/invoices` | GET/POST | Invoice generation and payment processing |
| `/api/v1/compliance` | GET/POST | Expiration monitoring for licenses & insurance |
| `/api/v1/incidents` | GET/POST | Safety accident and damage investigations |
| `/api/v1/analytics/overview` | GET | High-level executive KPIs and trends |
