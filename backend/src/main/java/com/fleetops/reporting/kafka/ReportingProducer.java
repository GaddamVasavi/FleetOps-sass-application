package com.fleetops.reporting.kafka;

import com.fleetops.reporting.event.ReportingEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

@Component
public class ReportingProducer {
    private static final Logger log = LoggerFactory.getLogger(ReportingProducer.class);
    private static final String TOPIC_NAME = "fleetops.reporting.events";

    private final KafkaTemplate<String, Object> kafkaTemplate;

    public ReportingProducer(KafkaTemplate<String, Object> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publishEvent(ReportingEvent event) {
        try {
            log.info("Publishing {} event to topic {}: ID={}", event.getEventType(), TOPIC_NAME, event.getEventId());
            kafkaTemplate.send(TOPIC_NAME, event.getTenantId().toString(), event);
        } catch (Exception ex) {
            log.warn("Kafka broker unavailable or publishing skipped in dev mode: {}", ex.getMessage());
        }
    }
}
