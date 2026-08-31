export type OrdersStatus = 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'SUSPENDED' | 'ARCHIVED';

export interface OrdersEntity {
  id: string;
  tenantId: string;
  name: string;
  code: string;
  status: OrdersStatus;
  description?: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
  isDeleted: boolean;
}

export interface OrdersSummaryKpis {
  totalCount: number;
  activeCount: number;
  pendingCount: number;
  complianceRatePct: number;
}
