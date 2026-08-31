package com.fleetops.notifications;
import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/notifications")
public class NotificationController {
    private final NotificationRepository repository;
    public NotificationController(NotificationRepository repository) { this.repository = repository; }

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<PagedResponse<Notification>>> getUserNotifications(@PathVariable UUID userId, Pageable pageable) {
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(repository.findAllByRecipientUserIdOrderByCreatedAtDesc(userId, pageable))));
    }
}
