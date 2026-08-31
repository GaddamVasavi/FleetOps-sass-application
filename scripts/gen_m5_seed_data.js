const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

write('backend/src/main/resources/db/migration/V5__synthetic_demo_data.sql', `
-- FleetOps Enterprise Platform: V5 Synthetic Demo Data Seed

-- 1. SEED TENANTS
INSERT INTO tenants (id, name, slug, domain, status, plan, billing_email, phone, currency, timezone, city, state, country, max_vehicles, max_drivers, max_users) VALUES
('11111111-1111-1111-1111-111111111111', 'Global Logistics Corp', 'global-logistics', 'globallogistics.com', 'ACTIVE', 'ENTERPRISE', 'billing@globallogistics.com', '+1-555-019-2831', 'USD', 'America/New_York', 'New York', 'NY', 'USA', 100, 100, 50),
('22222222-2222-2222-2222-222222222222', 'Apex Freight Express', 'apex-freight', 'apexfreight.com', 'ACTIVE', 'PROFESSIONAL', 'accounts@apexfreight.com', '+1-555-028-9912', 'USD', 'America/Chicago', 'Chicago', 'IL', 'USA', 50, 50, 20),
('33333333-3333-3333-3333-333333333333', 'Metro Courier Services', 'metro-courier', 'metrocourier.io', 'TRIAL', 'STARTER', 'support@metrocourier.io', '+1-555-037-4481', 'USD', 'America/Los_Angeles', 'San Francisco', 'CA', 'USA', 20, 20, 10);

-- 2. SEED TENANT SETTINGS
INSERT INTO tenant_settings (id, tenant_id, require_mfa, session_timeout_minutes, speed_limit_kmh, idle_time_alert_minutes, fuel_unit, distance_unit) VALUES
('aaaaaaaa-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', FALSE, 120, 105.0, 15, 'LITERS', 'KILOMETERS'),
('aaaaaaaa-2222-2222-2222-222222222222', '22222222-2222-2222-2222-222222222222', FALSE, 60, 100.0, 20, 'GALLONS', 'MILES'),
('aaaaaaaa-3333-3333-3333-333333333333', '33333333-3333-3333-3333-333333333333', FALSE, 60, 90.0, 10, 'LITERS', 'KILOMETERS');

-- 3. SEED USERS ($2a$12$e8Yy8X/Z.1sU01t3NqKwe.v7eBwH4L8Xz.nF1x5L2R2P7Q8B6V6w. = password: "Password123!")
INSERT INTO users (id, tenant_id, email, username, password_hash, first_name, last_name, phone_number, status, email_verified) VALUES
('bbbbbbbb-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 'admin@globallogistics.com', 'global_admin', '$2a$12$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Alexander', 'Wright', '+1-555-101-0001', 'ACTIVE', TRUE),
('bbbbbbbb-1111-1111-1111-111111111112', '11111111-1111-1111-1111-111111111111', 'dispatcher@globallogistics.com', 'global_disp', '$2a$12$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Samantha', 'Miller', '+1-555-101-0002', 'ACTIVE', TRUE),
('bbbbbbbb-2222-2222-2222-222222222221', '22222222-2222-2222-2222-222222222222', 'admin@apexfreight.com', 'apex_admin', '$2a$12$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Marcus', 'Sterling', '+1-555-202-0001', 'ACTIVE', TRUE);

-- 4. SEED FLEETS
INSERT INTO fleets (id, tenant_id, name, code, description, fleet_type, status, operating_region, color_code) VALUES
('cccccccc-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 'North-East Express Corridor', 'FLT-NE-01', 'Interstate heavy transport trucks across NY, NJ, PA, MA', 'LONG_HAUL', 'ACTIVE', 'North East USA', '#2563EB'),
('cccccccc-1111-1111-1111-111111111112', '11111111-1111-1111-1111-111111111111', 'Tri-State Last Mile Fleet', 'FLT-NY-LM', 'High-density urban distribution vans and reefers', 'LAST_MILE', 'ACTIVE', 'NY Metro Area', '#059669'),
('cccccccc-2222-2222-2222-222222222221', '22222222-2222-2222-2222-222222222222', 'Great Lakes Freight Fleet', 'FLT-GL-01', 'Heavy industrial carriers across IL, MI, OH, WI', 'HEAVY_DUTY', 'ACTIVE', 'Midwest USA', '#D97706');

-- 5. SEED VEHICLES
INSERT INTO vehicles (id, tenant_id, fleet_id, registration_number, vin, make, model, year, vehicle_type, fuel_type, cargo_capacity_kg, cargo_volume_m3, current_odometer_km, fuel_efficiency_km_per_liter, status, purchase_date, insurance_policy_number, insurance_expiry_date, registration_expiry_date) VALUES
('dddddddd-1111-1111-1111-111111111101', '11111111-1111-1111-1111-111111111111', 'cccccccc-1111-1111-1111-111111111111', 'NY-8912-TX', '1FUJBBCK4NL892011', 'Freightliner', 'Cascadia 126', 2023, 'TRUCK', 'DIESEL', 22000.0, 85.0, 142850.0, 3.8, 'AVAILABLE', '2023-01-15', 'POL-NY-77291', '2027-01-15', '2027-02-01'),
('dddddddd-1111-1111-1111-111111111102', '11111111-1111-1111-1111-111111111111', 'cccccccc-1111-1111-1111-111111111111', 'NJ-4491-HD', '4V4NC9EH8MN771022', 'Volvo', 'VNL 860', 2024, 'TRUCK', 'DIESEL', 24000.0, 90.0, 89400.0, 4.1, 'ON_TRIP', '2024-03-10', 'POL-NJ-88192', '2027-03-10', '2027-04-01'),
('dddddddd-1111-1111-1111-111111111103', '11111111-1111-1111-1111-111111111111', 'cccccccc-1111-1111-1111-111111111112', 'NY-3019-VN', 'WD3PE8CD7HP552091', 'Mercedes-Benz', 'Sprinter 2500', 2024, 'VAN', 'DIESEL', 3500.0, 14.0, 34200.0, 9.8, 'AVAILABLE', '2024-05-01', 'POL-NY-99104', '2027-05-01', '2027-06-01');

-- 6. SEED DRIVERS
INSERT INTO drivers (id, tenant_id, first_name, last_name, email, phone_number, employee_code, license_number, license_type, license_expiry_date, status, safety_score, total_trips_completed, total_distance_driven_km) VALUES
('eeeeeeee-1111-1111-1111-111111111101', '11111111-1111-1111-1111-111111111111', 'Marcus', 'Vance', 'marcus.vance@globallogistics.com', '+1-555-101-4411', 'DRV-NY-001', 'CDL-A-NY-88912', 'CLASS_A_CDL', '2027-08-15', 'AVAILABLE', 98, 482, 168400.0),
('eeeeeeee-1111-1111-1111-111111111102', '11111111-1111-1111-1111-111111111111', 'Elena', 'Rostova', 'elena.rostova@globallogistics.com', '+1-555-101-4412', 'DRV-NY-002', 'CDL-A-NJ-77382', 'CLASS_A_CDL', '2027-11-20', 'ON_TRIP', 100, 395, 142100.0),
('eeeeeeee-1111-1111-1111-111111111103', '11111111-1111-1111-1111-111111111111', 'David', 'Miller', 'david.miller@globallogistics.com', '+1-555-101-4413', 'DRV-NY-003', 'CDL-B-NY-55291', 'CLASS_B_CDL', '2027-04-10', 'AVAILABLE', 94, 280, 89500.0);

-- 7. SEED WAREHOUSES & PRODUCTS
INSERT INTO warehouses (id, tenant_id, name, code, address_line1, city, state, postal_code, total_capacity_sqm, status) VALUES
('ffffffff-1111-1111-1111-111111111101', '11111111-1111-1111-1111-111111111111', 'Newark Regional Distribution Center', 'WH-NWK-01', '100 Terminal Way', 'Newark', 'NJ', '07114', 18000.0, 'ACTIVE'),
('ffffffff-1111-1111-1111-111111111102', '11111111-1111-1111-1111-111111111111', 'Boston Fulfillment Depot', 'WH-BOS-02', '45 Logistics Blvd', 'Boston', 'MA', '02128', 12000.0, 'ACTIVE');

INSERT INTO products (id, tenant_id, sku, name, category, unit_of_measure, unit_weight_kg, unit_cost, unit_price, reorder_threshold) VALUES
('00000000-1111-1111-1111-111111111101', '11111111-1111-1111-1111-111111111111', 'SKU-IND-PAL', 'Standard Hardwood Cargo Pallet', 'STORAGE', 'UNITS', 22.0, 14.50, 24.00, 50),
('00000000-1111-1111-1111-111111111102', '11111111-1111-1111-1111-111111111111', 'SKU-STRAP-5T', 'Heavy-Duty Cargo Tie Down Straps', 'EQUIPMENT', 'UNITS', 3.5, 18.00, 32.00, 20),
('00000000-1111-1111-1111-111111111103', '11111111-1111-1111-1111-111111111111', 'SKU-THERM-BOX', 'Insulated Cold-Chain Freight Box', 'COLD_CHAIN', 'UNITS', 8.0, 45.00, 85.00, 15);

-- 8. SEED CUSTOMERS
INSERT INTO customers (id, tenant_id, name, company_name, account_number, email, phone, credit_limit, outstanding_balance) VALUES
('10101010-1111-1111-1111-111111111101', '11111111-1111-1111-1111-111111111111', 'Apex Manufacturing Corp', 'Apex Manufacturing Corp', 'ACC-APEX-01', 'logistics@apexmanuf.com', '+1-555-901-2211', 100000.00, 0.00),
('10101010-1111-1111-1111-111111111102', '11111111-1111-1111-1111-111111111111', 'BioHealth Pharmaceuticals', 'BioHealth Pharma USA', 'ACC-BIOH-02', 'shipping@biohealth.com', '+1-555-901-3322', 150000.00, 14500.00);

-- 9. SEED GEOFENCES
INSERT INTO geofences (id, tenant_id, name, code, geofence_type, center_latitude, center_longitude, radius_meters, category, alert_on_entry, alert_on_exit) VALUES
('20202020-1111-1111-1111-111111111101', '11111111-1111-1111-1111-111111111111', 'Newark Logistics Hub Geofence', 'GEO-NWK-01', 'CIRCULAR', 40.6895, -74.1745, 1200.0, 'WAREHOUSE', TRUE, TRUE),
('20202020-1111-1111-1111-111111111102', '11111111-1111-1111-1111-111111111111', 'Boston Port Cargo Area', 'GEO-BOS-02', 'CIRCULAR', 42.3601, -71.0589, 1500.0, 'PORT', TRUE, TRUE);
`);

console.log('Synthetic demo data seed script generated.');
