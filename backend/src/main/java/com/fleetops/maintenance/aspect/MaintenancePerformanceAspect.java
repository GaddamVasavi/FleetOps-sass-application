package com.fleetops.maintenance.aspect;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class MaintenancePerformanceAspect {
    private static final Logger log = LoggerFactory.getLogger(MaintenancePerformanceAspect.class);

    @Around("execution(* com.fleetops.maintenance..*(..))")
    public Object profileMethodExecution(ProceedingJoinPoint joinPoint) throws Throwable {
        long start = System.currentTimeMillis();
        try {
            return joinPoint.proceed();
        } finally {
            long executionTime = System.currentTimeMillis() - start;
            if (executionTime > 500) {
                log.warn("[SLA-ALERT] Method {}.{} took {}ms to execute in domain {}",
                        joinPoint.getSignature().getDeclaringTypeName(),
                        joinPoint.getSignature().getName(),
                        executionTime,
                        "maintenance");
            }
        }
    }
}
