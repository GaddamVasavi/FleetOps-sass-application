package com.fleetops.assignments;
import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import com.fleetops.tenant.TenantContext;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/assignments")
public class AssignmentController {
    private final AssignmentService assignmentService;
    public AssignmentController(AssignmentService assignmentService) { this.assignmentService = assignmentService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<VehicleAssignment>>> getAssignments(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(assignmentService.getAssignmentsByTenant(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<VehicleAssignment>> createAssignment(@Valid @RequestBody VehicleAssignment assignment) {
        return new ResponseEntity<>(ApiResponse.created("Assignment created", assignmentService.createAssignment(assignment)), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<VehicleAssignment>> getAssignment(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(assignmentService.getAssignmentById(id)));
    }

    @PostMapping("/{id}/end")
    public ResponseEntity<ApiResponse<VehicleAssignment>> endAssignment(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok("Assignment completed", assignmentService.endAssignment(id)));
    }
}
