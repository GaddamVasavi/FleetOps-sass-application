package com.fleetops.notifications.specification;

import org.springframework.data.jpa.domain.Specification;
import java.util.UUID;

public class NotificationsSpecification {

    public static <T> Specification<T> byTenant(UUID tenantId) {
        return (root, query, cb) -> tenantId == null ? cb.conjunction() : cb.equal(root.get("tenantId"), tenantId);
    }

    public static <T> Specification<T> byStatus(String status) {
        return (root, query, cb) -> status == null || status.isBlank() ? cb.conjunction() : cb.equal(root.get("status"), status);
    }

    public static <T> Specification<T> notDeleted() {
        return (root, query, cb) -> cb.equal(root.get("deleted"), false);
    }

    public static <T> Specification<T> searchByName(String keyword) {
        return (root, query, cb) -> {
            if (keyword == null || keyword.isBlank()) return cb.conjunction();
            String likePattern = "%" + keyword.toLowerCase().trim() + "%";
            return cb.like(cb.lower(root.get("name")), likePattern);
        };
    }
}
