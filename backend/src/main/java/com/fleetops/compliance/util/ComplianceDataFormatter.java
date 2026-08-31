package com.fleetops.compliance.util;

import org.springframework.stereotype.Component;
import java.util.Map;
import java.util.HashMap;

@Component
public class ComplianceDataFormatter {

    public Map<String, Object> formatExportRow(Object entity) {
        Map<String, Object> map = new HashMap<>();
        map.put("domain", "compliance");
        map.put("formattedAt", System.currentTimeMillis());
        map.put("status", "VALID");
        return map;
    }
}
