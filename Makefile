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
