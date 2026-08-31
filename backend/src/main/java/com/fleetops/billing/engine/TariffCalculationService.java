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
