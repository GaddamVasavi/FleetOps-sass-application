# FleetOps Security & Compliance Architecture

## Security Measures
- **Password Security**: BCrypt with strength factor 12.
- **Token Security**: HMAC-SHA512 signed JWTs with short-lived access tokens (24 hours) and refresh token rotation.
- **Tenant Isolation**: Hibernate and interceptor-based context enforcement prevents cross-tenant data leakage.
- **RBAC Matrix**: 13 enterprise roles (`ROLE_SUPER_ADMIN`, `ROLE_TENANT_ADMIN`, `ROLE_FLEET_MANAGER`, `ROLE_DISPATCHER`, etc.) with granular method-level authorization (`@PreAuthorize`).
- **OWASP Hardening**: Strict CORS, CSP headers, X-Frame-Options, input validation using Bean Validation and Zod.
