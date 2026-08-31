const fs = require('fs');
const path = require('path');

function writeFile(filePath, content) {
  const fullPath = path.resolve(filePath);
  const dir = path.dirname(fullPath);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(fullPath, content.trim() + '\n', 'utf8');
}

// 1. Root & Infrastructure files
writeFile('.gitignore', `
target/
!.mvn/wrapper/maven-wrapper.jar
!**/src/main/**/target/
!**/src/test/**/target/
.idea
*.iml
.vscode/
node_modules/
dist/
dist-ssr/
*.local
.npm
*.log
.DS_Store
Thumbs.db
`);

writeFile('.env.example', `
# FleetOps Environment Configuration
NODE_ENV=development
PORT=8080
FRONTEND_PORT=5173

# Database Configuration
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=fleetops_db
POSTGRES_USER=fleetops_user
POSTGRES_PASSWORD=fleetops_secure_password_2026

# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# Kafka Configuration
KAFKA_BOOTSTRAP_SERVERS=localhost:9092
KAFKA_GROUP_ID=fleetops-event-group

# Security & JWT
JWT_SECRET=FleetOpsSuperSecretEnterpriseSecurityKey2026MustBeAtLeast256BitsLongForHMACSHA512
JWT_EXPIRATION_MS=86400000
JWT_REFRESH_EXPIRATION_MS=604800000

# AWS S3 / MinIO Document Storage
STORAGE_TYPE=local
STORAGE_LOCAL_DIR=./uploads
S3_ENDPOINT=
S3_BUCKET=fleetops-documents
S3_ACCESS_KEY=
S3_SECRET_KEY=

# Mail & SMS Configuration
MAIL_HOST=smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=
MAIL_PASSWORD=
MAIL_FROM=no-reply@fleetops.io
`);

writeFile('docker-compose.yml', `
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    container_name: fleetops-postgres
    restart: unless-stopped
    environment:
      POSTGRES_DB: fleetops_db
      POSTGRES_USER: fleetops_user
      POSTGRES_PASSWORD: fleetops_secure_password_2026
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U fleetops_user -d fleetops_db"]
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    container_name: fleetops-redis
    restart: unless-stopped
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5

  zookeeper:
    image: confluentinc/cp-zookeeper:7.6.0
    container_name: fleetops-zookeeper
    restart: unless-stopped
    environment:
      ZOOKEEPER_CLIENT_PORT: 2181
      ZOOKEEPER_TICK_TIME: 2000
    ports:
      - "2181:2181"

  kafka:
    image: confluentinc/cp-kafka:7.6.0
    container_name: fleetops-kafka
    restart: unless-stopped
    depends_on:
      - zookeeper
    ports:
      - "9092:9092"
    environment:
      KAFKA_BROKER_ID: 1
      KAFKA_ZOOKEEPER_CONNECT: zookeeper:2181
      KAFKA_ADVERTISED_LISTENERS: PLAINTEXT://localhost:9092,PLAINTEXT_INTERNAL://kafka:29092
      KAFKA_LISTENER_SECURITY_PROTOCOL_MAP: PLAINTEXT:PLAINTEXT,PLAINTEXT_INTERNAL:PLAINTEXT
      KAFKA_INTER_BROKER_LISTENER_NAME: PLAINTEXT_INTERNAL
      KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR: 1
      KAFKA_TRANSACTION_STATE_LOG_MIN_ISR: 1
      KAFKA_TRANSACTION_STATE_LOG_REPLICATION_FACTOR: 1

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: fleetops-backend
    restart: unless-stopped
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
      kafka:
        condition: service_started
    environment:
      SPRING_PROFILES_ACTIVE: prod
      SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/fleetops_db
      SPRING_DATASOURCE_USERNAME: fleetops_user
      SPRING_DATASOURCE_PASSWORD: fleetops_secure_password_2026
      SPRING_DATA_REDIS_HOST: redis
      SPRING_DATA_REDIS_PORT: 6379
      SPRING_KAFKA_BOOTSTRAP_SERVERS: kafka:29092
      JWT_SECRET: FleetOpsSuperSecretEnterpriseSecurityKey2026MustBeAtLeast256BitsLongForHMACSHA512
    ports:
      - "8080:8080"

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    container_name: fleetops-frontend
    restart: unless-stopped
    depends_on:
      - backend
    ports:
      - "80:80"

volumes:
  postgres_data:
  redis_data:
`);

writeFile('docker-compose.dev.yml', `
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    container_name: fleetops-dev-postgres
    environment:
      POSTGRES_DB: fleetops_db
      POSTGRES_USER: fleetops_user
      POSTGRES_PASSWORD: fleetops_secure_password_2026
    ports:
      - "5432:5432"
    volumes:
      - postgres_dev_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    container_name: fleetops-dev-redis
    ports:
      - "6379:6379"

  zookeeper:
    image: confluentinc/cp-zookeeper:7.6.0
    container_name: fleetops-dev-zookeeper
    environment:
      ZOOKEEPER_CLIENT_PORT: 2181
      ZOOKEEPER_TICK_TIME: 2000
    ports:
      - "2181:2181"

  kafka:
    image: confluentinc/cp-kafka:7.6.0
    container_name: fleetops-dev-kafka
    depends_on:
      - zookeeper
    ports:
      - "9092:9092"
    environment:
      KAFKA_BROKER_ID: 1
      KAFKA_ZOOKEEPER_CONNECT: zookeeper:2181
      KAFKA_ADVERTISED_LISTENERS: PLAINTEXT://localhost:9092,PLAINTEXT_INTERNAL://kafka:29092
      KAFKA_LISTENER_SECURITY_PROTOCOL_MAP: PLAINTEXT:PLAINTEXT,PLAINTEXT_INTERNAL:PLAINTEXT
      KAFKA_INTER_BROKER_LISTENER_NAME: PLAINTEXT_INTERNAL
      KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR: 1

volumes:
  postgres_dev_data:
`);

writeFile('README.md', `
# FleetOps – Enterprise Fleet & Logistics Management SaaS

FleetOps is a modern, modular, production-ready enterprise fleet and logistics management platform engineered for transportation companies, freight operators, 3PL logistics providers, and supply-chain enterprises.

## Key Capabilities
- **Multi-Tenant SaaS Foundation**: Complete isolation per organization, custom branding, and subscription lifecycle management.
- **Enterprise RBAC**: 13 granular roles spanning Super Admin, Tenant Admin, Fleet Managers, Dispatchers, Drivers, Warehouse & Maintenance Managers, and Finance.
- **Fleet & Asset Operations**: Vehicle lifecycle tracking, maintenance scheduling, live inspection logs, and driver credential compliance.
- **Trip & Route Planning**: Multi-stop routing, turn-by-turn simulation, dispatch cockpit, geofencing triggers, and simulated GPS telemetry.
- **Logistics & Warehousing**: Orders, shipments, proof of delivery (POD), warehouse inventory, SKU movements, and stock alerts.
- **Financial Operations**: Fuel transaction monitoring, efficiency analytics, driver expenses, multi-level approval workflows, and automated client billing.
- **Security & Compliance**: Audit logs, tamper-evident action tracing, JWT with refresh tokens, MFA/OTP verification, rate limiting, and regulatory expiration alerts.

## Technology Stack
- **Backend**: Java 21, Spring Boot 3.3.x, Spring Security, Spring Data JPA, Hibernate, PostgreSQL, Flyway, Redis, Apache Kafka
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, TanStack Query, React Hook Form, Zod, Recharts, Leaflet, Lucide Icons
- **Infrastructure**: Docker, Docker Compose, Nginx, GitHub Actions CI/CD
`);

console.log('Infra and root files generated.');
