package com.fleetops.vehicles.kafka;

import com.fleetops.vehicles.event.VehiclesEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

@Component
public class VehiclesProducer {
    private static final Logger log = LoggerFactory.getLogger(VehiclesProducer.class);
    private static final String TOPIC_NAME = "fleetops.vehicles.events";

    private final KafkaTemplate<String, Object> kafkaTemplate;

    public VehiclesProducer(KafkaTemplate<String, Object> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publishEvent(VehiclesEvent event) {
        try {
            log.info("Publishing {} event to topic {}: ID={}", event.getEventType(), TOPIC_NAME, event.getEventId());
            kafkaTemplate.send(TOPIC_NAME, event.getTenantId().toString(), event);
        } catch (Exception ex) {
            log.warn("Kafka broker unavailable or publishing skipped in dev mode: {}", ex.getMessage());
        }
    }
}
