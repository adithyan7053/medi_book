# Doctor Appointment Booking System 🏥

An intelligent, conversational appointment booking system built with React, TypeScript, and Calendly API integration.

## Features ✨

- **Intelligent 3-Phase Conversation Flow**
  - Phase 1: Understanding patient needs
  - Phase 2: Smart slot recommendations
  - Phase 3: Booking confirmation

- **Multiple Appointment Types**
  - General Consultation (30 min)
  - Follow-up (15 min)
  - Physical Exam (45 min)
  - Specialist Consultation (60 min)

- **Calendly Integration**
  - Real-time availability checking
  - Automatic appointment creation
  - Email confirmations

- **Modern UI/UX**
  - Glassmorphism design
  - Smooth animations
  - Fully responsive
  - Premium medical theme

## Getting Started 🚀

### Prerequisites

- Node.js 16+ and npm
- Calendly account with API access

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Calendly credentials:**
   
   The `.env` file is already set up with your credentials. To use different credentials, edit `.env`:
   ```
   VITE_CALENDLY_API_TOKEN=your_token_here
   VITE_CALENDLY_USER_URI=your_user_uri_here
   ```

3. **Set up Calendly Event Types:**
   
   In your Calendly account, create event types for each duration:
   - 15 minutes (Follow-up)
   - 30 minutes (General Consultation)
   - 45 minutes (Physical Exam)
   - 60 minutes (Specialist Consultation)

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:5173`

## Project Structure 📁

```
src/
├── components/
│   ├── ChatBot/
│   │   ├── ChatBot.tsx              # Main chatbot container
│   │   ├── ChatMessage.tsx          # Message bubbles
│   │   ├── AppointmentTypeCard.tsx  # Type selection cards
│   │   ├── SlotRecommendation.tsx   # Time slot display
│   │   └── BookingForm.tsx          # Patient info form
│   └── UI/
│       ├── Button.tsx               # Reusable button
│       ├── Input.tsx                # Form inputs
│       └── LoadingSpinner.tsx       # Loading state
├── services/
│   └── calendlyService.ts          # Calendly API integration
├── hooks/
│   └── useConversationFlow.ts      # Conversation state logic
├── utils/
│   └── dateTimeHelpers.ts          # Date/time utilities
├── config/
│   └── appointmentTypes.ts         # Appointment configurations
└── types/
    └── index.ts                     # TypeScript definitions
```

## How It Works 🔄

### Phase 1: Understanding Needs
1. Bot greets the patient warmly
2. Displays appointment type options
3. Patient selects appointment type
4. Bot asks for time preferences (morning/afternoon/evening/any)

### Phase 2: Slot Recommendation
1. Fetches available slots from Calendly API
2. Shows 3-5 recommended slots matching preferences
3. Explains why each slot is suggested
4. Allows request for alternative times

### Phase 3: Booking Confirmation
1. Collects patient information (name, email, phone, reason)
2. Validates form inputs
3. Shows confirmation summary
4. Creates appointment via Calendly API
5. Displays success message with confirmation

## Calendly API Integration 🔗

The app uses the following Calendly API endpoints:

- **GET /event_types** - Fetch available event types
- **GET /event_type_available_times** - Get available time slots
- **POST /scheduling/invitees** - Create new appointment

Authentication is handled via Bearer token in request headers.

## Technologies Used 💻

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Axios** - HTTP client
- **Calendly API** - Scheduling backend
- **CSS3** - Styling with modern features

## Customization 🎨

### Changing Colors
Edit CSS variables in `src/index.css`:
```css
:root {
  --color-primary: #3B82F6;
  --color-secondary: #10B981;
  /* ... */
}
```

### Adding Appointment Types
Edit `src/config/appointmentTypes.ts`:
```typescript
{
  id: 'custom',
  name: 'Custom Appointment',
  duration: 90,
  description: 'Your description',
  color: '#FF5733',
  icon: '🎯',
}
```

### Modifying Conversation Flow
Edit `src/hooks/useConversationFlow.ts` to customize messages and logic.

## Build for Production 🏗️

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

## Troubleshooting 🔧

### Calendly API Issues
- Verify your API token is correct in `.env`
- Check that event types exist in your Calendly account
- Ensure event types match the durations defined in the app

### TypeScript Errors
```bash
npm run build
```
This will show any type errors that need to be fixed.

## License

MIT License - feel free to use this project for your own purposes!

## Support

For issues or questions, please contact support or check the Calendly API documentation at https://developer.calendly.com
