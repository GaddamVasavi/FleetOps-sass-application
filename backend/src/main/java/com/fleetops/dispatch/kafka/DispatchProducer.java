package com.fleetops.dispatch.kafka;

import com.fleetops.dispatch.event.DispatchEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

@Component
public class DispatchProducer {
    private static final Logger log = LoggerFactory.getLogger(DispatchProducer.class);
    private static final String TOPIC_NAME = "fleetops.dispatch.events";

    private final KafkaTemplate<String, Object> kafkaTemplate;

    public DispatchProducer(KafkaTemplate<String, Object> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publishEvent(DispatchEvent event) {
        try {
            log.info("Publishing {} event to topic {}: ID={}", event.getEventType(), TOPIC_NAME, event.getEventId());
            kafkaTemplate.send(TOPIC_NAME, event.getTenantId().toString(), event);
        } catch (Exception ex) {
            log.warn("Kafka broker unavailable or publishing skipped in dev mode: {}", ex.getMessage());
        }
    }
}
