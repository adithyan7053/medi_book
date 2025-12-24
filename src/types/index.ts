// Appointment Types
export interface AppointmentType {
  id: string;
  name: string;
  duration: number; // in minutes
  description: string;
  calendlyEventTypeUri?: string;
  color: string;
  icon: string;
}

// Conversation Message
export interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  data?: any; // For storing structured data like appointment types, slots, etc.
}

// Conversation Phase
export type ConversationPhase = 
  | 'greeting'
  | 'selecting_type'
  | 'selecting_date'
  | 'selecting_date_preference'
  | 'showing_slots'
  | 'collecting_info'
  | 'confirming'
  | 'completed';

// Time Slot
export interface TimeSlot {
  start: string; // ISO 8601 format
  end: string;
  available: boolean;
  reason?: string; // Why this slot is recommended
}

// Patient Information
export interface PatientInfo {
  name: string;
  email: string;
  phone: string;
  reason: string;
}

// Booking Details
export interface BookingDetails {
  appointmentType: AppointmentType;
  slot: TimeSlot;
  patientInfo: PatientInfo;
}

// Calendly API Types
export interface CalendlyEventType {
  uri: string;
  name: string;
  duration: number;
  scheduling_url: string;
  active: boolean;
}

export interface CalendlyAvailableTime {
  start_time: string;
  invitees_remaining: number;
  status: string;
}

export interface CalendlyInvitee {
  email: string;
  name: string;
  questions_and_answers?: Array<{
    question: string;
    answer: string;
  }>;
}

export interface CalendlySchedulingRequest {
  event_type_uuid: string;
  start_time: string;
  invitee: CalendlyInvitee;
}

// Conversation State
export interface ConversationState {
  phase: ConversationPhase;
  messages: Message[];
  selectedAppointmentType?: AppointmentType;
  preferredDate?: string;
  preferredTimeOfDay?: 'morning' | 'afternoon' | 'evening' | 'any';
  availableSlots: TimeSlot[];
  selectedSlot?: TimeSlot;
  patientInfo?: Partial<PatientInfo>;
  retryCount: number;
}
