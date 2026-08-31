package com.fleetops.tracking.engine;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class GeofenceMathService {

    public static class Point {
        public double lat;
        public double lng;
        public Point(double lat, double lng) { this.lat = lat; this.lng = lng; }
    }

    public boolean isPointInCircle(double pointLat, double pointLng, double centerLat, double centerLng, double radiusMeters) {
        double distance = haversineMeters(pointLat, pointLng, centerLat, centerLng);
        return distance <= radiusMeters;
    }

    /**
     * Ray-Casting Algorithm for Polygon Geofence boundary collision detection.
     */
    public boolean isPointInPolygon(double pointLat, double pointLng, List<Point> polygon) {
        if (polygon == null || polygon.size() < 3) return false;
        boolean inside = false;
        int j = polygon.size() - 1;

        for (int i = 0; i < polygon.size(); i++) {
            if ((polygon.get(i).lat > pointLat) != (polygon.get(j).lat > pointLat) &&
                (pointLng < (polygon.get(j).lng - polygon.get(i).lng) * (pointLat - polygon.get(i).lat) /
                 (polygon.get(j).lat - polygon.get(i).lat) + polygon.get(i).lng)) {
                inside = !inside;
            }
            j = i;
        }
        return inside;
    }

    public double haversineMeters(double lat1, double lon1, double lat2, double lon2) {
        final int R = 6371000;
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }
}
