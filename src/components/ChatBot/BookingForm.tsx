import React, { useState } from 'react';
import { PatientInfo } from '../../types';
import { Input, TextArea } from '../UI/Input';
import { Button } from '../UI/Button';
import './BookingForm.css';

interface BookingFormProps {
  onSubmit: (info: PatientInfo) => void;
  onCancel: () => void;
}

export const BookingForm: React.FC<BookingFormProps> = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<PatientInfo>({
    name: '',
    email: '',
    phone: '',
    reason: '',
  });

  const [errors, setErrors] = useState<Partial<PatientInfo>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<PatientInfo> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Please enter your full name';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else {
      // Remove all non-digit characters for validation
      const digitsOnly = formData.phone.replace(/\D/g, '');
      if (digitsOnly.length < 10) {
        newErrors.phone = 'Phone number must have at least 10 digits';
      } else if (digitsOnly.length > 15) {
        newErrors.phone = 'Phone number is too long';
      }
    }

    if (!formData.reason.trim()) {
      newErrors.reason = 'Please provide a reason for your visit';
    } else if (formData.reason.trim().length < 10) {
      newErrors.reason = 'Please provide more details about your visit';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleChange = (field: keyof PatientInfo, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="booking-form-container slide-up">
      <form onSubmit={handleSubmit} className="booking-form">
        <div className="form-header">
          <h3>📝 Your Information</h3>
          <p>Please provide your details to complete the booking</p>
        </div>

        <div className="form-fields">
          <Input
            label="Full Name"
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            error={errors.name}
            icon={<span>👤</span>}
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="john.doe@example.com"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            error={errors.email}
            icon={<span>📧</span>}
          />

          <Input
            label="Phone Number"
            type="tel"
            placeholder="+1 (555) 123-4567"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            error={errors.phone}
            icon={<span>📱</span>}
          />

          <TextArea
            label="Reason for Visit"
            placeholder="Please describe your symptoms or reason for appointment..."
            value={formData.reason}
            onChange={(e) => handleChange('reason', e.target.value)}
            error={errors.reason}
            rows={4}
          />
        </div>

        <div className="form-actions">
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Confirm Booking
          </Button>
        </div>
      </form>
    </div>
  );
};
