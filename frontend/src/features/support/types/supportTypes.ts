export type SupportStatus = 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'SUSPENDED' | 'ARCHIVED';

export interface SupportEntity {
  id: string;
  tenantId: string;
  name: string;
  code: string;
  status: SupportStatus;
  description?: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
  isDeleted: boolean;
}

export interface SupportSummaryKpis {
  totalCount: number;
  activeCount: number;
  pendingCount: number;
  complianceRatePct: number;
}
