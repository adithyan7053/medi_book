import { AppointmentType } from '../types';

export const APPOINTMENT_TYPES: AppointmentType[] = [
  {
    id: 'general',
    name: 'General Consultation',
    duration: 30,
    description: 'Routine checkup and general health concerns',
    color: '#3B82F6',
    icon: '🩺',
  },
  {
    id: 'followup',
    name: 'Follow-up',
    duration: 15,
    description: 'Follow-up visit for ongoing treatment',
    color: '#10B981',
    icon: '📋',
  },
  {
    id: 'physical',
    name: 'Physical Exam',
    duration: 45,
    description: 'Comprehensive physical examination',
    color: '#8B5CF6',
    icon: '🏥',
  },
  {
    id: 'specialist',
    name: 'Specialist Consultation',
    duration: 60,
    description: 'Consultation with specialized medical care',
    color: '#F59E0B',
    icon: '👨‍⚕️',
  },
];

export const TIME_OF_DAY_PREFERENCES = [
  { value: 'morning', label: 'Morning (9 AM - 12 PM)', emoji: '🌅' },
  { value: 'afternoon', label: 'Afternoon (12 PM - 5 PM)', emoji: '☀️' },
  { value: 'evening', label: 'Evening (5 PM - 8 PM)', emoji: '🌆' },
  { value: 'any', label: 'Any time works', emoji: '⏰' },
];
