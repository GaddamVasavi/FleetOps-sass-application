export type FleetStatus = 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE' | 'ARCHIVED';
export type FleetType = 'GENERAL' | 'LONG_HAUL' | 'LAST_MILE' | 'REFRIGERATED' | 'HEAVY_DUTY';

export interface Fleet {
  id: string;
  tenantId: string;
  name: string;
  code: string;
  description?: string;
  fleetType: FleetType;
  status: FleetStatus;
  managerUserId?: string;
  operatingRegion?: string;
  colorCode?: string;
  createdAt: string;
}
