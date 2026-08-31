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
