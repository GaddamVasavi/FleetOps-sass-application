const fs = require('fs');
const path = require('path');

function write(filePath, content) {
  const fullPath = path.resolve(filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
}

// Tenant enums & context
write('backend/src/main/java/com/fleetops/tenant/TenantStatus.java', `
package com.fleetops.tenant;

public enum TenantStatus {
    TRIAL,
    ACTIVE,
    SUSPENDED,
    CANCELLED
}
`);

write('backend/src/main/java/com/fleetops/tenant/SubscriptionPlan.java', `
package com.fleetops.tenant;

public enum SubscriptionPlan {
    STARTER,
    PROFESSIONAL,
    ENTERPRISE,
    CUSTOM
}
`);

write('backend/src/main/java/com/fleetops/tenant/TenantContext.java', `
package com.fleetops.tenant;

import java.util.UUID;

public final class TenantContext {

    private static final ThreadLocal<UUID> CURRENT_TENANT = new ThreadLocal<>();
    private static final ThreadLocal<String> CURRENT_TENANT_SLUG = new ThreadLocal<>();

    private TenantContext() {}

    public static UUID getTenantId() {
        return CURRENT_TENANT.get();
    }

    public static void setTenantId(UUID tenantId) {
        CURRENT_TENANT.set(tenantId);
    }

    public static String getTenantSlug() {
        return CURRENT_TENANT_SLUG.get();
    }

    public static void setTenantSlug(String slug) {
        CURRENT_TENANT_SLUG.set(slug);
    }

    public static void clear() {
        CURRENT_TENANT.remove();
        CURRENT_TENANT_SLUG.remove();
    }
}
`);

write('backend/src/main/java/com/fleetops/tenant/Tenant.java', `
package com.fleetops.tenant;

import com.fleetops.common.BaseEntity;
import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "tenants")
public class Tenant extends BaseEntity {

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "slug", nullable = false, unique = true, length = 100)
    private String slug;

    @Column(name = "domain", unique = true)
    private String domain;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 50)
    private TenantStatus status = TenantStatus.TRIAL;

    @Enumerated(EnumType.STRING)
    @Column(name = "plan", nullable = false, length = 50)
    private SubscriptionPlan plan = SubscriptionPlan.ENTERPRISE;

    @Column(name = "billing_email", nullable = false)
    private String billingEmail;

    @Column(name = "phone", length = 50)
    private String phone;

    @Column(name = "currency", length = 10, nullable = false)
    private String currency = "USD";

    @Column(name = "timezone", length = 100, nullable = false)
    private String timezone = "UTC";

    @Column(name = "address_line1")
    private String addressLine1;

    @Column(name = "address_line2")
    private String addressLine2;

    @Column(name = "city", length = 100)
    private String city;

    @Column(name = "state", length = 100)
    private String state;

    @Column(name = "postal_code", length = 50)
    private String postalCode;

    @Column(name = "country", length = 100)
    private String country;

    @Column(name = "logo_url", length = 500)
    private String logoUrl;

    @Column(name = "max_vehicles", nullable = false)
    private int maxVehicles = 50;

    @Column(name = "max_drivers", nullable = false)
    private int maxDrivers = 50;

    @Column(name = "max_users", nullable = false)
    private int maxUsers = 20;

    @Column(name = "trial_ends_at")
    private Instant trialEndsAt;

    @Column(name = "subscription_ends_at")
    private Instant subscriptionEndsAt;

    @Column(name = "is_active", nullable = false)
    private boolean active = true;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public String getDomain() { return domain; }
    public void setDomain(String domain) { this.domain = domain; }
    public TenantStatus getStatus() { return status; }
    public void setStatus(TenantStatus status) { this.status = status; }
    public SubscriptionPlan getPlan() { return plan; }
    public void setPlan(SubscriptionPlan plan) { this.plan = plan; }
    public String getBillingEmail() { return billingEmail; }
    public void setBillingEmail(String billingEmail) { this.billingEmail = billingEmail; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }
    public String getTimezone() { return timezone; }
    public void setTimezone(String timezone) { this.timezone = timezone; }
    public String getAddressLine1() { return addressLine1; }
    public void setAddressLine1(String addressLine1) { this.addressLine1 = addressLine1; }
    public String getAddressLine2() { return addressLine2; }
    public void setAddressLine2(String addressLine2) { this.addressLine2 = addressLine2; }
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    public String getState() { return state; }
    public void setState(String state) { this.state = state; }
    public String getPostalCode() { return postalCode; }
    public void setPostalCode(String postalCode) { this.postalCode = postalCode; }
    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }
    public String getLogoUrl() { return logoUrl; }
    public void setLogoUrl(String logoUrl) { this.logoUrl = logoUrl; }
    public int getMaxVehicles() { return maxVehicles; }
    public void setMaxVehicles(int maxVehicles) { this.maxVehicles = maxVehicles; }
    public int getMaxDrivers() { return maxDrivers; }
    public void setMaxDrivers(int maxDrivers) { this.maxDrivers = maxDrivers; }
    public int getMaxUsers() { return maxUsers; }
    public void setMaxUsers(int maxUsers) { this.maxUsers = maxUsers; }
    public Instant getTrialEndsAt() { return trialEndsAt; }
    public void setTrialEndsAt(Instant trialEndsAt) { this.trialEndsAt = trialEndsAt; }
    public Instant getSubscriptionEndsAt() { return subscriptionEndsAt; }
    public void setSubscriptionEndsAt(Instant subscriptionEndsAt) { this.subscriptionEndsAt = subscriptionEndsAt; }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}
`);

write('backend/src/main/java/com/fleetops/tenant/TenantSettings.java', `
package com.fleetops.tenant;

import com.fleetops.common.BaseEntity;
import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "tenant_settings")
public class TenantSettings extends BaseEntity {

    @Column(name = "tenant_id", nullable = false, unique = true)
    private UUID tenantId;

    @Column(name = "require_mfa", nullable = false)
    private boolean requireMfa = false;

    @Column(name = "session_timeout_minutes", nullable = false)
    private int sessionTimeoutMinutes = 60;

    @Column(name = "password_expiry_days", nullable = false)
    private int passwordExpiryDays = 90;

    @Column(name = "allow_driver_app_login", nullable = false)
    private boolean allowDriverAppLogin = true;

    @Column(name = "speed_limit_kmh", nullable = false)
    private double speedLimitKmh = 100.0;

    @Column(name = "idle_time_alert_minutes", nullable = false)
    private int idleTimeAlertMinutes = 15;

    @Column(name = "fuel_unit", length = 20, nullable = false)
    private String fuelUnit = "LITERS";

    @Column(name = "distance_unit", length = 20, nullable = false)
    private String distanceUnit = "KILOMETERS";

    @Column(name = "currency_symbol", length = 10, nullable = false)
    private String currencySymbol = "$";

    @Column(name = "date_format", length = 30, nullable = false)
    private String dateFormat = "YYYY-MM-DD";

    @Column(name = "time_format", length = 30, nullable = false)
    private String timeFormat = "24H";

    public UUID getTenantId() { return tenantId; }
    public void setTenantId(UUID tenantId) { this.tenantId = tenantId; }
    public boolean isRequireMfa() { return requireMfa; }
    public void setRequireMfa(boolean requireMfa) { this.requireMfa = requireMfa; }
    public int getSessionTimeoutMinutes() { return sessionTimeoutMinutes; }
    public void setSessionTimeoutMinutes(int sessionTimeoutMinutes) { this.sessionTimeoutMinutes = sessionTimeoutMinutes; }
    public int getPasswordExpiryDays() { return passwordExpiryDays; }
    public void setPasswordExpiryDays(int passwordExpiryDays) { this.passwordExpiryDays = passwordExpiryDays; }
    public boolean isAllowDriverAppLogin() { return allowDriverAppLogin; }
    public void setAllowDriverAppLogin(boolean allowDriverAppLogin) { this.allowDriverAppLogin = allowDriverAppLogin; }
    public double getSpeedLimitKmh() { return speedLimitKmh; }
    public void setSpeedLimitKmh(double speedLimitKmh) { this.speedLimitKmh = speedLimitKmh; }
    public int getIdleTimeAlertMinutes() { return idleTimeAlertMinutes; }
    public void setIdleTimeAlertMinutes(int idleTimeAlertMinutes) { this.idleTimeAlertMinutes = idleTimeAlertMinutes; }
    public String getFuelUnit() { return fuelUnit; }
    public void setFuelUnit(String fuelUnit) { this.fuelUnit = fuelUnit; }
    public String getDistanceUnit() { return distanceUnit; }
    public void setDistanceUnit(String distanceUnit) { this.distanceUnit = distanceUnit; }
    public String getCurrencySymbol() { return currencySymbol; }
    public void setCurrencySymbol(String currencySymbol) { this.currencySymbol = currencySymbol; }
    public String getDateFormat() { return dateFormat; }
    public void setDateFormat(String dateFormat) { this.dateFormat = dateFormat; }
    public String getTimeFormat() { return timeFormat; }
    public void setTimeFormat(String timeFormat) { this.timeFormat = timeFormat; }
}
`);

write('backend/src/main/java/com/fleetops/tenant/TenantRepository.java', `
package com.fleetops.tenant;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface TenantRepository extends JpaRepository<Tenant, UUID> {
    Optional<Tenant> findBySlug(String slug);
    Optional<Tenant> findByDomain(String domain);
    boolean existsBySlug(String slug);
    boolean existsByDomain(String domain);
}
`);

write('backend/src/main/java/com/fleetops/tenant/TenantSettingsRepository.java', `
package com.fleetops.tenant;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface TenantSettingsRepository extends JpaRepository<TenantSettings, UUID> {
    Optional<TenantSettings> findByTenantId(UUID tenantId);
}
`);

write('backend/src/main/java/com/fleetops/tenant/TenantService.java', `
package com.fleetops.tenant;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface TenantService {
    Tenant registerTenant(Tenant tenant);
    Tenant getTenantById(UUID id);
    Tenant getTenantBySlug(String slug);
    Page<Tenant> getAllTenants(Pageable pageable);
    Tenant updateTenant(UUID id, Tenant updatedData);
    Tenant updateStatus(UUID id, TenantStatus status);
    TenantSettings getTenantSettings(UUID tenantId);
    TenantSettings updateTenantSettings(UUID tenantId, TenantSettings settings);
}
`);

write('backend/src/main/java/com/fleetops/tenant/TenantServiceImpl.java', `
package com.fleetops.tenant;

import com.fleetops.common.Exceptions;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.UUID;

@Service
@Transactional
public class TenantServiceImpl implements TenantService {

    private final TenantRepository tenantRepository;
    private final TenantSettingsRepository settingsRepository;

    public TenantServiceImpl(TenantRepository tenantRepository, TenantSettingsRepository settingsRepository) {
        this.tenantRepository = tenantRepository;
        this.settingsRepository = settingsRepository;
    }

    @Override
    public Tenant registerTenant(Tenant tenant) {
        if (tenantRepository.existsBySlug(tenant.getSlug())) {
            throw new Exceptions.ConflictException("Tenant with slug '" + tenant.getSlug() + "' already exists");
        }

        tenant.setStatus(TenantStatus.TRIAL);
        tenant.setTrialEndsAt(Instant.now().plus(30, ChronoUnit.DAYS));
        tenant.setActive(true);
        Tenant saved = tenantRepository.save(tenant);

        TenantSettings settings = new TenantSettings();
        settings.setTenantId(saved.getId());
        settingsRepository.save(settings);

        return saved;
    }

    @Override
    @Transactional(readOnly = true)
    public Tenant getTenantById(UUID id) {
        return tenantRepository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Tenant not found with ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public Tenant getTenantBySlug(String slug) {
        return tenantRepository.findBySlug(slug)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Tenant not found with slug: " + slug));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Tenant> getAllTenants(Pageable pageable) {
        return tenantRepository.findAll(pageable);
    }

    @Override
    public Tenant updateTenant(UUID id, Tenant updatedData) {
        Tenant existing = getTenantById(id);
        existing.setName(updatedData.getName());
        existing.setBillingEmail(updatedData.getBillingEmail());
        existing.setPhone(updatedData.getPhone());
        existing.setAddressLine1(updatedData.getAddressLine1());
        existing.setAddressLine2(updatedData.getAddressLine2());
        existing.setCity(updatedData.getCity());
        existing.setState(updatedData.getState());
        existing.setPostalCode(updatedData.getPostalCode());
        existing.setCountry(updatedData.getCountry());
        existing.setTimezone(updatedData.getTimezone());
        existing.setCurrency(updatedData.getCurrency());
        existing.setLogoUrl(updatedData.getLogoUrl());
        return tenantRepository.save(existing);
    }

    @Override
    public Tenant updateStatus(UUID id, TenantStatus status) {
        Tenant tenant = getTenantById(id);
        tenant.setStatus(status);
        tenant.setActive(status == TenantStatus.ACTIVE || status == TenantStatus.TRIAL);
        return tenantRepository.save(tenant);
    }

    @Override
    @Transactional(readOnly = true)
    public TenantSettings getTenantSettings(UUID tenantId) {
        return settingsRepository.findByTenantId(tenantId)
                .orElseGet(() -> {
                    TenantSettings created = new TenantSettings();
                    created.setTenantId(tenantId);
                    return settingsRepository.save(created);
                });
    }

    @Override
    public TenantSettings updateTenantSettings(UUID tenantId, TenantSettings settings) {
        TenantSettings existing = getTenantSettings(tenantId);
        existing.setRequireMfa(settings.isRequireMfa());
        existing.setSessionTimeoutMinutes(settings.getSessionTimeoutMinutes());
        existing.setPasswordExpiryDays(settings.getPasswordExpiryDays());
        existing.setAllowDriverAppLogin(settings.isAllowDriverAppLogin());
        existing.setSpeedLimitKmh(settings.getSpeedLimitKmh());
        existing.setIdleTimeAlertMinutes(settings.getIdleTimeAlertMinutes());
        existing.setFuelUnit(settings.getFuelUnit());
        existing.setDistanceUnit(settings.getDistanceUnit());
        existing.setCurrencySymbol(settings.getCurrencySymbol());
        existing.setDateFormat(settings.getDateFormat());
        existing.setTimeFormat(settings.getTimeFormat());
        return settingsRepository.save(existing);
    }
}
`);

write('backend/src/main/java/com/fleetops/tenant/TenantInterceptor.java', `
package com.fleetops.tenant;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import java.util.UUID;

@Component
public class TenantInterceptor implements HandlerInterceptor {

    private static final String TENANT_HEADER = "X-Tenant-ID";
    private static final String TENANT_SLUG_HEADER = "X-Tenant-Slug";

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        String tenantIdStr = request.getHeader(TENANT_HEADER);
        if (tenantIdStr != null && !tenantIdStr.isBlank()) {
            try {
                TenantContext.setTenantId(UUID.fromString(tenantIdStr));
            } catch (IllegalArgumentException ignored) {}
        }

        String tenantSlug = request.getHeader(TENANT_SLUG_HEADER);
        if (tenantSlug != null && !tenantSlug.isBlank()) {
            TenantContext.setTenantSlug(tenantSlug);
        }

        return true;
    }

    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response, Object handler, Exception ex) {
        TenantContext.clear();
    }
}
`);

write('backend/src/main/java/com/fleetops/tenant/WebMvcConfig.java', `
package com.fleetops.tenant;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebMvcConfig implements WebMvcConfigurer {

    private final TenantInterceptor tenantInterceptor;

    public WebMvcConfig(TenantInterceptor tenantInterceptor) {
        this.tenantInterceptor = tenantInterceptor;
    }

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(tenantInterceptor).addPathPatterns("/api/**");
    }

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOrigins("http://localhost:5173", "http://localhost:3000", "http://localhost")
                .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);
    }
}
`);

write('backend/src/main/java/com/fleetops/tenant/TenantController.java', `
package com.fleetops.tenant;

import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/tenants")
public class TenantController {

    private final TenantService tenantService;

    public TenantController(TenantService tenantService) {
        this.tenantService = tenantService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Tenant>> registerTenant(@Valid @RequestBody Tenant tenant) {
        Tenant created = tenantService.registerTenant(tenant);
        return new ResponseEntity<>(ApiResponse.created("Tenant registered successfully", created), HttpStatus.CREATED);
    }

    @GetMapping
    @PreAuthorize("hasAuthority('ROLE_SUPER_ADMIN')")
    public ResponseEntity<ApiResponse<PagedResponse<Tenant>>> getAllTenants(Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(tenantService.getAllTenants(pageable))));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Tenant>> getTenant(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(tenantService.getTenantById(id)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_SUPER_ADMIN') or hasAuthority('TENANT_MANAGE')")
    public ResponseEntity<ApiResponse<Tenant>> updateTenant(@PathVariable UUID id, @Valid @RequestBody Tenant tenant) {
        return ResponseEntity.ok(ApiResponse.ok("Tenant updated successfully", tenantService.updateTenant(id, tenant)));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAuthority('ROLE_SUPER_ADMIN')")
    public ResponseEntity<ApiResponse<Tenant>> updateStatus(@PathVariable UUID id, @RequestParam TenantStatus status) {
        return ResponseEntity.ok(ApiResponse.ok("Status updated", tenantService.updateStatus(id, status)));
    }

    @GetMapping("/{id}/settings")
    public ResponseEntity<ApiResponse<TenantSettings>> getSettings(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(tenantService.getTenantSettings(id)));
    }

    @PutMapping("/{id}/settings")
    @PreAuthorize("hasAuthority('ROLE_SUPER_ADMIN') or hasAuthority('TENANT_MANAGE')")
    public ResponseEntity<ApiResponse<TenantSettings>> updateSettings(@PathVariable UUID id, @Valid @RequestBody TenantSettings settings) {
        return ResponseEntity.ok(ApiResponse.ok("Settings updated", tenantService.updateTenantSettings(id, settings)));
    }
}
`);

console.log('M1 Tenant package generated.');
