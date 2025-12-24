import emailjs from '@emailjs/browser';

// EmailJS Configuration
const EMAILJS_SERVICE_ID = 'service_a67bgj8'; 
const EMAILJS_TEMPLATE_ID = 'template_lgrtlgk'; 
const EMAILJS_PUBLIC_KEY = 'YOUR_PuXsEr5ZDvZiw1XSOCUBLIC_KEY'; 

export interface EmailParams {
  patientName: string;
  patientEmail: string;
  appointmentType: string;
  appointmentDate: string;
  appointmentTime: string;
  duration: number;
}

/**
 * Send appointment confirmation email using EmailJS
 */
export const sendConfirmationEmail = async (params: EmailParams): Promise<boolean> => {
  try {
    const templateParams = {
      to_name: params.patientName,
      to_email: params.patientEmail,
      appointment_type: params.appointmentType,
      appointment_date: params.appointmentDate,
      appointment_time: params.appointmentTime,
      duration: `${params.duration} minutes`,
      from_name: 'MediBook',
    };

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams,
      EMAILJS_PUBLIC_KEY
    );

    console.log('Email sent successfully:', response.status, response.text);
    return true;
  } catch (error) {
    console.error('Failed to send email:', error);
    return false;
  }
};

/**
 * Initialize EmailJS (call this once when the app starts)
 */
export const initEmailJS = () => {
  emailjs.init(EMAILJS_PUBLIC_KEY);
};
