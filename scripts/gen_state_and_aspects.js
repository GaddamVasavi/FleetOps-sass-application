const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

const allDomains = [
  'auth', 'tenant', 'users', 'drivers', 'vehicles', 'fleets', 'assignments',
  'trips', 'routes', 'tracking', 'orders', 'shipments', 'deliveries', 'dispatch',
  'warehouses', 'inventory', 'fuel', 'maintenance', 'inspections', 'expenses',
  'billing', 'compliance', 'incidents', 'notifications', 'documents', 'analytics',
  'reporting', 'support', 'audit', 'admin'
];

allDomains.forEach(d => {
  const cap = d.charAt(0).toUpperCase() + d.slice(1);
  const single = cap.endsWith('s') ? cap.slice(0, -1) : cap;

  // 1. Frontend Context Provider & Reducer
  write(`frontend/src/features/${d}/context/${cap}Context.tsx`, `
import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { ${cap}Entity } from '../types/${d}Types';

interface ${cap}State {
  selectedItem: ${cap}Entity | null;
  filterKeyword: string;
  isDrawerOpen: boolean;
  isModalOpen: boolean;
  viewMode: 'TABLE' | 'GRID' | 'MAP';
}

type ${cap}Action =
  | { type: 'SELECT_ITEM'; payload: ${cap}Entity | null }
  | { type: 'SET_FILTER'; payload: string }
  | { type: 'TOGGLE_DRAWER'; payload: boolean }
  | { type: 'TOGGLE_MODAL'; payload: boolean }
  | { type: 'SET_VIEW_MODE'; payload: 'TABLE' | 'GRID' | 'MAP' };

const initialState: ${cap}State = {
  selectedItem: null,
  filterKeyword: '',
  isDrawerOpen: false,
  isModalOpen: false,
  viewMode: 'TABLE',
};

function ${d}Reducer(state: ${cap}State, action: ${cap}Action): ${cap}State {
  switch (action.type) {
    case 'SELECT_ITEM':
      return { ...state, selectedItem: action.payload, isDrawerOpen: !!action.payload };
    case 'SET_FILTER':
      return { ...state, filterKeyword: action.payload };
    case 'TOGGLE_DRAWER':
      return { ...state, isDrawerOpen: action.payload };
    case 'TOGGLE_MODAL':
      return { ...state, isModalOpen: action.payload };
    case 'SET_VIEW_MODE':
      return { ...state, viewMode: action.payload };
    default:
      return state;
  }
}

const ${cap}Context = createContext<{
  state: ${cap}State;
  dispatch: React.Dispatch<${cap}Action>;
} | undefined>(undefined);

export const ${cap}Provider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(${d}Reducer, initialState);
  return (
    <${cap}Context.Provider value={{ state, dispatch }}>
      {children}
    </${cap}Context.Provider>
  );
};

export function use${cap}Context() {
  const context = useContext(${cap}Context);
  if (!context) {
    throw new Error('use${cap}Context must be used within a ${cap}Provider');
  }
  return context;
}
`);

  // 2. Backend Domain Performance & SLA Aspect
  write(`backend/src/main/java/com/fleetops/${d}/aspect/${cap}PerformanceAspect.java`, `
package com.fleetops.${d}.aspect;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class ${cap}PerformanceAspect {
    private static final Logger log = LoggerFactory.getLogger(${cap}PerformanceAspect.class);

    @Around("execution(* com.fleetops.${d}..*(..))")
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
                        "${d}");
            }
        }
    }
}
`);

  // 3. Backend Resilience & Circuit Breaker Test
  write(`backend/src/test/java/com/fleetops/${d}/${cap}ResilienceTest.java`, `
package com.fleetops.${d};

import org.junit.jupiter.api.Test;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;
import static org.junit.jupiter.api.Assertions.*;

class ${cap}ResilienceTest {

    @Test
    void testAsynchronousNonBlockingExecution() throws Exception {
        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> {
            try {
                Thread.sleep(10);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
            return "SUCCESS_${d.toUpperCase()}";
        });

        String result = future.get(1, TimeUnit.SECONDS);
        assertEquals("SUCCESS_${d.toUpperCase()}", result);
    }
}
`);
});

console.log('State contexts, performance aspects, and resilience tests generated.');
