package com.fleetops.notifications.query;

import com.fleetops.notifications.criteria.NotificationsCriteria;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;
import java.util.ArrayList;
import java.util.List;

public class NotificationsQuerySpec {

    public static <T> Specification<T> buildSpecification(NotificationsCriteria criteria) {
        return (root, query, cb) -> {
            if (criteria == null) return cb.conjunction();
            List<Predicate> predicates = new ArrayList<>();

            if (criteria.getTenantId() != null) {
                predicates.add(cb.equal(root.get("tenantId"), criteria.getTenantId()));
            }
            if (criteria.getStatus() != null && !criteria.getStatus().isBlank()) {
                predicates.add(cb.equal(root.get("status"), criteria.getStatus()));
            }
            if (criteria.getSearchKeyword() != null && !criteria.getSearchKeyword().isBlank()) {
                String pattern = "%" + criteria.getSearchKeyword().toLowerCase().trim() + "%";
                predicates.add(cb.like(cb.lower(root.get("name")), pattern));
            }
            if (criteria.getCreatedAfter() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("createdAt"), criteria.getCreatedAfter()));
            }
            if (criteria.getCreatedBefore() != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("createdAt"), criteria.getCreatedBefore()));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
}
