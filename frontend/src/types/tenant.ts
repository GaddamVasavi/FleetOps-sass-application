export type TenantStatus = 'TRIAL' | 'ACTIVE' | 'SUSPENDED' | 'CANCELLED';
export type SubscriptionPlan = 'STARTER' | 'PROFESSIONAL' | 'ENTERPRISE' | 'CUSTOM';

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  domain?: string;
  status: TenantStatus;
  plan: SubscriptionPlan;
  billingEmail: string;
  phone?: string;
  currency: string;
  timezone: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  logoUrl?: string;
  maxVehicles: number;
  maxDrivers: number;
  maxUsers: number;
  trialEndsAt?: string;
  subscriptionEndsAt?: string;
  active: boolean;
  createdAt: string;
}

export interface TenantSettings {
  tenantId: string;
  requireMfa: boolean;
  sessionTimeoutMinutes: number;
  passwordExpiryDays: number;
  allowDriverAppLogin: boolean;
  speedLimitKmh: number;
  idleTimeAlertMinutes: number;
  fuelUnit: string;
  distanceUnit: string;
  currencySymbol: string;
  dateFormat: string;
  timeFormat: string;
}
