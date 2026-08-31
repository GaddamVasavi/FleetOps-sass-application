package com.fleetops.drivers.engine;

import org.springframework.stereotype.Service;

@Service
public class DriverSafetyScoringService {

    public int calculateSafetyScore(int baseScore, int harshBrakingCount, int speedingEventsCount, int idleAlertsCount, int completedTrips) {
        int penalty = (harshBrakingCount * 2) + (speedingEventsCount * 5) + (idleAlertsCount * 1);
        int bonus = Math.min(10, completedTrips / 20); // 1 point per 20 safe trips up to 10
        int finalScore = baseScore - penalty + bonus;

        return Math.max(0, Math.min(100, finalScore));
    }
}
