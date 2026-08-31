package com.fleetops.users;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {
    Optional<User> findByEmail(String email);
    Optional<User> findByUsername(String username);
    Optional<User> findByTenantIdAndEmail(UUID tenantId, String email);
    Optional<User> findByTenantIdAndUsername(UUID tenantId, String username);
    Page<User> findAllByTenantId(UUID tenantId, Pageable pageable);
    boolean existsByTenantIdAndEmail(UUID tenantId, String email);
    boolean existsByTenantIdAndUsername(UUID tenantId, String username);
}
