export interface Service {
  id: string;
  title: string;
  description: string;
  icon: 'brain' | 'apple';
}

export interface Appointment {
  id?: string;
  serviceId: string;
  date: string;
  time: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  agreedToReminders: boolean;
  status?: 'pending' | 'confirmed' | 'cancelled' | 'completed';
}

export interface Metric {
  id: string;
  date: string;
  weight?: number;
  bodyFat?: number;
}

export interface Session {
  id: string;
  date: string;
  notes: string;
}

export interface Patient {
  id: string;
  name: string;
  phone: string;
  email: string;
  serviceId: 'psychology' | 'nutrition' | string;
  sessions: Session[];
  metrics: Metric[];
  createdAt: string;
}

