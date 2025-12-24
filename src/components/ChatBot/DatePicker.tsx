import React, { useState, useMemo } from 'react';
import './DatePicker.css';

interface DatePickerProps {
  onSelectDate: (date: Date) => void;
  selectedDate?: Date;
}

export const DatePicker: React.FC<DatePickerProps> = ({ onSelectDate, selectedDate }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const daysArray: (Date | null)[] = [];
    
    // Add empty slots for days before the first day of month
    for (let i = 0; i < firstDay.getDay(); i++) {
      daysArray.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= lastDay.getDate(); day++) {
      daysArray.push(new Date(year, month, day));
    }
    
    return daysArray;
  }, [currentMonth]);

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date: Date) => {
    if (!selectedDate) return false;
    return date.toDateString() === selectedDate.toDateString();
  };

  const isPast = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const handleDateClick = (date: Date | null) => {
    if (date && !isPast(date)) {
      onSelectDate(date);
    }
  };

  return (
    <div className="date-picker">
      <div className="date-picker-header">
        <button 
          className="month-nav-btn" 
          onClick={goToPreviousMonth}
          aria-label="Previous month"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </button>
        <h3 className="month-title">
          {months[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h3>
        <button 
          className="month-nav-btn" 
          onClick={goToNextMonth}
          aria-label="Next month"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>

      <div className="date-picker-days">
        {days.map(day => (
          <div key={day} className="day-name">{day}</div>
        ))}
      </div>

      <div className="date-picker-dates">
        {calendarDays.map((date, index) => (
          <button
            key={index}
            className={`date-cell ${
              date === null ? 'empty' : ''
            } ${
              date && isToday(date) ? 'today' : ''
            } ${
              date && isSelected(date) ? 'selected' : ''
            } ${
              date && isPast(date) ? 'past' : ''
            }`}
            onClick={() => handleDateClick(date)}
            disabled={date === null || isPast(date)}
          >
            {date?.getDate()}
          </button>
        ))}
      </div>

      <div className="date-picker-legend">
        <div className="legend-item">
          <span className="legend-dot today"></span>
          <span>Today</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot selected"></span>
          <span>Selected</span>
        </div>
      </div>
    </div>
  );
};
