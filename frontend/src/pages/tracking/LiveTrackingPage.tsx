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
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        selectedVehicle === v.code
                          ? 'bg-blue-600 text-white ring-2 ring-blue-400'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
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
                <span className="font-semibold text-slate-800">45� NE</span>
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
