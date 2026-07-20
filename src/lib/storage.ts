import { Appointment, Patient, Session, Metric } from '../types';

const STORAGE_KEY = 'clinica_demo_patients';
const APPOINTMENTS_KEY = 'clinica_demo_appointments';

// Helper to seed data if empty
export const seedInitialData = () => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    const seedPatients: Patient[] = [
      {
        id: 'p1',
        name: 'Ana Silva',
        phone: '(32) 98888-1111',
        email: 'ana@exemplo.com',
        serviceId: 'psychology',
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        sessions: [
          { id: 's1', date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Primeira sessão. Paciente relatou ansiedade moderada.' },
          { id: 's2', date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Melhora no sono. Continuar exercícios de respiração.' },
        ],
        metrics: [],
      },
      {
        id: 'p2',
        name: 'Carlos Mendes',
        phone: '(32) 97777-2222',
        email: 'carlos@exemplo.com',
        serviceId: 'nutrition',
        createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
        sessions: [
          { id: 's3', date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Avaliação inicial. Objetivo: hipertrofia.' },
          { id: 's4', date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Ajuste de macronutrientes. Boa adesão à dieta.' },
        ],
        metrics: [
          { id: 'm1', date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(), weight: 75.5, bodyFat: 18.2 },
          { id: 'm2', date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), weight: 76.8, bodyFat: 17.5 },
          { id: 'm3', date: new Date().toISOString(), weight: 77.2, bodyFat: 16.8 },
        ],
      }
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedPatients));
  }

  if (!localStorage.getItem(APPOINTMENTS_KEY)) {
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify([]));
  }
};

export const getPatients = (): Patient[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const getPatient = (id: string): Patient | undefined => {
  const patients = getPatients();
  return patients.find(p => p.id === id);
};

export const savePatient = (patient: Patient) => {
  const patients = getPatients();
  const existingIndex = patients.findIndex(p => p.id === patient.id);
  
  if (existingIndex >= 0) {
    patients[existingIndex] = patient;
  } else {
    patients.push(patient);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
};

export const saveAppointment = (appointment: Appointment) => {
  const data = localStorage.getItem(APPOINTMENTS_KEY);
  const appointments: Appointment[] = data ? JSON.parse(data) : [];
  
  appointments.push({
    ...appointment,
    id: `apt_${Date.now()}`,
    status: 'pending'
  });
  
  localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
  
  // Create patient record automatically if it doesn't exist
  const patients = getPatients();
  const existingPatient = patients.find(p => p.phone === appointment.patientPhone);
  
  if (!existingPatient) {
    const newPatient: Patient = {
      id: `pat_${Date.now()}`,
      name: appointment.patientName,
      phone: appointment.patientPhone,
      email: appointment.patientEmail,
      serviceId: appointment.serviceId,
      createdAt: new Date().toISOString(),
      sessions: [],
      metrics: [],
    };
    savePatient(newPatient);
  }
};

export const getAppointments = (): Appointment[] => {
  const data = localStorage.getItem(APPOINTMENTS_KEY);
  return data ? JSON.parse(data) : [];
};
