package com.fleetops.users;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@Transactional
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public User createUser(User user) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) user.setTenantId(tenantId);
        if (userRepository.existsByTenantIdAndEmail(user.getTenantId(), user.getEmail())) {
            throw new Exceptions.ConflictException("Email already exists in organization");
        }
        if (user.getPasswordHash() != null && !user.getPasswordHash().startsWith("$2a$")) {
            user.setPasswordHash(passwordEncoder.encode(user.getPasswordHash()));
        }
        return userRepository.save(user);
    }

    @Override
    @Transactional(readOnly = true)
    public User getUserById(UUID id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("User not found with id: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<User> getUsersByTenant(UUID tenantId, Pageable pageable) {
        return userRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public User updateUser(UUID id, User updated) {
        User existing = getUserById(id);
        existing.setFirstName(updated.getFirstName());
        existing.setLastName(updated.getLastName());
        existing.setPhoneNumber(updated.getPhoneNumber());
        existing.setAvatarUrl(updated.getAvatarUrl());
        existing.setDepartmentId(updated.getDepartmentId());
        existing.setTeamId(updated.getTeamId());
        return userRepository.save(existing);
    }

    @Override
    public void deleteUser(UUID id) {
        User user = getUserById(id);
        user.setDeleted(true);
        userRepository.save(user);
    }

    @Override
    public User updateStatus(UUID id, UserStatus status) {
        User user = getUserById(id);
        user.setStatus(status);
        return userRepository.save(user);
    }
}
