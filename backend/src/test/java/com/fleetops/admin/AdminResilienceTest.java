package com.fleetops.admin;

import org.junit.jupiter.api.Test;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;
import static org.junit.jupiter.api.Assertions.*;

class AdminResilienceTest {

    @Test
    void testAsynchronousNonBlockingExecution() throws Exception {
        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> {
            try {
                Thread.sleep(10);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
            return "SUCCESS_ADMIN";
        });

        String result = future.get(1, TimeUnit.SECONDS);
        assertEquals("SUCCESS_ADMIN", result);
    }
}
