export type DriverStatus = 'AVAILABLE' | 'ASSIGNED' | 'ON_TRIP' | 'OFF_DUTY' | 'SUSPENDED' | 'INACTIVE';
export type LicenseType = 'CLASS_A_CDL' | 'CLASS_B_CDL' | 'CLASS_C_CDL' | 'COMMERCIAL' | 'STANDARD' | 'MOTORCYCLE';

export interface Driver {
  id: string;
  tenantId: string;
  userId?: string;
  firstName: string;
  lastName: string;
  fullName?: string;
  email: string;
  phoneNumber: string;
  employeeCode: string;
  licenseNumber: string;
  licenseType: LicenseType;
  licenseExpiryDate: string;
  status: DriverStatus;
  safetyScore: number;
  totalTripsCompleted: number;
  totalDistanceDrivenKm: number;
  createdAt: string;
}
