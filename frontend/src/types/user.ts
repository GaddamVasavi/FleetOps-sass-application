export type UserStatus = 'ACTIVE' | 'PENDING_VERIFICATION' | 'SUSPENDED' | 'INACTIVE' | 'LOCKED';

export interface Role {
  id: string;
  name: string;
  code: string;
  description?: string;
  systemRole: boolean;
}

export interface User {
  id: string;
  tenantId: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  fullName?: string;
  phoneNumber?: string;
  avatarUrl?: string;
  status: UserStatus;
  departmentId?: string;
  teamId?: string;
  mfaEnabled: boolean;
  emailVerified: boolean;
  lastLoginAt?: string;
  createdAt: string;
  roles: Role[];
}
