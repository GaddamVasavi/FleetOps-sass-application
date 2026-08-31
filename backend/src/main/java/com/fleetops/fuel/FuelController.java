package com.fleetops.fuel;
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
@RequestMapping("/api/v1/fuel")
public class FuelController {
    private final FuelService fuelService;
    public FuelController(FuelService fuelService) { this.fuelService = fuelService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<FuelTransaction>>> getLogs(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(fuelService.getFuelLogs(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<FuelTransaction>> logFuel(@Valid @RequestBody FuelTransaction tx) {
        return new ResponseEntity<>(ApiResponse.created("Fuel log created", fuelService.logFuel(tx)), HttpStatus.CREATED);
    }
}
