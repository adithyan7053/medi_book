import React, { useRef, useEffect } from 'react';
import { AppointmentType } from '../../types';
import './AppointmentTypeCard.css';

interface AppointmentTypeCardProps {
  appointmentType: AppointmentType;
  onSelect: (type: AppointmentType) => void;
}

export const AppointmentTypeCard: React.FC<AppointmentTypeCardProps> = ({
  appointmentType,
  onSelect,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      cardRef.current.style.setProperty('--card-color', appointmentType.color);
    }
  }, [appointmentType.color]);

  return (
    <div
      ref={cardRef}
      className="appointment-card"
      onClick={() => onSelect(appointmentType)}
    >
      <div className="card-content">
        <div className="card-icon">
          {appointmentType.icon}
        </div>
        <div className="card-info">
          <h4>{appointmentType.name}</h4>
          <p>{appointmentType.description}</p>
          <div className="card-duration">
            <span className="duration-icon">⏱️</span>
            {appointmentType.duration} min
          </div>
        </div>
      </div>
    </div>
  );
};
