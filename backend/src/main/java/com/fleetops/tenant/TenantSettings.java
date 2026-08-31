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
