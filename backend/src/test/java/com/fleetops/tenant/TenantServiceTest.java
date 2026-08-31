package com.fleetops.tenant;

import com.fleetops.common.Exceptions;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class TenantServiceTest {

    @Mock private TenantRepository tenantRepository;
    @Mock private TenantSettingsRepository settingsRepository;

    @InjectMocks
    private TenantServiceImpl tenantService;

    private Tenant tenant;
    private UUID tenantId;

    @BeforeEach
    void setUp() {
        tenantId = UUID.randomUUID();
        tenant = new Tenant();
        tenant.setId(tenantId);
        tenant.setName("Fast Freight Corp");
        tenant.setSlug("fast-freight");
        tenant.setBillingEmail("billing@fastfreight.com");
    }

    @Test
    void testRegisterTenant_Success() {
        when(tenantRepository.existsBySlug("fast-freight")).thenReturn(false);
        when(tenantRepository.save(any(Tenant.class))).thenReturn(tenant);
        when(settingsRepository.save(any(TenantSettings.class))).thenReturn(new TenantSettings());

        Tenant result = tenantService.registerTenant(tenant);

        assertNotNull(result);
        assertEquals("fast-freight", result.getSlug());
        assertEquals(TenantStatus.TRIAL, result.getStatus());
        verify(tenantRepository, times(1)).save(any(Tenant.class));
        verify(settingsRepository, times(1)).save(any(TenantSettings.class));
    }

    @Test
    void testRegisterTenant_DuplicateSlug_ThrowsConflict() {
        when(tenantRepository.existsBySlug("fast-freight")).thenReturn(true);

        assertThrows(Exceptions.ConflictException.class, () -> tenantService.registerTenant(tenant));
        verify(tenantRepository, never()).save(any(Tenant.class));
    }

    @Test
    void testGetTenantById_Success() {
        when(tenantRepository.findById(tenantId)).thenReturn(Optional.of(tenant));

        Tenant result = tenantService.getTenantById(tenantId);
        assertNotNull(result);
        assertEquals(tenantId, result.getId());
    }

    @Test
    void testGetTenantById_NotFound_ThrowsException() {
        when(tenantRepository.findById(tenantId)).thenReturn(Optional.empty());

        assertThrows(Exceptions.ResourceNotFoundException.class, () -> tenantService.getTenantById(tenantId));
    }
}
