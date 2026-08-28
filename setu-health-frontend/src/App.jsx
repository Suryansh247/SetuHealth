import React, { useEffect, useState } from "react";
import {
  registerUser,
  createPatient,
  getPatient,
  createMedicalRecord,
  getMedicalHistory,
  createAllergy,
  getAllergies,
  createAppointment,
  getPatientAppointments,
  getDoctorAppointments,
  updateAppointmentStatus
} from "./api";

const initialPatientId = 1;
const initialDoctorId = 1;

function App() {
  const [patientId, setPatientId] = useState(initialPatientId);
  const [doctorId, setDoctorId] = useState(initialDoctorId);
  const [patient, setPatient] = useState(null);
  const [history, setHistory] = useState([]);
  const [allergies, setAllergies] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [message, setMessage] = useState("");

  const [register, setRegister] = useState({
    name: "",
    email: "",
    password: "",
    role: "PATIENT"
  });

  const [patientForm, setPatientForm] = useState({
    dateOfBirth: "",
    gender: "",
    phone: "",
    address: "",
    userId: ""
  });

  const [recordForm, setRecordForm] = useState({
    diagnosis: "",
    treatment: "",
    prescription: ""
  });

  const [allergyForm, setAllergyForm] = useState({
    allergen: "",
    reaction: ""
  });

  const [appointmentForm, setAppointmentForm] = useState({
    appointmentDate: "",
    reason: ""
  });

  const notify = (text) => {
    setMessage(text);
    window.setTimeout(() => setMessage(""), 3500);
  };

  const loadPatientData = async (id = patientId) => {
    try {
      const [p, h, a, ap] = await Promise.all([
        getPatient(id),
        getMedicalHistory(id),
        getAllergies(id),
        getPatientAppointments(id)
      ]);
      setPatient(p.data);
      setHistory(h.data);
      setAllergies(a.data);
      setAppointments(ap.data);
    } catch (err) {
      notify(errorText(err));
    }
  };

  useEffect(() => {
    loadPatientData();
    // Backend currently uses development-time open endpoints.
    // JWT can be added later without changing the UI structure.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const errorText = (err) =>
    err?.response?.data?.error ||
    err?.response?.data?.message ||
    err?.response?.data ||
    err?.message ||
    "Request failed";

  const submitRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await registerUser(register);
      notify(`User registered successfully. User ID: ${res.data.id}`);
      setRegister({ name: "", email: "", password: "", role: "PATIENT" });
    } catch (err) {
      notify(errorText(err));
    }
  };

  const submitPatient = async (e) => {
    e.preventDefault();
    try {
      const res = await createPatient({
        ...patientForm,
        userId: Number(patientForm.userId)
      });
      const id = res.data.id;
      setPatientId(id);
      notify(`Patient created. Patient ID: ${id}`);
      setPatientForm({
        dateOfBirth: "",
        gender: "",
        phone: "",
        address: "",
        userId: ""
      });
      loadPatientData(id);
    } catch (err) {
      notify(errorText(err));
    }
  };

  const submitRecord = async (e) => {
    e.preventDefault();
    try {
      await createMedicalRecord({
        ...recordForm,
        patientId: Number(patientId)
      });
      notify("Medical record added.");
      setRecordForm({ diagnosis: "", treatment: "", prescription: "" });
      loadPatientData(patientId);
    } catch (err) {
      notify(errorText(err));
    }
  };

  const submitAllergy = async (e) => {
    e.preventDefault();
    try {
      await createAllergy({
        ...allergyForm,
        patient: { id: Number(patientId) }
      });
      notify("Allergy added.");
      setAllergyForm({ allergen: "", reaction: "" });
      loadPatientData(patientId);
    } catch (err) {
      notify(errorText(err));
    }
  };

  const submitAppointment = async (e) => {
    e.preventDefault();
    try {
      await createAppointment({
        ...appointmentForm,
        patient: { id: Number(patientId) },
        doctor: { id: Number(doctorId) }
      });
      notify("Appointment created.");
      setAppointmentForm({ appointmentDate: "", reason: "" });
      loadPatientData(patientId);
    } catch (err) {
      notify(errorText(err));
    }
  };

  const changeStatus = async (id, status) => {
    try {
      await updateAppointmentStatus(id, status);
      notify(`Appointment ${status.toLowerCase()}.`);
      loadPatientData(patientId);
    } catch (err) {
      notify(errorText(err));
    }
  };

  return (
    <div>
      <header className="topbar">
        <div>
          <div className="brand">SETU Health</div>
          <div className="tagline">Portable medical history for migrant workers</div>
        </div>
        <div className="api-pill">Spring Boot API • localhost:8080</div>
      </header>

      {message && <div className="toast">{message}</div>}

      <main className="container">
        <section className="hero">
          <div>
            <p className="eyebrow">HEALTH RECORD BRIDGE</p>
            <h1>One patient. One portable health history.</h1>
            <p>
              A simple frontend for testing your SETU Health Spring Boot
              backend: registration, patient profiles, medical history,
              allergies and appointments.
            </p>
          </div>
          <div className="hero-card">
            <span>Current patient</span>
            <strong>#{patientId}</strong>
            <button onClick={() => loadPatientData()}>Refresh data</button>
          </div>
        </section>

        <section className="grid two">
          <Card title="1. Register User" subtitle="POST /api/auth/register">
            <form onSubmit={submitRegister}>
              <Input label="Name" value={register.name}
                onChange={(v) => setRegister({...register, name: v})} />
              <Input label="Email" type="email" value={register.email}
                onChange={(v) => setRegister({...register, email: v})} />
              <Input label="Password" type="password" value={register.password}
                onChange={(v) => setRegister({...register, password: v})} />
              <Select label="Role" value={register.role}
                options={["PATIENT", "DOCTOR", "ADMIN"]}
                onChange={(v) => setRegister({...register, role: v})} />
              <button className="primary">Register</button>
            </form>
          </Card>

          <Card title="2. Create Patient" subtitle="POST /api/patients">
            <form onSubmit={submitPatient}>
              <div className="form-row">
                <Input label="Date of birth" type="date" value={patientForm.dateOfBirth}
                  onChange={(v) => setPatientForm({...patientForm, dateOfBirth: v})} />
                <Select label="Gender" value={patientForm.gender}
                  options={["MALE", "FEMALE", "OTHER"]}
                  onChange={(v) => setPatientForm({...patientForm, gender: v})} />
              </div>
              <Input label="Phone" value={patientForm.phone}
                onChange={(v) => setPatientForm({...patientForm, phone: v})} />
              <Input label="Address" value={patientForm.address}
                onChange={(v) => setPatientForm({...patientForm, address: v})} />
              <Input label="User ID" type="number" value={patientForm.userId}
                onChange={(v) => setPatientForm({...patientForm, userId: v})} />
              <button className="primary">Create Patient</button>
            </form>
          </Card>
        </section>

        <section className="section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">PATIENT DASHBOARD</p>
              <h2>{patient?.name || patient?.user?.name || `Patient #${patientId}`}</h2>
            </div>
            <div className="id-controls">
              <label>Patient ID
                <input type="number" value={patientId}
                  onChange={(e) => setPatientId(Number(e.target.value))} />
              </label>
              <label>Doctor ID
                <input type="number" value={doctorId}
                  onChange={(e) => setDoctorId(Number(e.target.value))} />
              </label>
              <button onClick={() => loadPatientData()}>Load</button>
            </div>
          </div>

          <div className="stats">
            <Stat label="Medical records" value={history.length} />
            <Stat label="Allergies" value={allergies.length} />
            <Stat label="Appointments" value={appointments.length} />
          </div>
        </section>

        <section className="grid two">
          <Card title="Medical History" subtitle={`GET /api/medical-records/patient/${patientId}`}>
            <form onSubmit={submitRecord}>
              <Input label="Diagnosis" value={recordForm.diagnosis}
                onChange={(v) => setRecordForm({...recordForm, diagnosis: v})} />
              <Input label="Treatment" value={recordForm.treatment}
                onChange={(v) => setRecordForm({...recordForm, treatment: v})} />
              <Input label="Prescription" value={recordForm.prescription}
                onChange={(v) => setRecordForm({...recordForm, prescription: v})} />
              <button className="primary">Add Medical Record</button>
            </form>
            <List>
              {history.map((r) => (
                <Item key={r.id}>
                  <div>
                    <strong>{r.diagnosis}</strong>
                    <span>{r.treatment}</span>
                    <small>{r.prescription || "No prescription"}</small>
                  </div>
                  <time>{r.visitDate || ""}</time>
                </Item>
              ))}
            </List>
          </Card>

          <Card title="Allergies" subtitle={`GET /api/allergies/patient/${patientId}`}>
            <form onSubmit={submitAllergy}>
              <Input label="Allergen" value={allergyForm.allergen}
                onChange={(v) => setAllergyForm({...allergyForm, allergen: v})} />
              <Input label="Reaction" value={allergyForm.reaction}
                onChange={(v) => setAllergyForm({...allergyForm, reaction: v})} />
              <button className="primary">Add Allergy</button>
            </form>
            <List>
              {allergies.map((a) => (
                <Item key={a.id}>
                  <div>
                    <strong>{a.allergen}</strong>
                    <span>{a.reaction}</span>
                  </div>
                </Item>
              ))}
            </List>
          </Card>
        </section>

        <section className="section">
          <Card title="Appointments" subtitle="/api/appointments">
            <form className="appointment-form" onSubmit={submitAppointment}>
              <Input label="Date & time" type="datetime-local"
                value={appointmentForm.appointmentDate}
                onChange={(v) => setAppointmentForm({...appointmentForm, appointmentDate: v})} />
              <Input label="Reason" value={appointmentForm.reason}
                onChange={(v) => setAppointmentForm({...appointmentForm, reason: v})} />
              <button className="primary">Book Appointment</button>
            </form>

            <List>
              {appointments.map((a) => (
                <Item key={a.id}>
                  <div>
                    <strong>Appointment #{a.id}</strong>
                    <span>{a.reason}</span>
                    <small>{a.appointmentDate}</small>
                  </div>
                  <div className="status-actions">
                    <span className={`status ${String(a.status || "").toLowerCase()}`}>
                      {a.status}
                    </span>
                    {String(a.status).toUpperCase() !== "APPROVED" &&
                      String(a.status).toUpperCase() !== "COMPLETED" && (
                      <button onClick={() => changeStatus(a.id, "APPROVED")}>Approve</button>
                    )}
                    {String(a.status).toUpperCase() === "APPROVED" && (
                      <button onClick={() => changeStatus(a.id, "COMPLETED")}>Complete</button>
                    )}
                  </div>
                </Item>
              ))}
            </List>
          </Card>
        </section>

        <footer>
          SETU Health • Frontend for backend/API testing • Security/JWT can be added later
        </footer>
      </main>
    </div>
  );
}

function Card({ title, subtitle, children }) {
  return (
    <div className="card">
      <div className="card-title">
        <div>
          <h3>{title}</h3>
          <small>{subtitle}</small>
        </div>
      </div>
      {children}
    </div>
  );
}

function Input({ label, value, onChange, type = "text" }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input type={type} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function Select({ label, value, options, onChange }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((x) => <option key={x}>{x}</option>)}
      </select>
    </label>
  );
}

function List({ children }) {
  return <div className="list">{children}</div>;
}

function Item({ children }) {
  return <div className="list-item">{children}</div>;
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default App;