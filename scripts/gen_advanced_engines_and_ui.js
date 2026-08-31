const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

// 1. ADVANCED BUSINESS ENGINES
write('backend/src/main/java/com/fleetops/routes/engine/RouteTspOptimizerService.java', `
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
`);

write('backend/src/main/java/com/fleetops/tracking/engine/GeofenceMathService.java', `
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
`);

write('backend/src/main/java/com/fleetops/billing/engine/TariffCalculationService.java', `
package com.fleetops.billing.engine;

import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.math.RoundingMode;

@Service
public class TariffCalculationService {

    public static class TariffRate {
        public BigDecimal baseRate = new BigDecimal("50.00");
        public BigDecimal perKmRate = new BigDecimal("1.85");
        public BigDecimal perKgRate = new BigDecimal("0.12");
        public BigDecimal fuelSurchargePct = new BigDecimal("0.08"); // 8%
        public BigDecimal taxRatePct = new BigDecimal("0.07"); // 7%
    }

    public BigDecimal calculateFreightCharge(double distanceKm, double weightKg, TariffRate rate) {
        if (rate == null) rate = new TariffRate();

        BigDecimal distanceCost = rate.perKmRate.multiply(BigDecimal.valueOf(distanceKm));
        BigDecimal weightCost = rate.perKgRate.multiply(BigDecimal.valueOf(weightKg));
        BigDecimal subtotal = rate.baseRate.add(distanceCost).add(weightCost);

        BigDecimal fuelSurcharge = subtotal.multiply(rate.fuelSurchargePct);
        BigDecimal subtotalWithFuel = subtotal.add(fuelSurcharge);
        BigDecimal tax = subtotalWithFuel.multiply(rate.taxRatePct);

        return subtotalWithFuel.add(tax).setScale(2, RoundingMode.HALF_UP);
    }
}
`);

write('backend/src/main/java/com/fleetops/drivers/engine/DriverSafetyScoringService.java', `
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
`);

// 2. ADVANCED FRONTEND UI COMPONENTS
write('frontend/src/components/ui/DataTable.tsx', `
import React, { useState } from 'react';
import { clsx } from 'clsx';
import { ChevronLeft, ChevronRight, Search, Filter } from 'lucide-react';
import { Button } from './Button';

export interface Column<T> {
  header: string;
  accessor: keyof T | ((row: T) => React.ReactNode);
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  searchPlaceholder?: string;
  onRowClick?: (row: T) => void;
  isLoading?: boolean;
}

export function DataTable<T extends { id?: string | number }>({
  columns,
  data,
  searchPlaceholder = 'Search records...',
  onRowClick,
  isLoading,
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const filteredData = data.filter((item) => {
    if (!searchTerm) return true;
    return Object.values(item).some((val) =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const totalPages = Math.ceil(filteredData.length / pageSize) || 1;
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="relative w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder={searchPlaceholder}
            className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200/80 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
            <tr>
              {columns.map((col, idx) => (
                <th key={idx} className={clsx('px-4 py-3 font-semibold', col.className)}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-8 text-center text-xs text-slate-400">
                  No records found matching criteria.
                </td>
              </tr>
            ) : (
              paginatedData.map((row, rowIdx) => (
                <tr
                  key={row.id || rowIdx}
                  onClick={() => onRowClick && onRowClick(row)}
                  className={clsx(
                    'transition-colors',
                    onRowClick ? 'cursor-pointer hover:bg-slate-50/80' : 'hover:bg-slate-50/40'
                  )}
                >
                  {columns.map((col, colIdx) => (
                    <td key={colIdx} className="px-4 py-3 text-slate-700">
                      {typeof col.accessor === 'function'
                        ? col.accessor(row)
                        : (row[col.accessor] as React.ReactNode)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>
            Showing {Math.min(filteredData.length, (currentPage - 1) * pageSize + 1)} to{' '}
            {Math.min(filteredData.length, currentPage * pageSize)} of {filteredData.length} records
          </span>
          <div className="flex items-center gap-1">
            <Button
              size="sm"
              variant="outline"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </Button>
            <span className="px-2 font-medium">
              {currentPage} / {totalPages}
            </span>
            <Button
              size="sm"
              variant="outline"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
`);

write('frontend/src/components/ui/TimelineStepper.tsx', `
import React from 'react';
import { clsx } from 'clsx';
import { Check } from 'lucide-react';

export interface Step {
  title: string;
  subtitle?: string;
  date?: string;
  completed: boolean;
  current?: boolean;
}

interface TimelineStepperProps {
  steps: Step[];
}

export const TimelineStepper: React.FC<TimelineStepperProps> = ({ steps }) => {
  return (
    <div className="space-y-4">
      {steps.map((step, idx) => (
        <div key={idx} className="flex items-start gap-3 relative">
          {idx < steps.length - 1 && (
            <div
              className={clsx(
                'absolute left-3 top-6 bottom-0 w-0.5 -ml-px',
                step.completed ? 'bg-blue-600' : 'bg-slate-200'
              )}
            />
          )}
          <div
            className={clsx(
              'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 z-10',
              step.completed
                ? 'bg-blue-600 text-white'
                : step.current
                ? 'bg-blue-100 text-blue-700 ring-2 ring-blue-500'
                : 'bg-slate-100 text-slate-400'
            )}
          >
            {step.completed ? <Check className="w-3.5 h-3.5" /> : idx + 1}
          </div>
          <div className="flex-1 pt-0.5">
            <div className="flex items-center justify-between">
              <h5 className="font-semibold text-xs text-slate-800">{step.title}</h5>
              {step.date && <span className="text-[10px] text-slate-400">{step.date}</span>}
            </div>
            {step.subtitle && <p className="text-xs text-slate-500 mt-0.5">{step.subtitle}</p>}
          </div>
        </div>
      ))}
    </div>
  );
};
`);

console.log('Advanced engines and UI components generated.');
