package com.fleetops.compliance;
import com.fleetops.common.ApiResponse;
import com.fleetops.common.PagedResponse;
import com.fleetops.tenant.TenantContext;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/compliance")
public class ComplianceController {
    private final ComplianceService complianceService;
    public ComplianceController(ComplianceService complianceService) { this.complianceService = complianceService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<ComplianceRecord>>> getRecords(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(complianceService.getRecords(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ComplianceRecord>> create(@Valid @RequestBody ComplianceRecord record) {
        return new ResponseEntity<>(ApiResponse.created("Compliance record filed", complianceService.createRecord(record)), HttpStatus.CREATED);
    }

    @GetMapping("/expiring")
    public ResponseEntity<ApiResponse<List<ComplianceRecord>>> getExpiring(@RequestParam(defaultValue = "30") int days) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(complianceService.getExpiringRecords(tenantId, days)));
    }
}
