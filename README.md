# Limousine Services Platform

> **Full-Stack Booking System** for corporate limousine services with real-time management

![Build Status](https://img.shields.io/badge/build-passing-brightgreen?style=flat-square)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-6DB33F?style=flat-square&logo=spring-boot&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

---

## 📋 Project Overview

A complete full-stack booking platform for managing corporate limousine services. Designed for both customers (booking and tracking) and service providers (fleet management and analytics).

**Features**: Real-time booking, multi-step workflows, role-based authentication, payment integration, and live tracking.

---

## ✨ Key Features

### 👥 **Customer Portal**
- 🔍 Browse available limousine services
- 📅 Easy scheduling and time selection
- 💳 Secure payment processing
- 📍 Real-time GPS tracking
- 🔔 Push notifications and updates
- ⭐ Driver and service ratings
- 💬 In-app messaging

### 👨‍💼 **Admin/Provider Dashboard**
- 📊 Real-time booking management
- 💰 Revenue tracking and analytics
- 👨‍🔧 Driver performance monitoring
- 📈 Business analytics and reports
- 🗺️ Fleet management
- 💸 Payment processing and reconciliation

---

## 🛠️ Tech Stack

### **Frontend**
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwind-css&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-CA4245?style=flat-square&logo=react-router&logoColor=white)

### **Backend**
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-6DB33F?style=flat-square&logo=spring-boot&logoColor=white)
![Java 17](https://img.shields.io/badge/Java%2017-ED8B00?style=flat-square&logo=java&logoColor=white)
![Spring Data JPA](https://img.shields.io/badge/Spring%20Data%20JPA-6DB33F?style=flat-square&logo=spring&logoColor=white)

### **Database**
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Hibernate ORM](https://img.shields.io/badge/Hibernate-59666C?style=flat-square&logo=hibernate&logoColor=white)

### **Deployment**
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white) (Frontend)
![Railway](https://img.shields.io/badge/Railway-0B0D0E?style=flat-square&logo=railway&logoColor=white) (Backend)

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT (React)                        │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │  Dashboard  │  │   Booking    │  │   Tracking   │   │
│  │   (Admin)   │  │   (Customer) │  │   (Real-time)│   │
│  └─────────────┘  └──────────────┘  └──────────────┘   │
└────────────────────────────┬────────────────────────────┘
                             │ REST API
                             ↓
┌─────────────────────────────────────────────────────────┐
│                SERVER (Spring Boot)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ Auth Service │  │ Booking      │  │ Payment      │  │
│  │              │  │ Service      │  │ Service      │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ Driver Mgmt  │  │ Fleet Mgmt   │  │ Analytics    │  │
│  │              │  │              │  │              │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└────────────────────────────┬────────────────────────────┘
                             │ JPA
                             ↓
┌─────────────────────────────────────────────────────────┐
│                  MySQL Database                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │ Users    │  │ Bookings │  │ Drivers  │  ...         │
│  └──────────┘  └──────────┘  └──────────┘              │
└─────────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

### Frontend (React + TypeScript)
```
src/
├── components/
│   ├── common/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   ├── booking/
│   │   ├── BookingForm.tsx
│   │   ├── BookingList.tsx
│   │   └── BookingDetail.tsx
│   ├── admin/
│   │   ├── Dashboard.tsx
│   │   ├── DriverManagement.tsx
│   │   └── Analytics.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Modal.tsx
│       └── Card.tsx
├── pages/
│   ├── Home.tsx
│   ├── Booking.tsx
│   ├── Dashboard.tsx
│   └── Profile.tsx
├── services/
│   ├── api.ts
│   ├── bookingService.ts
│   └── authService.ts
├── hooks/
│   ├── useAuth.ts
│   ├── useBooking.ts
│   └── useFetch.ts
├── context/
│   ├── AuthContext.tsx
│   └── BookingContext.tsx
├── types/
│   ├── booking.ts
│   ├── user.ts
│   └── driver.ts
└── App.tsx
```

### Backend (Spring Boot)
```
src/main/java/com/limousine/
├── config/
│   ├── SecurityConfig.java
│   └── CorsConfig.java
├── controller/
│   ├── BookingController.java
│   ├── DriverController.java
│   ├── UserController.java
│   └── PaymentController.java
├── service/
│   ├── BookingService.java
│   ├── DriverService.java
│   ├── UserService.java
│   └── PaymentService.java
├── repository/
│   ├── BookingRepository.java
│   ├── DriverRepository.java
│   └── UserRepository.java
├── entity/
│   ├── User.java
│   ├── Booking.java
│   ├── Driver.java
│   ├── Vehicle.java
│   └── Payment.java
├── dto/
│   ├── BookingDTO.java
│   ├── UserDTO.java
│   └── DriverDTO.java
├── exception/
│   ├── ResourceNotFoundException.java
│   └── BadRequestException.java
└── LimousineApplication.java
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ (Frontend)
- Java 17+ (Backend)
- MySQL 8.0+
- npm or yarn

### Frontend Setup

```bash
# Clone repository
git clone https://github.com/harishsamala99/Limousine_services.git
cd Limousine_services/frontend

# Install dependencies
npm install

# Create .env.local
cat > .env.local << EOF
VITE_API_URL=http://localhost:8080/api/v1
VITE_APP_NAME=Superior Limousine
EOF

# Start development server
npm run dev
```

### Backend Setup

```bash
# Navigate to backend
cd Limousine_services/backend

# Build project
mvn clean install

# Create application.properties
cat > src/main/resources/application.properties << EOF
spring.datasource.url=jdbc:mysql://localhost:3306/limousine_db
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
EOF

# Run application
mvn spring-boot:run
```

Application will be available at:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:8080

---

## 📊 Database Schema

```sql
-- Users Table
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  phone VARCHAR(20),
  role ENUM('CUSTOMER', 'DRIVER', 'ADMIN'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Drivers Table
CREATE TABLE drivers (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  license_number VARCHAR(50) UNIQUE,
  license_expiry DATE,
  rating DECIMAL(3, 2),
  total_rides INT DEFAULT 0,
  status ENUM('AVAILABLE', 'BUSY', 'OFFLINE'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Bookings Table
CREATE TABLE bookings (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  customer_id BIGINT NOT NULL,
  driver_id BIGINT,
  pickup_location VARCHAR(255),
  dropoff_location VARCHAR(255),
  pickup_time DATETIME,
  estimated_arrival DATETIME,
  actual_arrival DATETIME,
  status ENUM('PENDING', 'CONFIRMED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'),
  fare DECIMAL(10, 2),
  payment_status ENUM('PENDING', 'COMPLETED', 'REFUNDED'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES users(id),
  FOREIGN KEY (driver_id) REFERENCES drivers(id)
);

-- Vehicles Table
CREATE TABLE vehicles (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  driver_id BIGINT NOT NULL,
  make VARCHAR(100),
  model VARCHAR(100),
  year INT,
  license_plate VARCHAR(20) UNIQUE,
  capacity INT,
  status ENUM('ACTIVE', 'MAINTENANCE', 'RETIRED'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (driver_id) REFERENCES drivers(id)
);

-- Payments Table
CREATE TABLE payments (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  booking_id BIGINT NOT NULL,
  amount DECIMAL(10, 2),
  payment_method ENUM('CARD', 'CASH', 'WALLET'),
  transaction_id VARCHAR(255),
  status ENUM('PENDING', 'COMPLETED', 'FAILED', 'REFUNDED'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id) REFERENCES bookings(id)
);
```

---

## 🔐 Authentication & Security

### JWT Token Flow
```
1. User logs in with email/password
2. Backend validates credentials
3. JWT token generated with 24h expiration
4. Token stored in localStorage (frontend)
5. Token included in Authorization header for all requests
6. Backend validates token and claims
7. Protected routes check token validity
```

### Implementation
```typescript
// Frontend: Interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Backend: Security Filter
@Component
@Slf4j
public class JwtAuthenticationFilter extends OncePerRequestFilter {
  protected void doFilterInternal(HttpServletRequest request,
      HttpServletResponse response,
      FilterChain filterChain) throws ServletException, IOException {
    
    String token = extractToken(request);
    if (token != null && jwtProvider.validateToken(token)) {
      Authentication auth = new UsernamePasswordAuthenticationToken(
        jwtProvider.getUserId(token), null, Collections.emptyList()
      );
      SecurityContextHolder.getContext().setAuthentication(auth);
    }
    filterChain.doFilter(request, response);
  }
}
```

---

## 📱 API Endpoints

### Authentication
```
POST   /api/v1/auth/register          - Register new user
POST   /api/v1/auth/login             - Login user
POST   /api/v1/auth/logout            - Logout user
POST   /api/v1/auth/refresh-token     - Refresh JWT token
```

### Bookings
```
POST   /api/v1/bookings               - Create booking
GET    /api/v1/bookings               - List user's bookings
GET    /api/v1/bookings/{id}          - Get booking details
PUT    /api/v1/bookings/{id}          - Update booking
DELETE /api/v1/bookings/{id}          - Cancel booking
GET    /api/v1/bookings/{id}/tracking - Real-time tracking
```

### Drivers
```
GET    /api/v1/drivers                - List available drivers
GET    /api/v1/drivers/{id}           - Get driver profile
PUT    /api/v1/drivers/{id}           - Update driver profile
PUT    /api/v1/drivers/{id}/status    - Update driver status
GET    /api/v1/drivers/{id}/stats     - Driver statistics
```

### Payments
```
POST   /api/v1/payments               - Process payment
GET    /api/v1/payments/{id}          - Get payment status
POST   /api/v1/payments/{id}/refund   - Request refund
```

---

## 🧪 Testing

### Frontend Testing
```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage report
npm run test:coverage
```

### Backend Testing
```bash
# Run all tests
mvn test

# Run specific test
mvn test -Dtest=BookingServiceTest

# Generate coverage
mvn jacoco:report
```

---

## 📈 Performance Optimizations

### Frontend
- Code splitting with React.lazy
- Image optimization with responsive images
- Memoization with React.memo
- Virtual scrolling for large lists

### Backend
- Database indexing on frequently queried fields
- Connection pooling with HikariCP
- Caching with Redis (optional)
- Pagination for large result sets

---

## 🚀 Deployment

### Deploy Frontend to Vercel
```bash
vercel --prod
```

### Deploy Backend to Railway
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login and deploy
railway login
railway up
```

### Environment Variables

**Frontend (.env.production)**
```
VITE_API_URL=https://api.yourdomain.com
VITE_STRIPE_PUBLIC_KEY=pk_live_xxxx
```

**Backend (application-prod.properties)**
```
spring.datasource.url=jdbc:mysql://prod-db:3306/limousine
spring.datasource.username=${DB_USER}
spring.datasource.password=${DB_PASSWORD}
spring.profiles.active=prod
```

---

## 📈 Roadmap

- [x] User authentication and authorization
- [x] Booking system with multi-step workflow
- [x] Driver management
- [x] Real-time tracking
- [ ] Payment gateway integration (Stripe)
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Mobile app (React Native)
- [ ] Advanced analytics
- [ ] Loyalty program
- [ ] Multi-language support
- [ ] Accessibility improvements

---

## 🐛 Known Issues

None currently. Please report issues [here](https://github.com/harishsamala99/Limousine_services/issues)

---

## 📚 Documentation

- [API Documentation](./docs/API.md)
- [Database Schema](./docs/DATABASE.md)
- [Development Guide](./docs/DEVELOPMENT.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/harishsamala99/Limousine_services/issues)
- **Email**: samalaharishkumar@gmail.com
- **LinkedIn**: [linkedin.com/in/samala-harish-kumar](https://linkedin.com/in/samala-harish-kumar)

---

## 📄 License

MIT License - see [LICENSE](LICENSE)

---

## 🎓 Learning Outcomes

- 🧠 Full-stack development with React and Spring Boot
- 🧠 Building scalable RESTful APIs
- ���� JWT authentication and security
- 🧠 Database design and optimization
- 🧠 Real-time data handling
- 🧠 Deployment and DevOps practices
- 🧠 Microservices architecture patterns
- 🧠 Testing and code quality

---

**Last Updated**: May 2026

⭐ If you found this project useful, please star the repository!
