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
