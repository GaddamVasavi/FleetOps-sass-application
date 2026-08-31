const fs = require('fs');
const path = require('path');

function writeFile(filePath, content) {
  const fullPath = path.resolve(filePath);
  const dir = path.dirname(fullPath);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
}

// 1. Flyway V1 Migration
writeFile('backend/src/main/resources/db/migration/V1__init_security_and_tenant.sql', `
-- FleetOps Enterprise Platform: V1 Database Schema

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==========================================
-- 1. TENANTS & SUBSCRIPTIONS
-- ==========================================
CREATE TABLE tenants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    domain VARCHAR(255) UNIQUE,
    status VARCHAR(50) NOT NULL DEFAULT 'TRIAL',
    plan VARCHAR(50) NOT NULL DEFAULT 'ENTERPRISE',
    billing_email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    currency VARCHAR(10) NOT NULL DEFAULT 'USD',
    timezone VARCHAR(100) NOT NULL DEFAULT 'UTC',
    address_line1 VARCHAR(255),
    address_line2 VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    postal_code VARCHAR(50),
    country VARCHAR(100),
    logo_url VARCHAR(500),
    max_vehicles INT NOT NULL DEFAULT 50,
    max_drivers INT NOT NULL DEFAULT 50,
    max_users INT NOT NULL DEFAULT 20,
    trial_ends_at TIMESTAMP WITH TIME ZONE,
    subscription_ends_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE INDEX idx_tenants_slug ON tenants(slug);
CREATE INDEX idx_tenants_status ON tenants(status);

CREATE TABLE tenant_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    require_mfa BOOLEAN NOT NULL DEFAULT FALSE,
    session_timeout_minutes INT NOT NULL DEFAULT 60,
    password_expiry_days INT NOT NULL DEFAULT 90,
    allow_driver_app_login BOOLEAN NOT NULL DEFAULT TRUE,
    speed_limit_kmh DOUBLE PRECISION NOT NULL DEFAULT 100.0,
    idle_time_alert_minutes INT NOT NULL DEFAULT 15,
    fuel_unit VARCHAR(20) NOT NULL DEFAULT 'LITERS',
    distance_unit VARCHAR(20) NOT NULL DEFAULT 'KILOMETERS',
    currency_symbol VARCHAR(10) NOT NULL DEFAULT '$',
    date_format VARCHAR(30) NOT NULL DEFAULT 'YYYY-MM-DD',
    time_format VARCHAR(30) NOT NULL DEFAULT '24H',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_tenant_settings UNIQUE(tenant_id)
);

CREATE TABLE tenant_subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    plan_name VARCHAR(100) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'ACTIVE',
    billing_cycle VARCHAR(50) NOT NULL DEFAULT 'MONTHLY',
    amount NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    currency VARCHAR(10) NOT NULL DEFAULT 'USD',
    current_period_start TIMESTAMP WITH TIME ZONE NOT NULL,
    current_period_end TIMESTAMP WITH TIME ZONE NOT NULL,
    cancel_at_period_end BOOLEAN NOT NULL DEFAULT FALSE,
    payment_method VARCHAR(50) DEFAULT 'CREDIT_CARD',
    stripe_customer_id VARCHAR(255),
    stripe_subscription_id VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 2. USERS, ROLES & PERMISSIONS
-- ==========================================
CREATE TABLE roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(50) NOT NULL,
    description VARCHAR(255),
    is_system_role BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_role_tenant_code UNIQUE(tenant_id, code)
);

CREATE TABLE permissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    code VARCHAR(100) NOT NULL UNIQUE,
    module VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE role_permissions (
    role_id UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    permission_id UUID NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
    PRIMARY KEY (role_id, permission_id)
);

CREATE TABLE departments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(50),
    description VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_dept_tenant_code UNIQUE(tenant_id, code)
);

CREATE TABLE teams (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(50),
    description VARCHAR(255),
    leader_user_id UUID,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL,
    username VARCHAR(100) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(50),
    avatar_url VARCHAR(500),
    status VARCHAR(50) NOT NULL DEFAULT 'ACTIVE',
    department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
    team_id UUID REFERENCES teams(id) ON DELETE SET NULL,
    mfa_enabled BOOLEAN NOT NULL DEFAULT FALSE,
    mfa_secret VARCHAR(255),
    email_verified BOOLEAN NOT NULL DEFAULT FALSE,
    failed_login_attempts INT NOT NULL DEFAULT 0,
    lockout_time TIMESTAMP WITH TIME ZONE,
    last_login_at TIMESTAMP WITH TIME ZONE,
    last_password_change_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT uq_user_tenant_email UNIQUE(tenant_id, email),
    CONSTRAINT uq_user_tenant_username UNIQUE(tenant_id, username)
);

CREATE INDEX idx_users_tenant_email ON users(tenant_id, email);
CREATE INDEX idx_users_status ON users(status);

CREATE TABLE user_roles (
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);

CREATE TABLE user_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    session_token VARCHAR(255) NOT NULL UNIQUE,
    ip_address VARCHAR(100),
    user_agent VARCHAR(500),
    device_info VARCHAR(255),
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    last_active_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE refresh_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(500) NOT NULL UNIQUE,
    expiry_date TIMESTAMP WITH TIME ZONE NOT NULL,
    revoked BOOLEAN NOT NULL DEFAULT FALSE,
    replaced_by_token VARCHAR(500),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE otp_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    otp_code VARCHAR(20) NOT NULL,
    purpose VARCHAR(50) NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    used BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- 3. AUDIT LOGGING
-- ==========================================
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID REFERENCES tenants(id) ON DELETE SET NULL,
    actor_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    actor_email VARCHAR(255),
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(100) NOT NULL,
    entity_id VARCHAR(100),
    ip_address VARCHAR(100),
    user_agent VARCHAR(500),
    status VARCHAR(50) NOT NULL DEFAULT 'SUCCESS',
    old_state JSONB,
    new_state JSONB,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_tenant_time ON audit_logs(tenant_id, created_at DESC);
CREATE INDEX idx_audit_entity ON audit_logs(entity_type, entity_id);

-- ==========================================
-- 4. FLEETS, VEHICLES & DRIVERS BASELINE
-- ==========================================
CREATE TABLE fleets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    code VARCHAR(50) NOT NULL,
    description VARCHAR(500),
    fleet_type VARCHAR(50) NOT NULL DEFAULT 'GENERAL',
    status VARCHAR(50) NOT NULL DEFAULT 'ACTIVE',
    manager_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    operating_region VARCHAR(100),
    max_capacity_kg DOUBLE PRECISION,
    color_code VARCHAR(20) DEFAULT '#3B82F6',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT uq_fleet_tenant_code UNIQUE(tenant_id, code)
);

CREATE INDEX idx_fleets_tenant ON fleets(tenant_id);

CREATE TABLE vehicles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    fleet_id UUID REFERENCES fleets(id) ON DELETE SET NULL,
    registration_number VARCHAR(100) NOT NULL,
    vin VARCHAR(100) NOT NULL,
    make VARCHAR(100) NOT NULL,
    model VARCHAR(100) NOT NULL,
    year INT NOT NULL,
    vehicle_type VARCHAR(50) NOT NULL,
    fuel_type VARCHAR(50) NOT NULL,
    cargo_capacity_kg DOUBLE PRECISION NOT NULL DEFAULT 1000.0,
    cargo_volume_m3 DOUBLE PRECISION NOT NULL DEFAULT 10.0,
    current_odometer_km DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    fuel_efficiency_km_per_liter DOUBLE PRECISION DEFAULT 10.0,
    status VARCHAR(50) NOT NULL DEFAULT 'AVAILABLE',
    purchase_date DATE,
    purchase_price NUMERIC(12, 2),
    insurance_policy_number VARCHAR(100),
    insurance_expiry_date DATE,
    registration_expiry_date DATE,
    last_inspection_date DATE,
    next_inspection_due_date DATE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT uq_vehicle_tenant_reg UNIQUE(tenant_id, registration_number),
    CONSTRAINT uq_vehicle_tenant_vin UNIQUE(tenant_id, vin)
);

CREATE INDEX idx_vehicles_tenant ON vehicles(tenant_id);
CREATE INDEX idx_vehicles_status ON vehicles(status);

CREATE TABLE drivers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone_number VARCHAR(50) NOT NULL,
    employee_code VARCHAR(50) NOT NULL,
    license_number VARCHAR(100) NOT NULL,
    license_type VARCHAR(50) NOT NULL,
    license_expiry_date DATE NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'AVAILABLE',
    safety_score INT NOT NULL DEFAULT 100,
    total_trips_completed INT NOT NULL DEFAULT 0,
    total_distance_driven_km DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    emergency_contact_name VARCHAR(100),
    emergency_contact_phone VARCHAR(50),
    date_of_birth DATE,
    date_of_joining DATE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT uq_driver_tenant_code UNIQUE(tenant_id, employee_code),
    CONSTRAINT uq_driver_tenant_license UNIQUE(tenant_id, license_number)
);

CREATE INDEX idx_drivers_tenant ON drivers(tenant_id);
CREATE INDEX idx_drivers_status ON drivers(status);

-- ==========================================
-- 5. INITIAL PERMISSIONS SEED
-- ==========================================
INSERT INTO permissions (code, name, module, description) VALUES
('ROLE_SUPER_ADMIN', 'Platform Super Admin', 'SYSTEM', 'Full control over all tenants and platform settings'),
('TENANT_MANAGE', 'Manage Tenant', 'TENANT', 'Manage tenant profile, settings and subscriptions'),
('USER_READ', 'View Users', 'USER', 'View user accounts in tenant'),
('USER_WRITE', 'Manage Users', 'USER', 'Create, update and delete user accounts'),
('ROLE_MANAGE', 'Manage Roles', 'USER', 'Configure roles and permissions'),
('FLEET_READ', 'View Fleets', 'FLEET', 'View fleet definitions and status'),
('FLEET_WRITE', 'Manage Fleets', 'FLEET', 'Create, update and archive fleets'),
('VEHICLE_READ', 'View Vehicles', 'VEHICLE', 'View vehicle assets and telemetry'),
('VEHICLE_WRITE', 'Manage Vehicles', 'VEHICLE', 'Create, edit and maintain vehicle assets'),
('DRIVER_READ', 'View Drivers', 'DRIVER', 'View driver profiles and licenses'),
('DRIVER_WRITE', 'Manage Drivers', 'DRIVER', 'Create and modify driver credentials'),
('ASSIGNMENT_MANAGE', 'Manage Assignments', 'DISPATCH', 'Assign drivers to vehicles and trips'),
('TRIP_MANAGE', 'Manage Trips', 'DISPATCH', 'Create, dispatch and track trips'),
('ORDER_MANAGE', 'Manage Orders', 'LOGISTICS', 'Process customer shipping orders'),
('SHIPMENT_MANAGE', 'Manage Shipments', 'LOGISTICS', 'Manage packages and shipments'),
('WAREHOUSE_MANAGE', 'Manage Warehouses', 'WAREHOUSE', 'Manage warehouses and inventory'),
('MAINTENANCE_MANAGE', 'Manage Maintenance', 'MAINTENANCE', 'Schedule and track vehicle maintenance'),
('INSPECTION_MANAGE', 'Manage Inspections', 'INSPECTION', 'Conduct vehicle inspections'),
('FUEL_MANAGE', 'Manage Fuel', 'FUEL', 'Log and analyze fuel transactions'),
('EXPENSE_MANAGE', 'Manage Expenses', 'FINANCE', 'Submit and approve expense claims'),
('BILLING_MANAGE', 'Manage Billing', 'FINANCE', 'Generate and process customer invoices'),
('COMPLIANCE_MANAGE', 'Manage Compliance', 'COMPLIANCE', 'Monitor licenses and insurance renewals'),
('INCIDENT_MANAGE', 'Manage Incidents', 'SAFETY', 'Investigate accidents and safety incidents'),
('DOCUMENT_MANAGE', 'Manage Documents', 'DOCUMENT', 'Upload and manage files'),
('ANALYTICS_VIEW', 'View Analytics', 'ANALYTICS', 'Access reporting and executive analytics'),
('SUPPORT_MANAGE', 'Manage Support', 'SUPPORT', 'Handle customer support tickets'),
('AUDIT_VIEW', 'View Audit Logs', 'AUDIT', 'Inspect system security and audit trails');
`);

console.log('Flyway V1 schema generated.');
