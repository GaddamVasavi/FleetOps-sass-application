export type AuthStatus = 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'SUSPENDED' | 'ARCHIVED';

export interface AuthEntity {
  id: string;
  tenantId: string;
  name: string;
  code: string;
  status: AuthStatus;
  description?: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
  isDeleted: boolean;
}

export interface AuthSummaryKpis {
  totalCount: number;
  activeCount: number;
  pendingCount: number;
  complianceRatePct: number;
}
