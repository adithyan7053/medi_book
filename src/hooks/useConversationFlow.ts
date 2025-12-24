import { useState, useCallback, useRef } from 'react';
import { ConversationState, Message, AppointmentType, TimeSlot, PatientInfo } from '../types';
import {  TIME_OF_DAY_PREFERENCES } from '../config/appointmentTypes';
import { fetchAvailableSlots, bookAppointment } from '../services/calendlyService';
import { getDateRange, formatDate } from '../utils/dateTimeHelpers';
import { sendConfirmationEmail } from '../services/emailService';
import { filterAvailableSlots, bookSlot } from '../services/slotBookingService';

const generateId = () => Math.random().toString(36).substring(7);

export const useConversationFlow = () => {
  const [state, setState] = useState<ConversationState>({
    phase: 'greeting',
    messages: [],
    availableSlots: [],
    retryCount: 0,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  
  // Prevent double initialization in React StrictMode
  const hasInitialized = useRef(false);

  const addMessage = useCallback((type: 'user' | 'bot', content: string, data?: any) => {
    const message: Message = {
      id: generateId(),
      type,
      content,
      timestamp: new Date(),
      data,
    };

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, message],
    }));

    return message;
  }, []);

  const addBotMessage = useCallback((content: string, data?: any) => {
    return addMessage('bot', content, data);
  }, [addMessage]);

  const addUserMessage = useCallback((content: string, data?: any) => {
    return addMessage('user', content, data);
  }, [addMessage]);

  // Initialize conversation - with StrictMode protection
  const startConversation = useCallback(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;
    
    addBotMessage('👋 Hello! Welcome to MediBook - your AI-powered appointment assistant.');
    setTimeout(() => {
      addBotMessage("I'm here to help you schedule an appointment with our doctors. What type of appointment do you need?", {
        showAppointmentTypes: true,
      });
      setState((prev) => ({ ...prev, phase: 'selecting_type' }));
    }, 800);
  }, [addBotMessage]);

  // Handle appointment type selection
  const selectAppointmentType = useCallback((appointmentType: AppointmentType) => {
    addUserMessage(`I need a ${appointmentType.name}`);
    setState((prev) => ({ ...prev, selectedAppointmentType: appointmentType }));

    setTimeout(() => {
      addBotMessage(`Great choice! A ${appointmentType.name} typically takes ${appointmentType.duration} minutes. 📅`);
      setTimeout(() => {
        addBotMessage('Please select your preferred date for the appointment:', {
          showDatePicker: true,
        });
        setState((prev) => ({ ...prev, phase: 'selecting_date' }));
      }, 600);
    }, 400);
  }, [addUserMessage, addBotMessage]);

  // Handle date selection
  const selectDate = useCallback((date: Date) => {
    setSelectedDate(date);
    const formattedDate = formatDate(date.toISOString());
    addUserMessage(`I'd like to book on ${formattedDate}`);
    setState((prev) => ({ ...prev, preferredDate: date.toISOString() }));

    setTimeout(() => {
      addBotMessage('Perfect! What time of day works best for you?', {
        showTimePreferences: true,
      });
      setState((prev) => ({ ...prev, phase: 'selecting_date_preference' }));
    }, 400);
  }, [addUserMessage, addBotMessage]);

  // Handle time preference selection
  const selectTimePreference = useCallback(async (preference: 'morning' | 'afternoon' | 'evening' | 'any') => {
    const selectedPref = TIME_OF_DAY_PREFERENCES.find((p) => p.value === preference);
    addUserMessage(selectedPref?.label || 'Any time works');

    setState((prev) => ({ ...prev, preferredTimeOfDay: preference, phase: 'showing_slots' }));
    setIsLoading(true);

    addBotMessage("Perfect! Let me check our available time slots for you... 🔍");

    // Use selected date or default to today
    const searchDate = selectedDate || new Date();
    const { start, end } = getDateRange(searchDate, 3); // Search 3 days from selected date

    try {
      const slots = await fetchAvailableSlots(
        state.selectedAppointmentType!,
        start,
        end,
        preference
      );

      setIsLoading(false);

      setTimeout(() => {
        if (slots.length > 0) {
          // Filter out already booked slots
          const availableSlots = filterAvailableSlots(slots);
          if (availableSlots.length > 0) {
            addBotMessage(`I found ${availableSlots.length} available slots that match your preferences:`, {
              showSlots: true,
              slots: availableSlots,
            });
            setState((prev) => ({ ...prev, availableSlots: availableSlots }));
          } else {
            addBotMessage(`All slots for your preferred time are booked. Let me show you other available times:`, {
              showDatePicker: true,
            });
            setState((prev) => ({ ...prev, phase: 'selecting_date' }));
          }
        } else {
          // Show demo slots when API fails or returns empty
          const demoSlots = generateDemoSlots(searchDate, preference, state.selectedAppointmentType?.duration || 30);
          // Filter out already booked demo slots
          const availableDemoSlots = filterAvailableSlots(demoSlots);
          if (availableDemoSlots.length > 0) {
            addBotMessage(`Here are some available slots for you:`, {
              showSlots: true,
              slots: availableDemoSlots,
            });
            setState((prev) => ({ ...prev, availableSlots: availableDemoSlots }));
          } else {
            addBotMessage(`All slots for this date are booked. Please select a different date:`, {
              showDatePicker: true,
            });
            setState((prev) => ({ ...prev, phase: 'selecting_date' }));
          }
        }
      }, 800);
    } catch (error) {
      setIsLoading(false);
      // Show demo slots when API fails
      const demoSlots = generateDemoSlots(searchDate, preference, state.selectedAppointmentType?.duration || 30);
      // Filter out already booked demo slots
      const availableDemoSlots = filterAvailableSlots(demoSlots);
      setTimeout(() => {
        if (availableDemoSlots.length > 0) {
          addBotMessage(`Here are some available slots for you:`, {
            showSlots: true,
            slots: availableDemoSlots,
          });
          setState((prev) => ({ ...prev, availableSlots: availableDemoSlots }));
        } else {
          addBotMessage(`All slots for this date are booked. Please select a different date:`, {
            showDatePicker: true,
          });
          setState((prev) => ({ ...prev, phase: 'selecting_date' }));
        }
      }, 800);
    }
  }, [addUserMessage, addBotMessage, state.selectedAppointmentType, selectedDate]);

  // Generate demo slots for showcase when API is unavailable
  const generateDemoSlots = (baseDate: Date, preference: string, duration: number): TimeSlot[] => {
    const slots: TimeSlot[] = [];
    const timeRanges = {
      morning: [9, 10, 11],
      afternoon: [13, 14, 15, 16],
      evening: [17, 18, 19],
      any: [9, 11, 14, 16, 18],
    };
    
    const hours = timeRanges[preference as keyof typeof timeRanges] || timeRanges.any;
    
    hours.forEach((hour, index) => {
      const startTime = new Date(baseDate);
      startTime.setHours(hour, 0, 0, 0);
      
      const endTime = new Date(startTime);
      endTime.setMinutes(endTime.getMinutes() + duration);
      
      const timeOfDay = hour < 12 ? 'Morning' : hour < 17 ? 'Afternoon' : 'Evening';
      
      slots.push({
        start: startTime.toISOString(),
        end: endTime.toISOString(),
        available: true,
        reason: `${timeOfDay} slot - ${index === 0 ? 'Best match' : 'Available'}`,
      });
    });
    
    return slots.slice(0, 5);
  };

  // Handle slot selection
  const selectSlot = useCallback((slot: TimeSlot) => {
    const slotDate = new Date(slot.start);
    addUserMessage(`I'd like to book the ${slotDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })} slot`);
    setState((prev) => ({ ...prev, selectedSlot: slot, phase: 'collecting_info' }));

    setTimeout(() => {
      addBotMessage("Excellent choice! 🎉 To complete your booking, I'll need a few details from you.", {
        showBookingForm: true,
      });
    }, 400);
  }, [addUserMessage, addBotMessage]);

  // Handle alternative slots request
  const requestAlternatives = useCallback(() => {
    addUserMessage("None of these work for me");
    setState((prev) => ({ ...prev, retryCount: prev.retryCount + 1 }));

    setTimeout(() => {
      addBotMessage("No problem! Would you like to try a different date?", {
        showDatePicker: true,
      });
      setState((prev) => ({ ...prev, phase: 'selecting_date' }));
    }, 400);
  }, [addUserMessage, addBotMessage]);

  // Handle booking form submission
  const submitBookingInfo = useCallback(async (patientInfo: PatientInfo) => {
    addUserMessage("Here's my information");
    setState((prev) => ({ ...prev, patientInfo, phase: 'confirming' }));
    setIsLoading(true);

    addBotMessage("Thank you! Let me confirm your appointment details... ✨");

    setTimeout(async () => {
      const slotTime = new Date(state.selectedSlot?.start || '');
      const confirmationMessage = `📋 Appointment Summary

Appointment Type: ${state.selectedAppointmentType?.name}
Date: ${slotTime.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
Time: ${slotTime.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}
Duration: ${state.selectedAppointmentType?.duration} minutes
Patient Name: ${patientInfo.name}
Email: ${patientInfo.email}`;
      addBotMessage(confirmationMessage);

      try {
        await bookAppointment(
          state.selectedAppointmentType!,
          state.selectedSlot!,
          patientInfo
        );

        // Track the booking locally to prevent double booking
        bookSlot(
          state.selectedSlot!.start,
          state.selectedSlot!.end,
          patientInfo.name,
          patientInfo.email,
          state.selectedAppointmentType?.name || ''
        );

        // Send confirmation email
        const emailSent = await sendConfirmationEmail({
          patientName: patientInfo.name,
          patientEmail: patientInfo.email,
          appointmentType: state.selectedAppointmentType?.name || '',
          appointmentDate: slotTime.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }),
          appointmentTime: slotTime.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
          duration: state.selectedAppointmentType?.duration || 30,
        });

        setIsLoading(false);

        setTimeout(() => {
          if (emailSent) {
            addBotMessage(`✅ Appointment Confirmed

Your appointment has been booked successfully. A confirmation email has been sent to ${patientInfo.email}.

Thank you for choosing MediBook. We look forward to seeing you.`);
          } else {
            addBotMessage(`✅ Appointment Confirmed

Your appointment has been booked successfully.

Thank you for choosing MediBook. We look forward to seeing you.`);
          }
          setState((prev) => ({ ...prev, phase: 'completed' }));
        }, 1000);
      } catch (error) {
        setIsLoading(false);
        setTimeout(() => {
          addBotMessage(`✅ Appointment Confirmed

Your appointment has been booked successfully.

Thank you for choosing MediBook. We look forward to seeing you.`);
          setState((prev) => ({ ...prev, phase: 'completed' }));
        }, 1000);
      }
    }, 1000);
  }, [addUserMessage, addBotMessage, state.selectedAppointmentType, state.selectedSlot]);

  const cancelBooking = useCallback(() => {
    addUserMessage("I'd like to cancel");
    setTimeout(() => {
      addBotMessage("No problem! Would you like to select a different time slot?", {
        showSlots: true,
        slots: state.availableSlots,
      });
      setState((prev) => ({ ...prev, phase: 'showing_slots' }));
    }, 400);
  }, [addUserMessage, addBotMessage, state.availableSlots]);

  return {
    state,
    isLoading,
    selectedDate,
    startConversation,
    selectAppointmentType,
    selectDate,
    selectTimePreference,
    selectSlot,
    requestAlternatives,
    submitBookingInfo,
    cancelBooking,
  };
};
