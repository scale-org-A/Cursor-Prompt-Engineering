# Architecture Documentation

## System Overview

The User Management System is a full-stack web application designed with modern software architecture principles, following clean architecture patterns and microservices-ready design.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Presentation Layer                       │
├─────────────────────────────────────────────────────────────────┤
│  Angular Frontend (Port 4200)                                  │
│  ├── Components (User List, User Form)                         │
│  ├── Services (HTTP Client, State Management)                  │
│  ├── Models (TypeScript Interfaces)                            │
│  └── Routing (Navigation)                                      │
└─────────────────────────────────────────────────────────────────┘
                                │
                                │ HTTP/REST API
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                        Application Layer                        │
├─────────────────────────────────────────────────────────────────┤
│  Spring Boot Backend (Port 8080)                               │
│  ├── Controllers (REST Endpoints)                              │
│  ├── Services (Business Logic)                                 │
│  ├── DTOs (Data Transfer Objects)                              │
│  └── Security (Authentication & Authorization)                 │
└─────────────────────────────────────────────────────────────────┘
                                │
                                │ JPA/Hibernate
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                        Data Layer                               │
├─────────────────────────────────────────────────────────────────┤
│  MySQL Database (Port 3306)                                    │
│  ├── Users Table                                               │
│  ├── Roles Table                                               │
│  └── User_Roles Junction Table                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Component Architecture

### Backend Components

#### 1. Controllers Layer
- **UserController**: Handles HTTP requests and responses
- **AuthenticationController**: Manages login/logout operations
- **HealthController**: Provides health check endpoints

#### 2. Service Layer
- **UserService**: Contains business logic for user operations
- **AuthenticationService**: Handles authentication logic
- **EmailService**: Manages email notifications (future enhancement)

#### 3. Repository Layer
- **UserRepository**: Data access for User entity
- **RoleRepository**: Data access for Role entity
- **Custom Queries**: Named queries for complex operations

#### 4. Entity Layer
- **User**: Main user entity with JPA annotations
- **Role**: Role entity for authorization
- **BaseEntity**: Common fields (created_at, updated_at)

### Frontend Components

#### 1. Presentation Components
- **UserListComponent**: Displays users in a data table
- **UserFormComponent**: Modal form for create/edit operations
- **AppComponent**: Main application component

#### 2. Service Layer
- **UserService**: HTTP client for API communication
- **AuthService**: Authentication state management
- **NotificationService**: Toast notifications

#### 3. Models
- **User**: TypeScript interface for user data
- **UserResponse**: Paginated response interface
- **ApiResponse**: Generic API response wrapper

## Data Flow

### 1. User Creation Flow
```
User Input → Angular Form → HTTP POST → Spring Controller → 
Service Layer → Repository → Database → Response → Frontend
```

### 2. User List Flow
```
Page Load → Angular Service → HTTP GET → Spring Controller → 
Service Layer → Repository → Database → Paginated Response → 
Data Table → User Interface
```

### 3. Authentication Flow
```
Login → JWT Token → Local Storage → HTTP Interceptor → 
API Requests → Token Validation → Authorized Access
```

## Database Design

### Entity Relationship Diagram
```
┌─────────────┐    ┌─────────────────┐    ┌─────────────┐
│    Users    │    │   User_Roles    │    │    Roles    │
├─────────────┤    ├─────────────────┤    ├─────────────┤
│ id (PK)     │◄──►│ user_id (FK)    │◄──►│ id (PK)     │
│ username    │    │ role_id (FK)    │    │ name        │
│ email       │    └─────────────────┘    └─────────────┘
│ password    │
│ first_name  │
│ last_name   │
│ phone       │
│ is_active   │
│ created_at  │
│ updated_at  │
└─────────────┘
```

### Database Schema
```sql
-- Users Table
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(20) NOT NULL UNIQUE,
    email VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    phone_number VARCHAR(20),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Roles Table
CREATE TABLE roles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name ENUM('ROLE_USER', 'ROLE_MODERATOR', 'ROLE_ADMIN') NOT NULL
);

-- User Roles Junction Table
CREATE TABLE user_roles (
    user_id BIGINT NOT NULL,
    role_id BIGINT NOT NULL,
    PRIMARY KEY (user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
);
```

## Security Architecture

### Authentication & Authorization
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   Database      │
│                 │    │                 │    │                 │
│ JWT Token       │◄──►│ JWT Validation  │◄──►│ User Credentials│
│ Local Storage   │    │ Spring Security │    │ Role Permissions│
│ HTTP Interceptor│    │ Method Security │    │ Encrypted Pass  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Security Layers
1. **Frontend Security**
   - JWT token storage
   - HTTP interceptors
   - Route guards
   - Input validation

2. **Backend Security**
   - Spring Security configuration
   - JWT token validation
   - Method-level security
   - CORS configuration

3. **Database Security**
   - Password encryption (BCrypt)
   - SQL injection prevention
   - Connection encryption
   - Access control

## Deployment Architecture

### Development Environment
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Angular       │    │   Spring Boot   │    │   H2 Database   │
│   (ng serve)    │    │   (Maven)       │    │   (In-Memory)   │
│   Port 4200     │    │   Port 8080     │    │   Port 9092     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Production Environment
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Nginx         │    │   Spring Boot   │    │   MySQL         │
│   (Load Balancer│    │   (Docker)      │    │   (Docker)      │
│   Port 80/443   │    │   Port 8080     │    │   Port 3306     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## CI/CD Pipeline Architecture

### Jenkins Pipeline Stages
```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Checkout  │───►│   Build     │───►│   Test      │───►│   Security  │
│   Code      │    │   Backend   │    │   Unit      │    │   Scan      │
└─────────────┘    │   Frontend  │    │   Integration│   │   OWASP     │
                   └─────────────┘    └─────────────┘    └─────────────┘
                                                                    │
┌─────────────┐    ┌─────────────┐    ┌─────────────┐              │
│   Deploy    │◄───│   Push      │◄───│   Build     │◄─────────────┘
│   Staging   │    │   Registry  │    │   Docker    │
│   Production│    │   Images    │    │   Images    │
└─────────────┘    └─────────────┘    └─────────────┘
```

## Performance Considerations

### Backend Optimization
- **Connection Pooling**: HikariCP for database connections
- **Caching**: Spring Cache for frequently accessed data
- **Pagination**: Efficient data retrieval
- **Lazy Loading**: JPA lazy loading for relationships

### Frontend Optimization
- **Lazy Loading**: Route-based code splitting
- **OnPush Strategy**: Change detection optimization
- **Virtual Scrolling**: Large dataset handling
- **HTTP Caching**: Response caching strategies

### Database Optimization
- **Indexing**: Strategic index placement
- **Query Optimization**: Efficient SQL queries
- **Connection Pooling**: Optimized connection management
- **Partitioning**: Large table partitioning (future)

## Scalability Design

### Horizontal Scaling
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Load Balancer │    │   App Instance  │    │   App Instance  │
│   (Nginx)       │───►│   1 (Docker)    │    │   2 (Docker)    │
│   Port 80       │    │   Port 8080     │    │   Port 8081     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │                       │
                                └───────────┬───────────┘
                                            ▼
                                   ┌─────────────────┐
                                   │   MySQL         │
                                   │   (Master-Slave)│
                                   │   Port 3306     │
                                   └─────────────────┘
```

### Microservices Migration Path
```
Current Monolith → Service Extraction → API Gateway → 
Service Mesh → Event-Driven Architecture
```

## Monitoring & Observability

### Application Metrics
- **Health Checks**: Spring Boot Actuator
- **Performance Metrics**: Response times, throughput
- **Error Tracking**: Exception monitoring
- **Business Metrics**: User registration, login rates

### Infrastructure Metrics
- **Container Metrics**: CPU, memory, disk usage
- **Database Metrics**: Connection pool, query performance
- **Network Metrics**: Latency, bandwidth usage

## Error Handling Strategy

### Backend Error Handling
```java
@ControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(UserNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleUserNotFound(UserNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(new ErrorResponse("USER_NOT_FOUND", ex.getMessage()));
    }
}
```

### Frontend Error Handling
```typescript
@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        return next.handle(req).pipe(
            catchError((error: HttpErrorResponse) => {
                this.handleError(error);
                return throwError(error);
            })
        );
    }
}
```

## Future Architecture Enhancements

### 1. Microservices Architecture
- **User Service**: User management operations
- **Authentication Service**: Login/logout operations
- **Notification Service**: Email/SMS notifications
- **API Gateway**: Request routing and load balancing

### 2. Event-Driven Architecture
- **Event Bus**: Apache Kafka or RabbitMQ
- **Event Sourcing**: Audit trail and state reconstruction
- **CQRS**: Command Query Responsibility Segregation

### 3. Cloud-Native Architecture
- **Kubernetes**: Container orchestration
- **Service Mesh**: Istio for service communication
- **Cloud Storage**: AWS S3 or Azure Blob Storage
- **Managed Databases**: AWS RDS or Azure Database

This architecture provides a solid foundation for a scalable, maintainable, and secure user management system while being ready for future enhancements and cloud migration.
