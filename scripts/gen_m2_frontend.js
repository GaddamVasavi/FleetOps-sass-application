const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

// 1. Frontend Types
write('frontend/src/types/trip.ts', `
export type TripStatus = 'PLANNED' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'DELAYED';

export interface Trip {
  id: string;
  tenantId: string;
  tripNumber: string;
  routeId?: string;
  vehicleId: string;
  driverId: string;
  dispatcherUserId?: string;
  status: TripStatus;
  scheduledStartTime: string;
  actualStartTime?: string;
  scheduledEndTime?: string;
  actualEndTime?: string;
  totalPlannedDistanceKm: number;
  totalActualDistanceKm: number;
  startOdometerKm?: number;
  endOdometerKm?: number;
  fuelConsumedLiters?: number;
  createdAt: string;
}

export interface RouteStop {
  id?: string;
  stopSequence: number;
  locationName: string;
  address?: string;
  latitude: number;
  longitude: number;
  stopType: string;
  estimatedServiceTimeMinutes: number;
}

export interface Route {
  id: string;
  tenantId: string;
  name: string;
  code: string;
  description?: string;
  originName: string;
  originLatitude: number;
  originLongitude: number;
  destinationName: string;
  destinationLatitude: number;
  destinationLongitude: number;
  totalDistanceKm: number;
  estimatedDurationMinutes: number;
  template: boolean;
  optimized: boolean;
  stops: RouteStop[];
  createdAt: string;
}
`);

write('frontend/src/types/order.ts', `
export type OrderStatus = 'DRAFT' | 'CONFIRMED' | 'ASSIGNED' | 'PICKED_UP' | 'IN_TRANSIT' | 'DELIVERED' | 'FAILED' | 'CANCELLED';
export type ShipmentStatus = 'CREATED' | 'READY' | 'PICKED_UP' | 'IN_TRANSIT' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'RETURNED' | 'LOST' | 'CANCELLED';

export interface OrderItem {
  id?: string;
  sku: string;
  description: string;
  quantity: number;
  unitWeightKg: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Order {
  id: string;
  tenantId: string;
  orderNumber: string;
  customerId: string;
  status: OrderStatus;
  priority: string;
  pickupAddress: string;
  deliveryAddress: string;
  deliveryWindowStart?: string;
  deliveryWindowEnd?: string;
  totalAmount: number;
  currency: string;
  items: OrderItem[];
  createdAt: string;
}

export interface Shipment {
  id: string;
  tenantId: string;
  orderId?: string;
  trackingNumber: string;
  status: ShipmentStatus;
  tripId?: string;
  totalWeightKg: number;
  totalVolumeM3: number;
  packagesCount: number;
  originAddress: string;
  destinationAddress: string;
  dispatchedAt?: string;
  deliveredAt?: string;
  createdAt: string;
}
`);

write('frontend/src/types/tracking.ts', `
export interface VehicleLocation {
  id?: string;
  vehicleId: string;
  driverId?: string;
  tripId?: string;
  latitude: number;
  longitude: number;
  speedKmh: number;
  headingDegrees: number;
  engineStatus: string;
  batteryLevelPct?: number;
  fuelLevelPct?: number;
  timestamp: string;
}

export interface Geofence {
  id: string;
  name: string;
  code: string;
  geofenceType: string;
  centerLatitude?: number;
  centerLongitude?: number;
  radiusMeters?: number;
  category: string;
  alertOnEntry: boolean;
  alertOnExit: boolean;
  active: boolean;
}
`);

// 2. Frontend View Pages
write('frontend/src/pages/tracking/LiveTrackingPage.tsx', `
import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { MapPin, Navigation, Gauge, BatteryCharging, Radio } from 'lucide-react';

export const LiveTrackingPage: React.FC = () => {
  const [selectedVehicle, setSelectedVehicle] = useState('TRK-101');

  const simulatedVehicles = [
    { id: '1', code: 'TRK-101', driver: 'Marcus Vance', lat: 40.7128, lng: -74.006, speed: 68, heading: 45, fuel: 76, status: 'MOVING' },
    { id: '2', code: 'TRK-102', driver: 'Elena Rostova', lat: 40.7306, lng: -73.9352, speed: 0, heading: 180, fuel: 92, status: 'IDLE' },
    { id: '3', code: 'VAN-204', driver: 'David Miller', lat: 40.7589, lng: -73.9851, speed: 42, heading: 90, fuel: 54, status: 'MOVING' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Live GPS &amp; Fleet Telemetry</h1>
          <p className="text-sm text-slate-500 mt-1">Real-time geospatial tracking, speed telemetry, and geofence monitoring.</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="success">
            <Radio className="w-3 h-3 mr-1 animate-pulse" /> Telemetry Stream Connected
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-4">
          <Card className="p-0 overflow-hidden">
            <div className="h-[520px] bg-slate-900 relative flex items-center justify-center text-white">
              {/* Simulated Map Canvas Overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-70" />
              <div className="relative z-10 text-center space-y-3">
                <Navigation className="w-12 h-12 text-blue-500 mx-auto animate-bounce" />
                <h3 className="text-lg font-semibold text-slate-200">Interactive Map Viewport</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Displaying simulated coordinates for {simulatedVehicles.length} active fleet vehicles across metro zones.
                </p>
                <div className="flex items-center justify-center gap-2 pt-2">
                  {simulatedVehicles.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVehicle(v.code)}
                      className={\`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all \${
                        selectedVehicle === v.code
                          ? 'bg-blue-600 text-white ring-2 ring-blue-400'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }\`}
                    >
                      {v.code} ({v.speed} km/h)
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card title="Vehicle Telemetry" subtitle={selectedVehicle}>
            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-slate-500 flex items-center gap-1.5"><Gauge className="w-4 h-4 text-blue-600" /> Speed</span>
                <span className="font-bold text-slate-800">68 km/h</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-slate-500 flex items-center gap-1.5"><Navigation className="w-4 h-4 text-emerald-600" /> Heading</span>
                <span className="font-semibold text-slate-800">45° NE</span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-slate-500 flex items-center gap-1.5"><BatteryCharging className="w-4 h-4 text-amber-600" /> Fuel Level</span>
                <span className="font-semibold text-slate-800">76%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-1.5"><MapPin className="w-4 h-4 text-purple-600" /> Zone</span>
                <Badge variant="info">North Hub Geofence</Badge>
              </div>
            </div>
          </Card>

          <Card title="Active Geofences">
            <div className="space-y-2 text-xs">
              <div className="p-2.5 bg-slate-50 rounded-lg flex items-center justify-between">
                <span className="font-medium text-slate-700">Central Distribution Hub</span>
                <Badge variant="success">Radius: 800m</Badge>
              </div>
              <div className="p-2.5 bg-slate-50 rounded-lg flex items-center justify-between">
                <span className="font-medium text-slate-700">Airport Cargo Terminal</span>
                <Badge variant="success">Radius: 1200m</Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
`);

write('frontend/src/pages/dispatch/DispatchCockpitPage.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { StatsCard } from '../../components/ui/StatsCard';
import { Clock, Send, AlertTriangle, CheckCircle2 } from 'lucide-react';

export const DispatchCockpitPage: React.FC = () => {
  const pendingOrders = [
    { id: '1', number: 'ORD-8921', customer: 'Apex Manufacturing', destination: 'Chicago, IL', priority: 'HIGH' },
    { id: '2', number: 'ORD-8922', customer: 'Global Supply', destination: 'Detroit, MI', priority: 'MEDIUM' },
  ];

  const availableDrivers = [
    { id: '1', name: 'Marcus Vance', vehicle: 'Freightliner (TRK-101)', status: 'READY' },
    { id: '2', name: 'Elena Rostova', vehicle: 'Volvo VNL (TRK-103)', status: 'READY' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dispatcher Command Cockpit</h1>
          <p className="text-sm text-slate-500 mt-1">Assign pending shipments, optimize routes, and manage driver dispatch queues.</p>
        </div>
        <Button leftIcon={<Send className="w-4 h-4" />}>Auto-Assign Queues</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatsCard title="Unassigned Orders" value="12" icon={<Clock className="w-5 h-5" />} subtext="Ready for dispatch" />
        <StatsCard title="Available Drivers" value="16" icon={<CheckCircle2 className="w-5 h-5" />} isPositive subtext="In good standing" />
        <StatsCard title="Trips In Progress" value="18" icon={<Send className="w-5 h-5" />} subtext="Active across routes" />
        <StatsCard title="Potential Delays" value="2" icon={<AlertTriangle className="w-5 h-5" />} subtext="Weather alerts" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Unassigned Orders Queue">
          <div className="divide-y divide-slate-100">
            {pendingOrders.map((o) => (
              <div key={o.id} className="py-3 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800 text-sm">{o.number}</span>
                    <Badge variant={o.priority === 'HIGH' ? 'danger' : 'info'}>{o.priority}</Badge>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{o.customer} ? {o.destination}</p>
                </div>
                <Button size="sm" variant="outline">Assign</Button>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Available Driver Fleet">
          <div className="divide-y divide-slate-100">
            {availableDrivers.map((d) => (
              <div key={d.id} className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{d.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{d.vehicle}</p>
                </div>
                <Badge variant="success">{d.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
`);

write('frontend/src/pages/trips/TripListPage.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus, Play } from 'lucide-react';

export const TripListPage: React.FC = () => {
  const trips = [
    { id: '1', number: 'TRP-50192', driver: 'Marcus Vance', vehicle: 'NY-8492-TX', distance: '340 km', status: 'IN_PROGRESS' },
    { id: '2', number: 'TRP-50193', driver: 'Elena Rostova', vehicle: 'CA-1029-VN', distance: '120 km', status: 'PLANNED' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Trip Management</h1>
          <p className="text-sm text-slate-500 mt-1">Plan trips, track stop milestones, and verify actual route mileage.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Plan New Trip</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Trip ID</th>
              <th className="px-4 py-3 font-semibold">Assigned Driver</th>
              <th className="px-4 py-3 font-semibold">Vehicle</th>
              <th className="px-4 py-3 font-semibold">Planned Distance</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {trips.map((t) => (
              <tr key={t.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{t.number}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{t.driver}</td>
                <td className="px-4 py-3 text-slate-500">{t.vehicle}</td>
                <td className="px-4 py-3 text-slate-700 font-medium">{t.distance}</td>
                <td className="px-4 py-3"><Badge variant={t.status === 'IN_PROGRESS' ? 'info' : 'neutral'}>{t.status}</Badge></td>
                <td className="px-4 py-3 text-right">
                  {t.status === 'PLANNED' && (
                    <Button size="sm" variant="secondary" leftIcon={<Play className="w-3.5 h-3.5" />}>Start</Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
`);

write('frontend/src/pages/routes/RouteListPage.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus, Wand2 } from 'lucide-react';

export const RouteListPage: React.FC = () => {
  const routes = [
    { id: '1', name: 'NYC to Philadelphia Express', code: 'RT-NY-PHL', origin: 'New York, NY', destination: 'Philadelphia, PA', stops: 3, dist: '154 km', optimized: true },
    { id: '2', name: 'Midwest Freight Corridor', code: 'RT-CHI-DET', origin: 'Chicago, IL', destination: 'Detroit, MI', stops: 5, dist: '455 km', optimized: false },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Route Planning &amp; Optimization</h1>
          <p className="text-sm text-slate-500 mt-1">Multi-stop route sequences with waypoint optimization and ETA estimators.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Create Route</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {routes.map((r) => (
          <Card key={r.id} title={r.name} subtitle={r.code}>
            <div className="space-y-2 text-xs text-slate-600 mb-4">
              <p><span className="font-semibold text-slate-700">Origin:</span> {r.origin}</p>
              <p><span className="font-semibold text-slate-700">Destination:</span> {r.destination}</p>
              <p><span className="font-semibold text-slate-700">Total Distance:</span> {r.dist} ({r.stops} intermediate stops)</p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <Badge variant={r.optimized ? 'success' : 'warning'}>
                {r.optimized ? 'OPTIMIZED ROUTE' : 'STANDARD SEQUENCE'}
              </Badge>
              {!r.optimized && (
                <Button size="sm" variant="outline" leftIcon={<Wand2 className="w-3.5 h-3.5" />}>Optimize</Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
`);

write('frontend/src/pages/orders/OrderListPage.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus } from 'lucide-react';

export const OrderListPage: React.FC = () => {
  const orders = [
    { id: '1', number: 'ORD-10091', customer: 'Global Technologies Inc', total: '$4,250.00', status: 'CONFIRMED' },
    { id: '2', number: 'ORD-10092', customer: 'BioHealth Pharma', total: '$8,900.00', status: 'IN_TRANSIT' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Customer Orders</h1>
          <p className="text-sm text-slate-500 mt-1">Manage freight booking orders, cargo specifications, and delivery windows.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Create Order</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Order Number</th>
              <th className="px-4 py-3 font-semibold">Customer</th>
              <th className="px-4 py-3 font-semibold">Order Value</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{o.number}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{o.customer}</td>
                <td className="px-4 py-3 font-semibold text-slate-900">{o.total}</td>
                <td className="px-4 py-3"><Badge variant="info">{o.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
`);

write('frontend/src/pages/shipments/ShipmentListPage.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus, Package } from 'lucide-react';

export const ShipmentListPage: React.FC = () => {
  const shipments = [
    { id: '1', tracking: 'TRK-9812401', origin: 'Newark Hub', destination: 'Boston Warehouse', weight: '2,400 kg', status: 'IN_TRANSIT' },
    { id: '2', tracking: 'TRK-9812402', origin: 'Dallas Hub', destination: 'Houston Terminal', weight: '1,100 kg', status: 'READY' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Shipments &amp; Consignments</h1>
          <p className="text-sm text-slate-500 mt-1">Track packages, barcode waybills, and proof of delivery milestones.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>New Shipment</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Tracking #</th>
              <th className="px-4 py-3 font-semibold">Origin</th>
              <th className="px-4 py-3 font-semibold">Destination</th>
              <th className="px-4 py-3 font-semibold">Weight</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {shipments.map((s) => (
              <tr key={s.id}>
                <td className="px-4 py-3 font-semibold text-blue-600 flex items-center gap-1.5">
                  <Package className="w-4 h-4 text-slate-400" /> {s.tracking}
                </td>
                <td className="px-4 py-3 text-slate-600">{s.origin}</td>
                <td className="px-4 py-3 text-slate-600">{s.destination}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{s.weight}</td>
                <td className="px-4 py-3"><Badge variant={s.status === 'IN_TRANSIT' ? 'info' : 'success'}>{s.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
`);

write('frontend/src/pages/customers/CustomerListPage.tsx', `
import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Plus } from 'lucide-react';

export const CustomerListPage: React.FC = () => {
  const customers = [
    { id: '1', name: 'Apex Manufacturing', acc: 'CUST-0091', email: 'logistics@apex.com', balance: '$0.00', status: 'ACTIVE' },
    { id: '2', name: 'Global Supply Ltd', acc: 'CUST-0092', email: 'dispatch@globalsupply.com', balance: '$12,450.00', status: 'ACTIVE' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Customer Directory</h1>
          <p className="text-sm text-slate-500 mt-1">Manage shipper accounts, delivery contracts, and credit terms.</p>
        </div>
        <Button leftIcon={<Plus className="w-4 h-4" />}>Add Customer</Button>
      </div>

      <Card>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Account #</th>
              <th className="px-4 py-3 font-semibold">Company Name</th>
              <th className="px-4 py-3 font-semibold">Billing Email</th>
              <th className="px-4 py-3 font-semibold">Outstanding</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {customers.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 font-semibold text-blue-600">{c.acc}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{c.name}</td>
                <td className="px-4 py-3 text-slate-500">{c.email}</td>
                <td className="px-4 py-3 font-semibold text-slate-800">{c.balance}</td>
                <td className="px-4 py-3"><Badge variant="success">{c.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};
`);

// 3. Update Sidebar & Routes
write('frontend/src/components/layout/Sidebar.tsx', `
import React from 'react';
import { NavLink } from 'react-router-dom';
import { clsx } from 'clsx';
import {
  LayoutDashboard, Truck, Users, MapPin, Package, Send,
  Building2, Settings, Route as RouteIcon, Briefcase
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Live Tracking', path: '/tracking', icon: MapPin },
    { label: 'Dispatch Cockpit', path: '/dispatch', icon: Send },
    { label: 'Trips', path: '/trips', icon: RouteIcon },
    { label: 'Routes', path: '/routes', icon: MapPin },
    { label: 'Orders', path: '/orders', icon: Briefcase },
    { label: 'Shipments', path: '/shipments', icon: Package },
    { label: 'Customers', path: '/customers', icon: Users },
    { label: 'Fleets', path: '/fleets', icon: Truck },
    { label: 'Vehicles', path: '/vehicles', icon: Truck },
    { label: 'Drivers', path: '/drivers', icon: Users },
    { label: 'Users & Teams', path: '/users', icon: Users },
    { label: 'Organization', path: '/organization', icon: Building2 },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-full shrink-0">
      <div className="h-16 flex items-center px-6 gap-3 border-b border-slate-800">
        <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
          <Truck className="w-5 h-5" />
        </div>
        <div>
          <span className="font-bold text-white tracking-wide text-lg">FleetOps</span>
          <span className="ml-1 text-[10px] uppercase tracking-wider font-semibold text-blue-400 bg-blue-950 px-1.5 py-0.5 rounded border border-blue-800">SaaS</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                )
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};
`);

write('frontend/src/routes.tsx', `
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthLayout } from './components/layout/AuthLayout';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { TenantAdminDashboard } from './pages/dashboard/TenantAdminDashboard';
import { LiveTrackingPage } from './pages/tracking/LiveTrackingPage';
import { DispatchCockpitPage } from './pages/dispatch/DispatchCockpitPage';
import { TripListPage } from './pages/trips/TripListPage';
import { RouteListPage } from './pages/routes/RouteListPage';
import { OrderListPage } from './pages/orders/OrderListPage';
import { ShipmentListPage } from './pages/shipments/ShipmentListPage';
import { CustomerListPage } from './pages/customers/CustomerListPage';
import { UserListPage } from './pages/users/UserListPage';
import { OrganizationProfilePage } from './pages/tenant/OrganizationProfilePage';
import { FleetListPage } from './pages/fleet/FleetListPage';
import { VehicleListPage } from './pages/fleet/VehicleListPage';
import { DriverListPage } from './pages/fleet/DriverListPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<TenantAdminDashboard />} />
        <Route path="/tracking" element={<LiveTrackingPage />} />
        <Route path="/dispatch" element={<DispatchCockpitPage />} />
        <Route path="/trips" element={<TripListPage />} />
        <Route path="/routes" element={<RouteListPage />} />
        <Route path="/orders" element={<OrderListPage />} />
        <Route path="/shipments" element={<ShipmentListPage />} />
        <Route path="/customers" element={<CustomerListPage />} />
        <Route path="/users" element={<UserListPage />} />
        <Route path="/organization" element={<OrganizationProfilePage />} />
        <Route path="/fleets" element={<FleetListPage />} />
        <Route path="/vehicles" element={<VehicleListPage />} />
        <Route path="/drivers" element={<DriverListPage />} />
        <Route path="/settings" element={<OrganizationProfilePage />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};
`);

console.log('M2 Frontend views and navigation generated.');
