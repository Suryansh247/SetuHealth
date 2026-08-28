# SETU Health Frontend

React + Vite frontend for testing the SETU Health Spring Boot backend.

## Requirements

- Node.js 18+ (Node 20+ recommended)
- Spring Boot backend running on `http://localhost:8080`
- MySQL backend running


Open the URL Vite prints, normally:

http://localhost:5173

## Backend connection

The API base URL is in:

`src/api.js`

Current value:

`http://localhost:8080/api`

If your backend runs on another port, change `baseURL` there.

## Expected existing backend endpoints

- POST `/api/auth/register`
- POST `/api/patients`
- GET `/api/patients/{id}`
- POST `/api/medical-records`
- GET `/api/medical-records/patient/{patientId}`
- POST `/api/allergies`
- GET `/api/allergies/patient/{patientId}`
- POST `/api/appointments`
- GET `/api/appointments/patient/{patientId}`
- PUT `/api/appointments/{id}/status?status=APPROVED`
- PUT `/api/appointments/{id}/status?status=COMPLETED`
