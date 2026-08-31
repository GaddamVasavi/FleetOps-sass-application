package com.fleetops.routes;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

public interface RouteService {
    Route createRoute(Route route);
    Route getRouteById(UUID id);
    Page<Route> getRoutesByTenant(UUID tenantId, Pageable pageable);
    Route optimizeRoute(UUID id);
}
