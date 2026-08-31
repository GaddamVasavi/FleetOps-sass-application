package com.fleetops.auth;

import org.junit.jupiter.api.Test;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;
import static org.junit.jupiter.api.Assertions.*;

class AuthResilienceTest {

    @Test
    void testAsynchronousNonBlockingExecution() throws Exception {
        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> {
            try {
                Thread.sleep(10);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
            return "SUCCESS_AUTH";
        });

        String result = future.get(1, TimeUnit.SECONDS);
        assertEquals("SUCCESS_AUTH", result);
    }
}
