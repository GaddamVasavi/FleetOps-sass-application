package com.fleetops.routes;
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
@RequestMapping("/api/v1/routes")
public class RouteController {
    private final RouteService routeService;
    public RouteController(RouteService routeService) { this.routeService = routeService; }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<Route>>> getRoutes(Pageable pageable) {
        UUID tenantId = TenantContext.getTenantId();
        return ResponseEntity.ok(ApiResponse.ok(PagedResponse.of(routeService.getRoutesByTenant(tenantId, pageable))));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Route>> createRoute(@Valid @RequestBody Route route) {
        return new ResponseEntity<>(ApiResponse.created("Route created", routeService.createRoute(route)), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Route>> getRoute(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(routeService.getRouteById(id)));
    }

    @PostMapping("/{id}/optimize")
    public ResponseEntity<ApiResponse<Route>> optimizeRoute(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok("Route optimized successfully", routeService.optimizeRoute(id)));
    }
}
