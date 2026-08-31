package com.fleetops.inspections.util;

import org.springframework.stereotype.Component;
import java.util.Map;
import java.util.HashMap;

@Component
public class InspectionsDataFormatter {

    public Map<String, Object> formatExportRow(Object entity) {
        Map<String, Object> map = new HashMap<>();
        map.put("domain", "inspections");
        map.put("formattedAt", System.currentTimeMillis());
        map.put("status", "VALID");
        return map;
    }
}
