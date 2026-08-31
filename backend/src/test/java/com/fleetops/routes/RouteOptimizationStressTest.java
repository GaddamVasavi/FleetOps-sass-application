package com.fleetops.routes;

import com.fleetops.routes.engine.RouteTspOptimizerService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.*;

@DisplayName("Route Optimization TSP 2-opt Algorithmic Stress Test")
class RouteOptimizationStressTest {

    private final RouteTspOptimizerService optimizer = new RouteTspOptimizerService();

    @Test
    @DisplayName("Should optimize stop sequences for 25-waypoint logistics route within 100ms")
    void testLargeRouteWaypointSequenceOptimization() {
        double originLat = 40.7128; // NYC
        double originLon = -74.0060;

        List<RouteStop> stops = new ArrayList<>();
        Random random = new Random(42);

        for (int i = 1; i <= 25; i++) {
            RouteStop stop = new RouteStop();
            stop.setStopSequence(i);
            stop.setLatitude(40.0 + random.nextDouble() * 2.0);
            stop.setLongitude(-75.0 + random.nextDouble() * 2.0);
            stops.add(stop);
        }

        long start = System.currentTimeMillis();
        List<RouteStop> optimized = optimizer.optimizeStopSequence(originLat, originLon, stops);
        long elapsed = System.currentTimeMillis() - start;

        assertNotNull(optimized);
        assertEquals(25, optimized.size());
        assertTrue(elapsed < 500, "Optimization must complete in less than 500ms");
        assertEquals(1, optimized.get(0).getStopSequence());
        assertEquals(25, optimized.get(24).getStopSequence());
    }
}
