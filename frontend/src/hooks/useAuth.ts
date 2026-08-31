import { useAuthStore } from '../stores/authStore';

export function useAuth() {
  const { user, isAuthenticated, login, logout, tenantId } = useAuthStore();
  const hasRole = (role: string) => user?.roles.includes(role) ?? false;
  const isSuperAdmin = hasRole('ROLE_SUPER_ADMIN');
  const isTenantAdmin = hasRole('ROLE_TENANT_ADMIN') || isSuperAdmin;
  const isFleetManager = hasRole('ROLE_FLEET_MANAGER') || isTenantAdmin;
  const isDispatcher = hasRole('ROLE_DISPATCHER') || isTenantAdmin;
  const isDriver = hasRole('ROLE_DRIVER');

  return {
    user,
    isAuthenticated,
    tenantId,
    login,
    logout,
    hasRole,
    isSuperAdmin,
    isTenantAdmin,
    isFleetManager,
    isDispatcher,
    isDriver,
  };
}
