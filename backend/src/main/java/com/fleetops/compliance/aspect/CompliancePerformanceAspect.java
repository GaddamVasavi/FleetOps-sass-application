package com.fleetops.compliance.aspect;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class CompliancePerformanceAspect {
    private static final Logger log = LoggerFactory.getLogger(CompliancePerformanceAspect.class);

    @Around("execution(* com.fleetops.compliance..*(..))")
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
                        "compliance");
            }
        }
    }
}
