package com.fleetops.users;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface UserService {
    User createUser(User user);
    User getUserById(UUID id);
    Page<User> getUsersByTenant(UUID tenantId, Pageable pageable);
    User updateUser(UUID id, User user);
    void deleteUser(UUID id);
    User updateStatus(UUID id, UserStatus status);
}
