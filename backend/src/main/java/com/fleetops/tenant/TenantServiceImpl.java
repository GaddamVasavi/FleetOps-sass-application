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
