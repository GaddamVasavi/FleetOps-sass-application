package com.fleetops.fleets;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@Transactional
public class FleetServiceImpl implements FleetService {
    private final FleetRepository fleetRepository;
    public FleetServiceImpl(FleetRepository fleetRepository) { this.fleetRepository = fleetRepository; }

    @Override
    public Fleet createFleet(Fleet fleet) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) fleet.setTenantId(tenantId);
        if (fleetRepository.existsByTenantIdAndCode(fleet.getTenantId(), fleet.getCode())) {
            throw new Exceptions.ConflictException("Fleet with code " + fleet.getCode() + " already exists");
        }
        return fleetRepository.save(fleet);
    }

    @Override
    @Transactional(readOnly = true)
    public Fleet getFleetById(UUID id) {
        return fleetRepository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Fleet not found with ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Fleet> getFleetsByTenant(UUID tenantId, Pageable pageable) {
        return fleetRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public Fleet updateFleet(UUID id, Fleet updated) {
        Fleet existing = getFleetById(id);
        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());
        existing.setFleetType(updated.getFleetType());
        existing.setStatus(updated.getStatus());
        existing.setManagerUserId(updated.getManagerUserId());
        existing.setOperatingRegion(updated.getOperatingRegion());
        existing.setColorCode(updated.getColorCode());
        return fleetRepository.save(existing);
    }

    @Override
    public void deleteFleet(UUID id) {
        Fleet fleet = getFleetById(id);
        fleet.setDeleted(true);
        fleetRepository.save(fleet);
    }
}
