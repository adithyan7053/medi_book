/**
 * Local Slot Booking Service
 * Tracks booked slots in localStorage to prevent double bookings
 */

const STORAGE_KEY = 'medibook_booked_slots';

export interface BookedSlot {
  slotStart: string;
  slotEnd: string;
  patientEmail: string;
  patientName: string;
  appointmentType: string;
  bookedAt: string;
}

/**
 * Get all booked slots from localStorage
 */
export const getBookedSlots = (): BookedSlot[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch {
    return [];
  }
};

/**
 * Check if a specific slot is already booked
 */
export const isSlotBooked = (slotStart: string): boolean => {
  const bookedSlots = getBookedSlots();
  return bookedSlots.some(slot => slot.slotStart === slotStart);
};

/**
 * Book a slot (add to localStorage)
 */
export const bookSlot = (
  slotStart: string,
  slotEnd: string,
  patientName: string,
  patientEmail: string,
  appointmentType: string
): boolean => {
  try {
    // Check if already booked
    if (isSlotBooked(slotStart)) {
      return false;
    }

    const bookedSlots = getBookedSlots();
    const newBooking: BookedSlot = {
      slotStart,
      slotEnd,
      patientName,
      patientEmail,
      appointmentType,
      bookedAt: new Date().toISOString(),
    };

    bookedSlots.push(newBooking);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookedSlots));
    return true;
  } catch (error) {
    console.error('Error booking slot:', error);
    return false;
  }
};

/**
 * Filter out already booked slots from available slots
 */
export const filterAvailableSlots = <T extends { start: string }>(slots: T[]): T[] => {
  const bookedSlots = getBookedSlots();
  const bookedStarts = new Set(bookedSlots.map(s => s.slotStart));
  return slots.filter(slot => !bookedStarts.has(slot.start));
};

/**
 * Get all bookings (for admin/display purposes)
 */
export const getAllBookings = (): BookedSlot[] => {
  return getBookedSlots();
};

/**
 * Clear all bookings (for testing/reset)
 */
export const clearAllBookings = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
