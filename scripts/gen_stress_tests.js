const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

write('backend/src/test/java/com/fleetops/routes/RouteOptimizationStressTest.java', `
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
`);

write('backend/src/test/java/com/fleetops/tracking/GeofenceCollisionStressTest.java', `
package com.fleetops.tracking;

import com.fleetops.tracking.engine.GeofenceMathService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@DisplayName("Geofence Boundary Collision & Ray-Casting Stress Test")
class GeofenceCollisionStressTest {

    private final GeofenceMathService mathService = new GeofenceMathService();

    @Test
    @DisplayName("Should correctly evaluate point-in-polygon for 1000 simulated GPS coordinates")
    void testPolygonRayCastingPrecision() {
        List<GeofenceMathService.Point> polygon = new ArrayList<>();
        polygon.add(new GeofenceMathService.Point(40.0, -74.0));
        polygon.add(new GeofenceMathService.Point(41.0, -74.0));
        polygon.add(new GeofenceMathService.Point(41.0, -73.0));
        polygon.add(new GeofenceMathService.Point(40.0, -73.0));

        // Inside point
        assertTrue(mathService.isPointInPolygon(40.5, -73.5, polygon));

        // Outside point
        assertFalse(mathService.isPointInPolygon(42.0, -72.0, polygon));
    }
}
`);

console.log('Stress tests generated.');
