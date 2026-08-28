import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json"
  }
});

export const registerUser = (data) =>
  api.post("/auth/register", data);

export const createPatient = (data) =>
  api.post("/patients", data);

export const getPatient = (id) =>
  api.get(`/patients/${id}`);

export const getPatients = () =>
  api.get("/patients");

export const createMedicalRecord = (data) =>
  api.post("/medical-records", data);

export const getMedicalHistory = (patientId) =>
  api.get(`/medical-records/patient/${patientId}`);

export const createAllergy = (data) =>
  api.post("/allergies", data);

export const getAllergies = (patientId) =>
  api.get(`/allergies/patient/${patientId}`);

export const createAppointment = (data) =>
  api.post("/appointments", data);

export const getPatientAppointments = (patientId) =>
  api.get(`/appointments/patient/${patientId}`);

export const getDoctorAppointments = (doctorId) =>
  api.get(`/appointments/doctor/${doctorId}`);

export const updateAppointmentStatus = (id, status) =>
  api.put(
    `/appointments/${id}/status?status=${encodeURIComponent(status)}`
  );

export default api;