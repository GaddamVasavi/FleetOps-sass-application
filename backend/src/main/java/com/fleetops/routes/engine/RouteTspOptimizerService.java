package com.fleetops.routes.engine;

import com.fleetops.routes.RouteStop;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Traveling Salesperson Problem (TSP) 2-opt Heuristic Route Optimizer for multi-stop freight deliveries.
 */
@Service
public class RouteTspOptimizerService {

    public List<RouteStop> optimizeStopSequence(double originLat, double originLon, List<RouteStop> stops) {
        if (stops == null || stops.size() <= 2) {
            return stops;
        }

        List<RouteStop> tour = new ArrayList<>(stops);
        boolean improved = true;
        int maxIterations = 50;
        int iteration = 0;

        while (improved && iteration < maxIterations) {
            improved = false;
            iteration++;
            double bestDistance = computeTourDistance(originLat, originLon, tour);

            for (int i = 0; i < tour.size() - 1; i++) {
                for (int k = i + 1; k < tour.size(); k++) {
                    List<RouteStop> newTour = twoOptSwap(tour, i, k);
                    double newDistance = computeTourDistance(originLat, originLon, newTour);

                    if (newDistance < bestDistance) {
                        tour = newTour;
                        bestDistance = newDistance;
                        improved = true;
                        break;
                    }
                }
                if (improved) break;
            }
        }

        // Reassign clean stop sequences
        for (int i = 0; i < tour.size(); i++) {
            tour.get(i).setStopSequence(i + 1);
        }
        return tour;
    }

    private List<RouteStop> twoOptSwap(List<RouteStop> tour, int i, int k) {
        List<RouteStop> newTour = new ArrayList<>(tour.size());
        // 1. take route[0] to route[i-1]
        for (int c = 0; c < i; c++) {
            newTour.add(tour.get(c));
        }
        // 2. take route[i] to route[k] and add them in reverse order
        for (int c = k; c >= i; c--) {
            newTour.add(tour.get(c));
        }
        // 3. take route[k+1] to end
        for (int c = k + 1; c < tour.size(); c++) {
            newTour.add(tour.get(c));
        }
        return newTour;
    }

    private double computeTourDistance(double originLat, double originLon, List<RouteStop> tour) {
        double dist = 0;
        double curLat = originLat;
        double curLon = originLon;

        for (RouteStop stop : tour) {
            dist += haversine(curLat, curLon, stop.getLatitude(), stop.getLongitude());
            curLat = stop.getLatitude();
            curLon = stop.getLongitude();
        }
        return dist;
    }

    private double haversine(double lat1, double lon1, double lat2, double lon2) {
        final int R = 6371;
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }
}
