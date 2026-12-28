# User Management System

A full-stack web application built with **Spring Boot** (Backend) and **Angular** (Frontend) for managing users with complete CRUD operations, authentication, and modern CI/CD pipeline.

## 🚀 Features

### Backend (Spring Boot)
- **RESTful API** with comprehensive CRUD operations
- **JPA/Hibernate** for database operations
- **MySQL** database integration
- **Spring Security** for authentication and authorization
- **JWT** token-based authentication
- **Input validation** with Bean Validation
- **Pagination and sorting** support
- **Search functionality** by name
- **Actuator** for health checks and monitoring
- **Comprehensive testing** with JUnit 5 and Mockito

### Frontend (Angular)
- **Modern Angular 17** with TypeScript
- **Angular Material** for beautiful UI components
- **Responsive design** for all devices
- **Reactive forms** with validation
- **HTTP client** for API communication
- **Pagination and sorting** in data tables
- **Search and filter** functionality
- **Modal dialogs** for user forms
- **Toast notifications** for user feedback
- **Unit tests** with Jasmine and Karma

### DevOps & CI/CD
- **Jenkins pipeline** for automated CI/CD
- **Docker** containerization
- **Multi-stage builds** for optimized images
- **Docker Compose** for local development
- **Environment-specific configurations**
- **Automated testing** in pipeline
- **Security scanning** with OWASP
- **Code coverage** reporting
- **Email notifications** for build status

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Angular       │    │   Spring Boot   │    │     MySQL       │
│   Frontend      │◄──►│   Backend       │◄──►│   Database      │
│   (Port 4200)   │    │   (Port 8080)   │    │   (Port 3306)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Nginx         │    │   Jenkins       │    │   Docker        │
│   (Production)  │    │   CI/CD         │    │   Containers    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🛠️ Technology Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Data JPA**
- **Spring Security**
- **MySQL 8.0**
- **H2 Database** (for testing)
- **Maven** (build tool)
- **JUnit 5** (testing)
- **Mockito** (mocking)
- **Jacoco** (code coverage)

### Frontend
- **Angular 17**
- **TypeScript**
- **Angular Material**
- **RxJS**
- **Jasmine & Karma** (testing)

### DevOps
- **Docker & Docker Compose**
- **Jenkins**
- **Nginx**
- **Git**

## 📋 Prerequisites

- **Java 17** or higher
- **Node.js 18** or higher
- **npm** or **yarn**
- **Docker** and **Docker Compose**
- **MySQL 8.0** (optional, Docker will handle this)
- **Maven 3.8+**

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd user-management-system
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Build the application
mvn clean install

# Run the application
mvn spring-boot:run
```

The backend will be available at `http://localhost:8080`

### 3. Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will be available at `http://localhost:4200`

### 4. Using Docker (Recommended)
```bash
# Build and start all services
docker-compose up --build

# Or run in detached mode
docker-compose up -d --build
```

This will start:
- **Backend**: `http://localhost:8080`
- **Frontend**: `http://localhost:4200`
- **MySQL**: `localhost:3306`

## 🧪 Testing

### Backend Tests
```bash
cd backend
mvn test
mvn jacoco:report
```

### Frontend Tests
```bash
cd frontend
npm test
npm run test:coverage
```

### Integration Tests
```bash
# Run with Docker
docker-compose -f docker-compose.test.yml up --build
```

## 📊 API Documentation

### User Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users (paginated) |
| GET | `/api/users/{id}` | Get user by ID |
| GET | `/api/users/username/{username}` | Get user by username |
| POST | `/api/users` | Create new user |
| PUT | `/api/users/{id}` | Update user |
| DELETE | `/api/users/{id}` | Delete user |
| GET | `/api/users/search` | Search users by name |
| GET | `/api/users/active` | Get active users |

### Example API Usage

#### Create User
```bash
curl -X POST http://localhost:8080/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe",
    "phoneNumber": "+1234567890"
  }'
```

#### Get All Users
```bash
curl -X GET "http://localhost:8080/api/users?page=0&size=10&sortBy=firstName&sortDir=asc"
```

## 🔧 Configuration

### Environment Variables

#### Backend
```yaml
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=user_management
DB_USERNAME=root
DB_PASSWORD=password

# JWT Configuration
JWT_SECRET=your-secret-key-here
JWT_EXPIRATION=86400000

# Server Configuration
SERVER_PORT=8080
```

#### Frontend
```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

## 🐳 Docker Configuration

### Development
```bash
docker-compose up --build
```

### Staging
```bash
docker-compose -f docker-compose.staging.yml up --build
```

### Production
```bash
docker-compose -f docker-compose.prod.yml up --build
```

## 🔄 CI/CD Pipeline

The Jenkins pipeline includes:

1. **Code Checkout**
2. **Backend Build & Test**
3. **Frontend Build & Test**
4. **Security Scanning**
5. **Docker Image Building**
6. **Registry Push**
7. **Deployment** (Staging/Production)

### Pipeline Triggers
- **Push to `develop`**: Deploy to staging
- **Push to `main`**: Deploy to production
- **Pull Request**: Run tests and security scans

## 📁 Project Structure

```
user-management-system/
├── src/                          # Backend source code
│   ├── main/java/com/example/
│   │   ├── controller/           # REST controllers
│   │   ├── service/              # Business logic
│   │   ├── repository/           # Data access layer
│   │   ├── entity/               # JPA entities
│   │   └── dto/                  # Data transfer objects
│   └── test/                     # Backend tests
├── frontend/                     # Angular frontend
│   ├── src/app/
│   │   ├── components/           # Angular components
│   │   ├── services/             # Angular services
│   │   ├── models/               # TypeScript models
│   │   └── shared/               # Shared modules
│   └── e2e/                      # End-to-end tests
├── docker/                       # Docker configurations
├── Jenkinsfile                   # Jenkins pipeline
├── docker-compose.yml            # Local development
├── docker-compose.staging.yml    # Staging environment
├── docker-compose.prod.yml       # Production environment
└── README.md                     # This file
```

## 🔒 Security Features

- **JWT Authentication**
- **Password Encryption** (BCrypt)
- **Input Validation**
- **SQL Injection Prevention**
- **CORS Configuration**
- **Security Headers**
- **OWASP Dependency Check**

## 📈 Monitoring & Logging

- **Spring Boot Actuator** for health checks
- **Structured Logging** with SLF4J
- **Application Metrics**
- **Docker Health Checks**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@example.com or create an issue in the repository.

## 🎯 Future Enhancements

- [ ] **Role-based Access Control (RBAC)**
- [ ] **Email notifications**
- [ ] **File upload functionality**
- [ ] **Advanced search and filtering**
- [ ] **Audit logging**
- [ ] **API rate limiting**
- [ ] **Microservices architecture**
- [ ] **Kubernetes deployment**

---

**Built with ❤️ for interview preparation and learning purposes.**
