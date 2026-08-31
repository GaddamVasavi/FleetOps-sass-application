package com.fleetops.incidents;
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
@RequestMapping("/api/v1/incidents")
public class IncidentController {
    private final IncidentService incidentService;
    public IncidentController(IncidentService incidentService) { this.incidentService = incidentService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<Incident>>> getIncidents(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(incidentService.getIncidents(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Incident>> report(@Valid @RequestBody Incident incident) {
        return new ResponseEntity<>(ApiResponse.created("Incident reported", incidentService.reportIncident(incident)), HttpStatus.CREATED);
    }
}
