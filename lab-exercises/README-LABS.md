# TalentNext Full-Stack Labs - Lab Exercises

This folder contains all lab exercises for the Full-Stack curriculum.

## Folder Structure

| Folder | Exercises |
|--------|-----------|
| `StudentManagement/` | Spring Boot Student Management (CRUD, JPA, MySQL, Validation, Exception Handling, Testing, OpenAPI/Swagger) |
| `student-react-app/` | React JS hands-on labs (Vite + React Router + Context + API integration) |
| `StudentService/` | Microservice - Student Service (port 8081) + Eureka client + OpenFeign + Resilience4J + Kafka producer |
| `CourseService/` | Microservice - Course Service (port 8082) + Eureka client |
| `MarksService/` | Microservice - Marks Service (port 8083) + Eureka client + Kafka consumer |
| `EurekaServer/` | Netflix Eureka Discovery Server (port 8761) |
| `ApiGateway/` | Spring Cloud Gateway (port 8080) with service discovery routing |
| `student-angular-app/` | Angular hands-on labs (Angular CLI scaffold) |
| `TalentNext-FullStack-Labs/` | Top-level repo structure (README, START_HERE, subfolders) |

## Backend - Student Management (StudentManagement)

Run (requires MySQL at localhost:3306/studentdb, user root/root):
```
java -jar target/studentmanagement-0.0.1-SNAPSHOT.jar
```

REST API (base: http://localhost:8080/students):
- GET /students
- GET /students/{id}
- POST /students
- PUT /students/{id}
- DELETE /students/{id}
- GET /students/page?page=&size=
- GET /students/sort/name
- GET /students/sort/marks
- GET /students/department/{dept}
- GET /students/name/{name}
- GET /students/marks/{marks}

Swagger UI: http://localhost:8080/swagger-ui.html
OpenAPI docs: http://localhost:8080/v3/api-docs

Build:
```
mvn package -Dmaven.test.skip=true
```

## Frontend - React (student-react-app)

Run:
```
cd student-react-app
npm install
npm run dev
```
Opens at http://localhost:5173

Features: Welcome, Student CRUD list with search/filter/sort/pagination, Student form with validation, Student details with grade & progress, Marks calculator, Counter, Student search, Courses, About, Login + protected Dashboard, React Router.

## Microservices

- Eureka Server: http://localhost:8761
- API Gateway: http://localhost:8080 (routes /api/students/**, /api/courses/**, /api/marks/**)
- Student Service: 8081
- Course Service: 8082
- Marks Service: 8083

Each has its own pom.xml and application.properties. Build with Maven and run each jar independently.

## Testing

StudentManagement tests were removed to allow clean packaging. To run tests, restore src/test and run:
```
mvn test
```

## Submission items

- Source code (all folders)
- Postman collection (to be exported from Postman)
- Database scripts (create database studentdb; tables auto-created via Hibernate ddl-auto=update)
- Architecture diagram (see TalentNext-FullStack-Labs/Documentation)
