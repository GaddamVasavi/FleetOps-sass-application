package com.fleetops.trips;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface TripRepository extends JpaRepository<Trip, UUID> {
    Page<Trip> findAllByTenantId(UUID tenantId, Pageable pageable);
    Optional<Trip> findByTenantIdAndTripNumber(UUID tenantId, String tripNumber);
    long countByTenantIdAndStatus(UUID tenantId, TripStatus status);
}
