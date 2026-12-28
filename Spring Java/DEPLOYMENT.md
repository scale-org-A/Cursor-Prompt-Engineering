# Deployment Guide

This guide provides comprehensive instructions for deploying the User Management System across different environments.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Local Development](#local-development)
3. [Docker Deployment](#docker-deployment)
4. [Staging Deployment](#staging-deployment)
5. [Production Deployment](#production-deployment)
6. [Jenkins CI/CD Setup](#jenkins-cicd-setup)
7. [Monitoring & Health Checks](#monitoring--health-checks)
8. [Troubleshooting](#troubleshooting)

## Prerequisites

### System Requirements
- **Java 17** or higher
- **Node.js 18** or higher
- **Docker 20.10+** and **Docker Compose 2.0+**
- **MySQL 8.0** (for non-Docker deployments)
- **Maven 3.8+**
- **Git**

### Software Installation

#### Java 17
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install openjdk-17-jdk

# macOS (using Homebrew)
brew install openjdk@17

# Windows
# Download from Oracle or use Chocolatey
choco install openjdk17
```

#### Node.js 18
```bash
# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# macOS (using Homebrew)
brew install node@18

# Windows
# Download from nodejs.org or use Chocolatey
choco install nodejs
```

#### Docker & Docker Compose
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install docker.io docker-compose
sudo systemctl start docker
sudo systemctl enable docker

# macOS
# Download Docker Desktop from docker.com

# Windows
# Download Docker Desktop from docker.com
```

## Local Development

### 1. Backend Setup

```bash
# Clone repository
git clone <repository-url>
cd user-management-system

# Navigate to backend
cd backend

# Build application
mvn clean install

# Run application
mvn spring-boot:run
```

**Backend will be available at:** `http://localhost:8080`

### 2. Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

**Frontend will be available at:** `http://localhost:4200`

### 3. Database Setup (Optional)

If not using Docker:

```bash
# Start MySQL service
sudo systemctl start mysql

# Create database
mysql -u root -p
CREATE DATABASE user_management;
CREATE USER 'appuser'@'localhost' IDENTIFIED BY 'apppassword';
GRANT ALL PRIVILEGES ON user_management.* TO 'appuser'@'localhost';
FLUSH PRIVILEGES;
```

## Docker Deployment

### 1. Quick Start

```bash
# Build and start all services
docker-compose up --build

# Run in detached mode
docker-compose up -d --build
```

### 2. Individual Services

```bash
# Build backend image
docker build -f docker/backend.Dockerfile -t user-management-backend .

# Build frontend image
docker build -f docker/frontend.Dockerfile -t user-management-frontend .

# Run MySQL container
docker run -d \
  --name user-management-mysql \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=user_management \
  -p 3306:3306 \
  mysql:8.0

# Run backend container
docker run -d \
  --name user-management-backend \
  -p 8080:8080 \
  -e DB_HOST=host.docker.internal \
  -e DB_USERNAME=root \
  -e DB_PASSWORD=password \
  user-management-backend

# Run frontend container
docker run -d \
  --name user-management-frontend \
  -p 4200:80 \
  user-management-frontend
```

### 3. Environment Configuration

Create `.env` file:
```bash
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=user_management
DB_USERNAME=root
DB_PASSWORD=password

# JWT Configuration
JWT_SECRET=your-secret-key-here

# Application Configuration
SPRING_PROFILES_ACTIVE=docker
```

## Staging Deployment

### 1. Using Docker Compose

```bash
# Deploy to staging
docker-compose -f docker-compose.staging.yml up -d --build

# Check status
docker-compose -f docker-compose.staging.yml ps

# View logs
docker-compose -f docker-compose.staging.yml logs -f
```

### 2. Environment Variables

Create `.env.staging`:
```bash
# Staging Database
DB_HOST=staging-mysql
DB_PORT=3306
DB_NAME=user_management_staging
DB_USERNAME=staging_user
DB_PASSWORD=staging_password

# Staging JWT
JWT_SECRET=staging-secret-key

# Staging Profile
SPRING_PROFILES_ACTIVE=staging
```

### 3. Health Checks

```bash
# Backend health check
curl http://localhost:8081/api/actuator/health

# Frontend health check
curl http://localhost:4201/health

# Database connection test
docker exec -it user-management-mysql-staging mysql -u staging_user -p
```

## Production Deployment

### 1. Production Environment Setup

```bash
# Create production environment file
cat > .env.prod << EOF
# Production Database
DB_ROOT_PASSWORD=secure_root_password
DB_USERNAME=prod_user
DB_PASSWORD=secure_prod_password

# Production JWT
JWT_SECRET=very-secure-jwt-secret-key

# Production Profile
SPRING_PROFILES_ACTIVE=production
EOF
```

### 2. SSL Certificate Setup

```bash
# Create SSL directory
mkdir -p docker/nginx/ssl

# Generate self-signed certificate (for testing)
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout docker/nginx/ssl/nginx.key \
  -out docker/nginx/ssl/nginx.crt

# For production, use Let's Encrypt or commercial certificates
```

### 3. Production Deployment

```bash
# Deploy to production
docker-compose -f docker-compose.prod.yml up -d --build

# Verify deployment
docker-compose -f docker-compose.prod.yml ps

# Check logs
docker-compose -f docker-compose.prod.yml logs -f
```

### 4. Production Configuration

#### Nginx Configuration
```nginx
# docker/nginx/prod-nginx.conf
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com;
    
    ssl_certificate /etc/nginx/ssl/nginx.crt;
    ssl_certificate_key /etc/nginx/ssl/nginx.key;
    
    location / {
        proxy_pass http://frontend:80;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
    
    location /api {
        proxy_pass http://backend:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## Jenkins CI/CD Setup

### 1. Jenkins Installation

```bash
# Using Docker
docker run -d \
  --name jenkins \
  -p 8080:8080 \
  -p 50000:50000 \
  -v jenkins_home:/var/jenkins_home \
  jenkins/jenkins:lts

# Access Jenkins at http://localhost:8080
```

### 2. Required Plugins

Install these Jenkins plugins:
- **Pipeline**
- **Docker Pipeline**
- **Git**
- **Maven Integration**
- **NodeJS**
- **HTML Publisher**
- **Email Extension**

### 3. Global Tool Configuration

```bash
# Configure in Jenkins > Manage Jenkins > Global Tool Configuration

# JDK
Name: JDK-17
JAVA_HOME: /usr/lib/jvm/java-17-openjdk

# Maven
Name: Maven-3.8.6
MAVEN_HOME: /usr/share/maven

# NodeJS
Name: NodeJS-18
Installation directory: /usr/local/nodejs
```

### 4. Credentials Setup

```bash
# Add credentials in Jenkins > Manage Jenkins > Credentials

# Docker Registry Credentials
ID: docker-registry-credentials
Username: your-registry-username
Password: your-registry-password

# Database Credentials
ID: database-credentials
Username: prod_user
Password: secure_prod_password
```

### 5. Pipeline Job Creation

```bash
# Create new Pipeline job
# Pipeline script from SCM
# Repository URL: your-git-repository
# Script Path: Jenkinsfile
```

## Monitoring & Health Checks

### 1. Application Health Checks

```bash
# Backend health
curl http://localhost:8080/api/actuator/health

# Detailed health info
curl http://localhost:8080/api/actuator/health | jq

# Application info
curl http://localhost:8080/api/actuator/info

# Metrics
curl http://localhost:8080/api/actuator/metrics
```

### 2. Database Health Checks

```bash
# MySQL health
docker exec -it user-management-mysql mysqladmin ping

# Connection test
docker exec -it user-management-mysql mysql -u root -p -e "SELECT 1"
```

### 3. Container Health Checks

```bash
# Check container status
docker ps

# Check container health
docker inspect --format='{{.State.Health.Status}}' user-management-backend

# View container logs
docker logs user-management-backend
```

### 4. Monitoring Setup

#### Prometheus Configuration
```yaml
# prometheus.yml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'user-management-backend'
    static_configs:
      - targets: ['localhost:8080']
    metrics_path: '/api/actuator/prometheus'
```

#### Grafana Dashboard
```json
{
  "dashboard": {
    "title": "User Management System",
    "panels": [
      {
        "title": "Request Rate",
        "type": "graph",
        "targets": [
          {
            "expr": "rate(http_requests_total[5m])"
          }
        ]
      }
    ]
  }
}
```

## Troubleshooting

### Common Issues

#### 1. Database Connection Issues
```bash
# Check database connectivity
docker exec -it user-management-mysql mysql -u root -p

# Check database logs
docker logs user-management-mysql

# Verify network connectivity
docker network ls
docker network inspect user-management-system_app-network
```

#### 2. Backend Startup Issues
```bash
# Check backend logs
docker logs user-management-backend

# Check application properties
docker exec -it user-management-backend cat /app/application.yml

# Verify environment variables
docker exec -it user-management-backend env | grep DB_
```

#### 3. Frontend Build Issues
```bash
# Check frontend logs
docker logs user-management-frontend

# Verify build process
docker run --rm -v $(pwd)/frontend:/app -w /app node:18 npm run build

# Check nginx configuration
docker exec -it user-management-frontend nginx -t
```

#### 4. Jenkins Pipeline Issues
```bash
# Check Jenkins logs
docker logs jenkins

# Verify pipeline syntax
curl -X POST -F "jenkinsfile=<Jenkinsfile" \
  http://localhost:8080/pipeline-model-converter/validate

# Check build logs
# Go to Jenkins > Job > Build > Console Output
```

### Performance Optimization

#### 1. Database Optimization
```sql
-- Add indexes for better performance
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_active ON users(is_active);
CREATE INDEX idx_users_created_at ON users(created_at);

-- Optimize MySQL configuration
[mysqld]
innodb_buffer_pool_size = 1G
innodb_log_file_size = 256M
max_connections = 200
```

#### 2. Application Optimization
```yaml
# application-prod.yml
spring:
  datasource:
    hikari:
      maximum-pool-size: 20
      minimum-idle: 5
      connection-timeout: 30000
  jpa:
    properties:
      hibernate:
        jdbc:
          batch_size: 20
        order_inserts: true
        order_updates: true
```

#### 3. Docker Optimization
```dockerfile
# Multi-stage build for smaller images
FROM maven:3.8.6-openjdk-17-slim AS build
# ... build steps ...

FROM openjdk:17-jre-slim
# ... runtime steps ...

# Use .dockerignore to exclude unnecessary files
echo "node_modules" >> .dockerignore
echo "*.md" >> .dockerignore
```

### Backup & Recovery

#### 1. Database Backup
```bash
# Create backup
docker exec user-management-mysql mysqldump -u root -p user_management > backup.sql

# Restore backup
docker exec -i user-management-mysql mysql -u root -p user_management < backup.sql

# Automated backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
docker exec user-management-mysql mysqldump -u root -p user_management > "backup_${DATE}.sql"
```

#### 2. Application Backup
```bash
# Backup application data
docker cp user-management-backend:/app/data ./backup/data

# Backup configuration
cp docker-compose.yml ./backup/
cp .env ./backup/
```

### Security Considerations

#### 1. Environment Security
```bash
# Use secrets management
docker secret create db_password ./secrets/db_password.txt
docker secret create jwt_secret ./secrets/jwt_secret.txt

# Update docker-compose.yml
services:
  backend:
    secrets:
      - db_password
      - jwt_secret
    environment:
      DB_PASSWORD_FILE: /run/secrets/db_password
      JWT_SECRET_FILE: /run/secrets/jwt_secret
```

#### 2. Network Security
```bash
# Create isolated network
docker network create --driver bridge user-management-network

# Use internal networks for service communication
services:
  backend:
    networks:
      - user-management-network
  mysql:
    networks:
      - user-management-network
```

This deployment guide provides comprehensive instructions for deploying the User Management System across different environments with proper monitoring, security, and troubleshooting capabilities.
