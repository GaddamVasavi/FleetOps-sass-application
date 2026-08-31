import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { MapPin, Shield, Radio } from 'lucide-react';

interface GeofenceMapCanvasProps {
  centerLat?: number;
  centerLng?: number;
  radiusMeters?: number;
  name?: string;
}

export const GeofenceMapCanvas: React.FC<GeofenceMapCanvasProps> = ({
  centerLat = 40.6895,
  centerLng = -74.1745,
  radiusMeters = 1200,
  name = 'Newark Regional Distribution Hub',
}) => {
  return (
    <Card className="relative overflow-hidden bg-slate-950 text-white border-slate-800">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]" />
      <div className="relative z-10 flex flex-col h-80 justify-between p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-400" />
            <div>
              <h4 className="font-bold text-sm text-white">{name}</h4>
              <p className="text-[11px] text-slate-400">Radius: {radiusMeters}m | Center: {centerLat.toFixed(4)}, {centerLng.toFixed(4)}</p>
            </div>
          </div>
          <Badge variant="info">Active Monitoring</Badge>
        </div>

        <div className="flex items-center justify-center">
          <div className="relative flex items-center justify-center">
            <div className="w-48 h-48 rounded-full border-2 border-dashed border-blue-500/50 bg-blue-500/10 animate-pulse flex items-center justify-center">
              <div className="w-24 h-24 rounded-full border border-blue-400/40 bg-blue-500/20 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-blue-400 drop-shadow-md" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-800/80 pt-3">
          <span className="flex items-center gap-1.5"><Radio className="w-3.5 h-3.5 text-emerald-400 animate-ping" /> Real-time Telemetry Ingestion</span>
          <span className="font-mono text-[11px]">Boundary: Circular Haversine</span>
        </div>
      </div>
    </Card>
  );
};
