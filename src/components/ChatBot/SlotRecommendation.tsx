import React from 'react';
import { TimeSlot } from '../../types';
import { formatDate, formatTime } from '../../utils/dateTimeHelpers';
import { Button } from '../UI/Button';
import './SlotRecommendation.css';

interface SlotRecommendationProps {
  slots: TimeSlot[];
  onSelectSlot: (slot: TimeSlot) => void;
  onRequestAlternatives: () => void;
}

export const SlotRecommendation: React.FC<SlotRecommendationProps> = ({
  slots,
  onSelectSlot,
  onRequestAlternatives,
}) => {
  return (
    <div className="slot-recommendation">
      <div className="slots-list">
        {slots.map((slot, index) => (
          <div
            key={index}
            className="slot-card slide-up"
            onClick={() => onSelectSlot(slot)}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="slot-date-badge">
              {formatDate(slot.start).split(',')[0]}
            </div>
            <div className="slot-details">
              <div className="slot-time">
                {formatTime(slot.start)}
              </div>
              {slot.reason && (
                <div className="slot-reason">
                  <span className="reason-icon">✨</span>
                  {slot.reason}
                </div>
              )}
            </div>
            <div className="slot-arrow">→</div>
          </div>
        ))}
      </div>
      
      <Button
        variant="outline"
        onClick={onRequestAlternatives}
        fullWidth
        className="alternative-button"
      >
        None of these work for me
      </Button>
    </div>
  );
};
