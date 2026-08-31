package com.fleetops.fleets.kafka;

import com.fleetops.fleets.event.FleetsEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

@Component
public class FleetsProducer {
    private static final Logger log = LoggerFactory.getLogger(FleetsProducer.class);
    private static final String TOPIC_NAME = "fleetops.fleets.events";

    private final KafkaTemplate<String, Object> kafkaTemplate;

    public FleetsProducer(KafkaTemplate<String, Object> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publishEvent(FleetsEvent event) {
        try {
            log.info("Publishing {} event to topic {}: ID={}", event.getEventType(), TOPIC_NAME, event.getEventId());
            kafkaTemplate.send(TOPIC_NAME, event.getTenantId().toString(), event);
        } catch (Exception ex) {
            log.warn("Kafka broker unavailable or publishing skipped in dev mode: {}", ex.getMessage());
        }
    }
}
