package com.fleetops.customers;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, UUID> {
    Page<Customer> findAllByTenantId(UUID tenantId, Pageable pageable);
    Optional<Customer> findByTenantIdAndAccountNumber(UUID tenantId, String accountNumber);
    boolean existsByTenantIdAndAccountNumber(UUID tenantId, String accountNumber);
}
