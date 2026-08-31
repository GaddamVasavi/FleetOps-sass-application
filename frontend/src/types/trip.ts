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
