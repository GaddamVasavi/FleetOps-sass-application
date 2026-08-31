# FleetOps Local Development Guide

## Prerequisites
- Node.js 20+
- JDK 21+ & Maven 3.9+
- Docker & Docker Compose

## Quick Start
```bash
# 1. Start Postgres, Redis, Kafka via Docker
docker-compose -f docker-compose.dev.yml up -d

# 2. Start Backend
cd backend
mvn spring-boot:run

# 3. Start Frontend
cd frontend
npm install
npm run dev
```
