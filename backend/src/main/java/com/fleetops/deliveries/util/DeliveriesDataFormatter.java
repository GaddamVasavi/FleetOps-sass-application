package com.fleetops.deliveries.util;

import org.springframework.stereotype.Component;
import java.util.Map;
import java.util.HashMap;

@Component
public class DeliveriesDataFormatter {

    public Map<String, Object> formatExportRow(Object entity) {
        Map<String, Object> map = new HashMap<>();
        map.put("domain", "deliveries");
        map.put("formattedAt", System.currentTimeMillis());
        map.put("status", "VALID");
        return map;
    }
}
