# Real Estate Property Management System

## Backend Microservices (Spring Boot 3)
- `eureka-server` - Netflix Eureka Discovery (port 8761)
- `api-gateway` - Spring Cloud Gateway (port 8080)
- `auth-service` - Customer & Agent Registration/Login (port 8081)
- `user-service` - User profiles (port 8083)
- `property-service` - Property Listing, Search, Filtering (port 8082)
- `search-service` - Search service (port 8085)
- `enquiry-service` - Property Enquiry Management (port 8084)
- `visit-service` - Site Visit Scheduling (port 8086)
- `notification-service` - Notifications (port 8087)

Database: MySQL `realestatedb` (user root/root)

## Frontend (React + Vite)
- `frontend/` - React app with React Router

Run frontend:
```
cd frontend
npm install
npm run dev
# http://localhost:5174
```

## Case Study
Customer searches "2BHK apartment in Vijayawada" → views property details → submits enquiry → schedules site visit with agent.
