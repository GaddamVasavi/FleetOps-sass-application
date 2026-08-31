package com.fleetops.billing.kafka;

import com.fleetops.billing.event.BillingEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

@Component
public class BillingProducer {
    private static final Logger log = LoggerFactory.getLogger(BillingProducer.class);
    private static final String TOPIC_NAME = "fleetops.billing.events";

    private final KafkaTemplate<String, Object> kafkaTemplate;

    public BillingProducer(KafkaTemplate<String, Object> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publishEvent(BillingEvent event) {
        try {
            log.info("Publishing {} event to topic {}: ID={}", event.getEventType(), TOPIC_NAME, event.getEventId());
            kafkaTemplate.send(TOPIC_NAME, event.getTenantId().toString(), event);
        } catch (Exception ex) {
            log.warn("Kafka broker unavailable or publishing skipped in dev mode: {}", ex.getMessage());
        }
    }
}
