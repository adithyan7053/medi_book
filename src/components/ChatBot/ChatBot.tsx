import React, { useEffect, useRef } from 'react';
import { useConversationFlow } from '../../hooks/useConversationFlow';
import { ChatMessage } from './ChatMessage';
import { AppointmentTypeCard } from './AppointmentTypeCard';
import { SlotRecommendation } from './SlotRecommendation';
import { BookingForm } from './BookingForm';
import { DatePicker } from './DatePicker';
import { LoadingSpinner } from '../UI/LoadingSpinner';
import { Button } from '../UI/Button';
import { APPOINTMENT_TYPES, TIME_OF_DAY_PREFERENCES } from '../../config/appointmentTypes';
import './ChatBot.css';

export const ChatBot: React.FC = () => {
  const {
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
  } = useConversationFlow();

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startConversation();
  }, [startConversation]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.messages, isLoading]);

  return (
    <div className="chatbot-container glassmorphic">
      <div className="chatbot-header">
        <div className="header-content">
          <div className="header-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
            </svg>
          </div>
          <div className="header-text">
            <h2>Medical Assistant</h2>
            <p>Powered by AI • Available 24/7</p>
          </div>
          <div className="header-status">
            <span className="status-dot"></span>
            Online
          </div>
        </div>
      </div>

      <div className="chatbot-messages">
        {state.messages.map((message) => (
          <div key={message.id} className="message-wrapper">
            <ChatMessage message={message} />

            {/* Show appointment type selection */}
            {message.data?.showAppointmentTypes && (
              <div className="interactive-section appointment-types-grid">
                {APPOINTMENT_TYPES.map((type) => (
                  <AppointmentTypeCard
                    key={type.id}
                    appointmentType={type}
                    onSelect={selectAppointmentType}
                  />
                ))}
              </div>
            )}

            {/* Show date picker */}
            {message.data?.showDatePicker && (
              <div className="interactive-section date-picker-section">
                <DatePicker 
                  onSelectDate={selectDate}
                  selectedDate={selectedDate}
                />
              </div>
            )}

            {/* Show time preference selection */}
            {message.data?.showTimePreferences && (
              <div className="interactive-section time-preferences-section">
                <div className="time-preferences">
                  {TIME_OF_DAY_PREFERENCES.map((pref) => (
                    <Button
                      key={pref.value}
                      onClick={() => selectTimePreference(pref.value as any)}
                      variant="outline"
                      className="time-pref-button"
                    >
                      <span className="pref-emoji">{pref.emoji}</span>
                      <span className="pref-label">{pref.label}</span>
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Show available slots */}
            {message.data?.showSlots && message.data?.slots && (
              <div className="interactive-section slots-section">
                <SlotRecommendation
                  slots={message.data.slots}
                  onSelectSlot={selectSlot}
                  onRequestAlternatives={requestAlternatives}
                />
              </div>
            )}

            {/* Show booking form */}
            {message.data?.showBookingForm && (
              <div className="interactive-section form-section">
                <BookingForm onSubmit={submitBookingInfo} onCancel={cancelBooking} />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="loading-container">
            <div className="typing-indicator">
              <LoadingSpinner size="sm" />
              <span>Assistant is typing...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="chatbot-footer">
        <div className="footer-content">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          <span>Your information is protected and secure</span>
        </div>
      </div>
    </div>
  );
};
