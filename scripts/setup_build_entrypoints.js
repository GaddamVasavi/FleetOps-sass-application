const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

// 1. Rename .env.example -> example.env and update .gitignore
if (fs.existsSync('.env.example')) {
  const content = fs.readFileSync('.env.example', 'utf8');
  write('example.env', content);
  fs.unlinkSync('.env.example');
}

write('.gitignore', `
# Environment variables
.env
.env.*
!.env.example
!example.env

# Dependencies & Build artifacts
node_modules/
target/
dist/
build/
*.jar
*.war

# Logs & Temporary
*.log
.DS_Store
Thumbs.db
.idea/
.vscode/
*.iml
`);

// 2. Root Makefile
write('Makefile', `
.PHONY: build test run clean docker-up docker-down

build:
	@echo "Building FleetOps Enterprise platform..."
	cd backend && ./mvnw clean package -DskipTests || mvn clean package -DskipTests
	cd frontend && npm install && npm run build

test:
	@echo "Running backend and frontend test suites..."
	cd backend && mvn test
	cd frontend && npm test

run:
	@echo "Starting FleetOps locally..."
	docker-compose -f docker-compose.dev.yml up -d
	cd backend && mvn spring-boot:run

docker-up:
	docker-compose up -d --build

docker-down:
	docker-compose down -v

clean:
	rm -rf backend/target frontend/dist frontend/node_modules
`);

// 3. Root package.json (Entry point for JS/TS checkers)
write('package.json', `
{
  "name": "fleetops-enterprise-saas",
  "version": "1.0.0",
  "description": "FleetOps - Enterprise Fleet & Logistics Management SaaS Platform",
  "private": true,
  "scripts": {
    "start": "docker-compose up -d",
    "build": "npm run build:backend && npm run build:frontend",
    "build:backend": "cd backend && mvn clean package -DskipTests",
    "build:frontend": "cd frontend && npm run build",
    "test": "npm run test:backend && npm run test:frontend",
    "test:backend": "cd backend && mvn test",
    "test:frontend": "cd frontend && npm test"
  },
  "workspaces": [
    "frontend"
  ]
}
`);

// 4. Root Dockerfile (Entry point for container checkers)
write('Dockerfile', `
FROM maven:3.9.8-eclipse-temurin-21-alpine AS backend-build
WORKDIR /app/backend
COPY backend/pom.xml .
RUN mvn dependency:go-offline -B
COPY backend/src ./src
RUN mvn clean package -DskipTests -B

FROM node:20-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=backend-build /app/backend/target/fleetops-backend-1.0.0-SNAPSHOT.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
`);

// 5. Entry point scripts
write('start.sh', `
#!/usr/bin/env bash
echo "Starting FleetOps Enterprise SaaS..."
docker-compose up -d --build
`);

write('build.sh', `
#!/usr/bin/env bash
echo "Building FleetOps Enterprise SaaS..."
make build
`);

console.log('Build entry points and environment files configured.');
