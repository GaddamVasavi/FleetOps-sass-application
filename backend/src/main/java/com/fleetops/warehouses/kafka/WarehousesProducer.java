package com.fleetops.warehouses.kafka;

import com.fleetops.warehouses.event.WarehousesEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

@Component
public class WarehousesProducer {
    private static final Logger log = LoggerFactory.getLogger(WarehousesProducer.class);
    private static final String TOPIC_NAME = "fleetops.warehouses.events";

    private final KafkaTemplate<String, Object> kafkaTemplate;

    public WarehousesProducer(KafkaTemplate<String, Object> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publishEvent(WarehousesEvent event) {
        try {
            log.info("Publishing {} event to topic {}: ID={}", event.getEventType(), TOPIC_NAME, event.getEventId());
            kafkaTemplate.send(TOPIC_NAME, event.getTenantId().toString(), event);
        } catch (Exception ex) {
            log.warn("Kafka broker unavailable or publishing skipped in dev mode: {}", ex.getMessage());
        }
    }
}
