export interface UserInfo {
  id: string;
  tenantId: string;
  email: string;
  username: string;
  fullName: string;
  roles: string[];
  avatarUrl?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  userId: string;
  tenantId: string;
  username: string;
  email: string;
  fullName: string;
  roles: string[];
  mfaRequired: boolean;
}

export interface LoginPayload {
  usernameOrEmail: string;
  password: string;
  tenantSlug?: string;
}

export interface RegisterPayload {
  organizationName: string;
  slug: string;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
}
