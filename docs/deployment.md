# FleetOps Production Deployment Guide

## Docker Compose Deployment
```bash
# Build and launch complete production stack
docker-compose up -d --build
```
The application will be accessible at:
- Frontend: `http://localhost`
- Backend API: `http://localhost:8080/api/v1`
- Actuator Health: `http://localhost:8080/actuator/health`
