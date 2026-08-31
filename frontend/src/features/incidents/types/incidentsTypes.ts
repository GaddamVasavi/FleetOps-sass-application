export type IncidentsStatus = 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'SUSPENDED' | 'ARCHIVED';

export interface IncidentsEntity {
  id: string;
  tenantId: string;
  name: string;
  code: string;
  status: IncidentsStatus;
  description?: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
  isDeleted: boolean;
}

export interface IncidentsSummaryKpis {
  totalCount: number;
  activeCount: number;
  pendingCount: number;
  complianceRatePct: number;
}
