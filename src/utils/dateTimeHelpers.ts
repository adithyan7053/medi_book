/**
 * Format date to readable string
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Format time to readable string
 */
export function formatTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Format date and time together
 */
export function formatDateTime(dateString: string): string {
  return `${formatDate(dateString)} at ${formatTime(dateString)}`;
}

/**
 * Get day of week from date string
 */
export function getDayOfWeek(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { weekday: 'long' });
}

/**
 * Check if a time is in the morning
 */
export function isMorning(dateString: string): boolean {
  const hour = new Date(dateString).getHours();
  return hour >= 9 && hour < 12;
}

/**
 * Check if a time is in the afternoon
 */
export function isAfternoon(dateString: string): boolean {
  const hour = new Date(dateString).getHours();
  return hour >= 12 && hour < 17;
}

/**
 * Check if a time is in the evening
 */
export function isEvening(dateString: string): boolean {
  const hour = new Date(dateString).getHours();
  return hour >= 17 && hour < 21;
}

/**
 * Get time of day label
 */
export function getTimeOfDay(dateString: string): string {
  if (isMorning(dateString)) return 'Morning';
  if (isAfternoon(dateString)) return 'Afternoon';
  if (isEvening(dateString)) return 'Evening';
  return 'Night';
}

/**
 * Add days to a date
 */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Format date for API (YYYY-MM-DD)
 */
export function formatDateForAPI(date: Date): string {
  return date.toISOString().split('T')[0];
}

/**
 * Get date range for next N days
 */
export function getDateRange(startDate: Date, days: number): { start: string; end: string } {
  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);
  
  const end = addDays(start, days);
  end.setHours(23, 59, 59, 999);
  
  return {
    start: start.toISOString(),
    end: end.toISOString(),
  };
}
