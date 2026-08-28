# SETU Health

SETU Health is a full-stack healthcare record application designed to maintain patient information, medical history, allergies, and appointments through REST APIs.

## Project Overview

The project contains:

- **Backend:** Spring Boot REST API
- **Database:** MySQL
- **ORM:** Spring Data JPA / Hibernate
- **Frontend:** React
- **API communication:** Axios
- **Development:** Backend on `localhost:8080`, frontend on `localhost:5173`

## Main Features

### User Registration
- Register a user through the authentication API.
- Supports user roles such as `PATIENT`.

### Patient Management
- Create patients.
- Fetch a patient by ID.
- Fetch patients.

### Medical Records
- Create medical records.
- Fetch a patient's medical history.

### Allergies
- Add allergies for a patient.
- Fetch allergies for a patient.

### Appointments
- Create appointments.
- Fetch appointments for a patient.
- Fetch appointments for a doctor.
- Update appointment status.

## API Endpoints

Base URL:

```text
http://localhost:8080/api
```

### Authentication

```text
POST /auth/register
```

### Patients

```text
POST /patients
GET  /patients
GET  /patients/{id}
```

### Medical Records

```text
POST /medical-records
GET  /medical-records/patient/{patientId}
```

### Allergies

```text
POST /allergies
GET  /allergies/patient/{patientId}
```

### Appointments

```text
POST /appointments
GET  /appointments/patient/{patientId}
GET  /appointments/doctor/{doctorId}
PUT  /appointments/{id}/status?status={status}
```

## Project Structure

```text
setu-health/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       └── java/
│   ├── pom.xml
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

## How to Run

### 1. Start MySQL

Make sure MySQL is running and the database configured by the Spring Boot application is available.

### 2. Start the Backend

Open a terminal:

```bash
cd backend
./mvnw spring-boot:run
```

On Windows, use:

```bash
mvnw.cmd spring-boot:run
```

The backend should run on:

```text
http://localhost:8080
```

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend should run on:

```text
http://localhost:5173
```

## Frontend-Backend Integration

The React frontend communicates with the Spring Boot backend using Axios.

The frontend API client uses:

```text
http://localhost:8080/api
```

CORS is configured to allow the React development server at:

```text
http://localhost:5173
```

## Technologies Used

- Java
- Spring Boot
- Spring MVC
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- React
- JavaScript
- Axios
- REST APIs

## Future Enhancements

The project can be extended with:

- Spring Security
- JWT-based authentication and authorization
- Role-based access control
- Password encryption
- Input validation
- API documentation with Swagger/OpenAPI
- Better frontend authentication flow
- Deployment to a cloud platform

## Interview Focus

The backend is the primary focus of this project. Important backend concepts demonstrated include:

- REST controller design
- Dependency injection
- Service layer
- Repository layer
- JPA entity relationships
- DTO/request objects
- CRUD operations
- Exception handling
- MySQL integration
- CORS
- REST API integration with a frontend


