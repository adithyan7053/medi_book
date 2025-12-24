import axios from 'axios';
import {
  CalendlyEventType,
  CalendlyAvailableTime,
  TimeSlot,
  AppointmentType,
  CalendlyInvitee,
} from '../types';
import { getTimeOfDay } from '../utils/dateTimeHelpers';

const API_BASE_URL = 'https://api.calendly.com';
const API_TOKEN = import.meta.env.VITE_CALENDLY_API_TOKEN;
const USER_URI = import.meta.env.VITE_CALENDLY_USER_URI;

// Create axios instance with auth headers
const calendlyApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Authorization': `Bearer ${API_TOKEN}`,
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch all event types for the user
 */
export async function fetchEventTypes(): Promise<CalendlyEventType[]> {
  try {
    const response = await calendlyApi.get(`/event_types`, {
      params: {
        user: USER_URI,
        active: true,
      },
    });
    return response.data.collection || [];
  } catch (error) {
    console.error('Error fetching event types:', error);
    throw new Error('Failed to fetch event types from Calendly');
  }
}

/**
 * Get event type URI by duration
 */
export async function getEventTypeByDuration(
  duration: number
): Promise<string | null> {
  try {
    const eventTypes = await fetchEventTypes();
    const matchingType = eventTypes.find((et) => et.duration === duration && et.active);
    return matchingType?.uri || null;
  } catch (error) {
    console.error('Error getting event type by duration:', error);
    return null;
  }
}

/**
 * Fetch available time slots for an event type
 */
export async function fetchAvailableSlots(
  appointmentType: AppointmentType,
  startDate: string,
  endDate: string,
  preferredTimeOfDay?: 'morning' | 'afternoon' | 'evening' | 'any'
): Promise<TimeSlot[]> {
  try {
    // First, get the event type URI for this duration
    const eventTypeUri = await getEventTypeByDuration(appointmentType.duration);
    
    if (!eventTypeUri) {
      console.warn(`No event type found for ${appointmentType.duration} minutes`);
      return [];
    }

    const response = await calendlyApi.get(`/event_type_available_times`, {
      params: {
        event_type: eventTypeUri,
        start_time: startDate,
        end_time: endDate,
      },
    });

    const availableTimes: CalendlyAvailableTime[] = response.data.collection || [];
    
    // Convert to TimeSlot format and add reasons
    let slots: TimeSlot[] = availableTimes
      .filter((time) => time.status === 'available')
      .map((time) => {
        const endTime = new Date(time.start_time);
        endTime.setMinutes(endTime.getMinutes() + appointmentType.duration);
        
        let reason = '';
        const timeOfDay = getTimeOfDay(time.start_time);
        
        if (preferredTimeOfDay && preferredTimeOfDay !== 'any') {
          if (timeOfDay.toLowerCase() === preferredTimeOfDay) {
            reason = `${timeOfDay} slot as you requested`;
          } else {
            reason = `${timeOfDay} slot - alternative time`;
          }
        } else {
          reason = `${timeOfDay} slot`;
        }

        return {
          start: time.start_time,
          end: endTime.toISOString(),
          available: true,
          reason,
        };
      });

    // Sort by preference match if specified
    if (preferredTimeOfDay && preferredTimeOfDay !== 'any') {
      slots = slots.sort((a, b) => {
        const aMatches = getTimeOfDay(a.start).toLowerCase() === preferredTimeOfDay;
        const bMatches = getTimeOfDay(b.start).toLowerCase() === preferredTimeOfDay;
        if (aMatches && !bMatches) return -1;
        if (!aMatches && bMatches) return 1;
        return 0;
      });
    }

    return slots.slice(0, 5); // Return top 5 slots
  } catch (error) {
    console.error('Error fetching available slots:', error);
    throw new Error('Failed to fetch available time slots');
  }
}

/**
 * Create a new appointment/booking
 */
export async function createAppointment(
  eventTypeUri: string,
  startTime: string,
  invitee: CalendlyInvitee
): Promise<{ success: boolean; inviteeUri?: string; error?: string }> {
  try {
    // Extract UUID from event type URI
    const eventTypeUuid = eventTypeUri.split('/').pop();
    
    if (!eventTypeUuid) {
      throw new Error('Invalid event type URI');
    }

    const response = await calendlyApi.post('/scheduling/invitees', {
      event_type_uuid: eventTypeUuid,
      start_time: startTime,
      invitee: invitee,
    });

    return {
      success: true,
      inviteeUri: response.data.resource?.uri,
    };
  } catch (error: any) {
    console.error('Error creating appointment:', error.response?.data || error);
    return {
      success: false,
      error: error.response?.data?.message || 'Failed to create appointment',
    };
  }
}

/**
 * Book an appointment with all details
 */
export async function bookAppointment(
  appointmentType: AppointmentType,
  slot: TimeSlot,
  patientInfo: { name: string; email: string; phone: string; reason: string }
): Promise<{ success: boolean; message: string; inviteeUri?: string }> {
  try {
    // Get event type URI
    const eventTypeUri = await getEventTypeByDuration(appointmentType.duration);
    
    if (!eventTypeUri) {
      return {
        success: false,
        message: 'Event type not found for this appointment duration',
      };
    }

    // Create invitee object
    const invitee: CalendlyInvitee = {
      email: patientInfo.email,
      name: patientInfo.name,
      questions_and_answers: [
        {
          question: 'Phone Number',
          answer: patientInfo.phone,
        },
        {
          question: 'Reason for Visit',
          answer: patientInfo.reason,
        },
      ],
    };

    // Create the appointment
    const result = await createAppointment(eventTypeUri, slot.start, invitee);

    if (result.success) {
      return {
        success: true,
        message: 'Appointment booked successfully!',
        inviteeUri: result.inviteeUri,
      };
    } else {
      return {
        success: false,
        message: result.error || 'Failed to book appointment',
      };
    }
  } catch (error) {
    console.error('Error booking appointment:', error);
    return {
      success: false,
      message: 'An error occurred while booking your appointment',
    };
  }
}
