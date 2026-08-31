export type VehicleStatus = 'AVAILABLE' | 'ASSIGNED' | 'ON_TRIP' | 'MAINTENANCE' | 'OUT_OF_SERVICE' | 'RETIRED';
export type VehicleType = 'TRUCK' | 'VAN' | 'PICKUP' | 'TRAILER' | 'BUS' | 'MOTORCYCLE' | 'CAR';
export type FuelType = 'DIESEL' | 'GASOLINE' | 'ELECTRIC' | 'HYBRID' | 'CNG' | 'LPG';

export interface Vehicle {
  id: string;
  tenantId: string;
  fleetId?: string;
  registrationNumber: string;
  vin: string;
  make: string;
  model: string;
  year: number;
  vehicleType: VehicleType;
  fuelType: FuelType;
  cargoCapacityKg: number;
  cargoVolumeM3: number;
  currentOdometerKm: number;
  fuelEfficiencyKmPerLiter?: number;
  status: VehicleStatus;
  purchaseDate?: string;
  insurancePolicyNumber?: string;
  insuranceExpiryDate?: string;
  registrationExpiryDate?: string;
  createdAt: string;
}
