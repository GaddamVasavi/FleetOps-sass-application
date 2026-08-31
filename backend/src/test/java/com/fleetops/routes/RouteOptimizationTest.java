package com.fleetops.routes;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.ArrayList;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class RouteOptimizationTest {

    @Mock private RouteRepository routeRepository;

    @InjectMocks
    private RouteServiceImpl routeService;

    @Test
    void testOptimizeRoute_ReordersStopsAndCalculatesDistance() {
        UUID routeId = UUID.randomUUID();
        Route route = new Route();
        route.setId(routeId);
        route.setOriginLatitude(40.7128); // NYC
        route.setOriginLongitude(-74.0060);
        route.setDestinationLatitude(39.9526); // Philly
        route.setDestinationLongitude(-75.1652);

        RouteStop stopFar = new RouteStop();
        stopFar.setLocationName("Far Point");
        stopFar.setLatitude(39.99);
        stopFar.setLongitude(-75.10);
        stopFar.setStopSequence(1);

        RouteStop stopClose = new RouteStop();
        stopClose.setLocationName("Close Point");
        stopClose.setLatitude(40.60);
        stopClose.setLongitude(-74.10);
        stopClose.setStopSequence(2);

        route.setStops(new ArrayList<>(java.util.List.of(stopFar, stopClose)));

        when(routeRepository.findById(routeId)).thenReturn(Optional.of(route));
        when(routeRepository.save(any(Route.class))).thenAnswer(i -> i.getArguments()[0]);

        Route optimized = routeService.optimizeRoute(routeId);

        assertNotNull(optimized);
        assertTrue(optimized.isOptimized());
        assertTrue(optimized.getTotalDistanceKm() > 0);
        // The closer stop should now be sequence 1
        assertEquals("Close Point", optimized.getStops().get(0).getLocationName());
        assertEquals(1, optimized.getStops().get(0).getStopSequence());
    }
}
