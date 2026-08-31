package com.fleetops.routes;
import com.fleetops.common.Exceptions;
import com.fleetops.tenant.TenantContext;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.Comparator;
import java.util.UUID;

@Service
@Transactional
public class RouteServiceImpl implements RouteService {
    private final RouteRepository routeRepository;
    public RouteServiceImpl(RouteRepository routeRepository) { this.routeRepository = routeRepository; }

    @Override
    public Route createRoute(Route route) {
        UUID tenantId = TenantContext.getTenantId();
        if (tenantId != null) {
            route.setTenantId(tenantId);
            if (route.getStops() != null) {
                route.getStops().forEach(s -> {
                    s.setTenantId(tenantId);
                    s.setRoute(route);
                });
            }
        }
        if (route.getTotalDistanceKm() == 0 && route.getStops() != null && !route.getStops().isEmpty()) {
            route.setTotalDistanceKm(calculateRouteDistance(route));
            route.setEstimatedDurationMinutes((int) (route.getTotalDistanceKm() * 1.3) + route.getStops().size() * 15);
        }
        return routeRepository.save(route);
    }

    @Override
    @Transactional(readOnly = true)
    public Route getRouteById(UUID id) {
        return routeRepository.findById(id)
                .orElseThrow(() -> new Exceptions.ResourceNotFoundException("Route not found with ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Route> getRoutesByTenant(UUID tenantId, Pageable pageable) {
        return routeRepository.findAllByTenantId(tenantId, pageable);
    }

    @Override
    public Route optimizeRoute(UUID id) {
        Route route = getRouteById(id);
        if (route.getStops() != null && route.getStops().size() > 1) {
            route.getStops().sort(Comparator.comparingDouble(s ->
                Math.hypot(s.getLatitude() - route.getOriginLatitude(), s.getLongitude() - route.getOriginLongitude())
            ));
            for (int i = 0; i < route.getStops().size(); i++) {
                route.getStops().get(i).setStopSequence(i + 1);
            }
            route.setOptimized(true);
            route.setTotalDistanceKm(calculateRouteDistance(route));
            route.setEstimatedDurationMinutes((int) (route.getTotalDistanceKm() * 1.2) + route.getStops().size() * 12);
        }
        return routeRepository.save(route);
    }

    private double calculateRouteDistance(Route route) {
        double dist = 0;
        double currLat = route.getOriginLatitude();
        double currLon = route.getOriginLongitude();
        if (route.getStops() != null) {
            for (RouteStop stop : route.getStops()) {
                dist += haversine(currLat, currLon, stop.getLatitude(), stop.getLongitude());
                currLat = stop.getLatitude();
                currLon = stop.getLongitude();
            }
        }
        dist += haversine(currLat, currLon, route.getDestinationLatitude(), route.getDestinationLongitude());
        return Math.round(dist * 100.0) / 100.0;
    }

    private double haversine(double lat1, double lon1, double lat2, double lon2) {
        final int R = 6371; // Earth radius in km
        double latDistance = Math.toRadians(lat2 - lat1);
        double lonDistance = Math.toRadians(lon2 - lon1);
        double a = Math.sin(latDistance / 2) * Math.sin(latDistance / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(lonDistance / 2) * Math.sin(lonDistance / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
}
