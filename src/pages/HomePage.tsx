import React from 'react';
import './HomePage.css';

interface HomePageProps {
  onNavigateToBooking: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigateToBooking }) => {
  return (
    <div className="home-page">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-container">
          <div className="nav-logo">
            <div className="logo-icon">
              <span className="logo-cross">+</span>
            </div>
            <span className="logo-text">MediBook</span>
          </div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How it Works</a>
          </div>
          <button className="nav-cta" onClick={onNavigateToBooking}>
            Book Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">

        
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-dot"></span>
              Available 24/7
            </div>
            <h1 className="hero-title">
              Book Your Doctor<br />
              <span className="gradient-text">Appointment</span><br />
              In Seconds
            </h1>
            <p className="hero-description">
              Experience the future of healthcare scheduling. Our AI-powered assistant 
              helps you find the perfect appointment time, any day, any time.
            </p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={onNavigateToBooking}>
                <span>Book Appointment</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-value">50k+</div>
                <div className="stat-label">Happy Patients</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat">
                <div className="stat-value">200+</div>
                <div className="stat-label">Expert Doctors</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat">
                <div className="stat-value">4.9</div>
                <div className="stat-label">User Rating</div>
              </div>
            </div>
          </div>
          
          {/* Hero Visual - Decorative Elements */}
          <div className="hero-visual">
            <div className="hero-illustration">
              <div className="gradient-orb orb-1"></div>
              <div className="gradient-orb orb-2"></div>
              <div className="gradient-orb orb-3"></div>
              
              <div className="hero-icon-grid">
                <div className="hero-icon-card">
                  <span className="hero-icon">🩺</span>
                  <span>General Care</span>
                </div>
                <div className="hero-icon-card">
                  <span className="hero-icon">❤️</span>
                  <span>Cardiology</span>
                </div>
                <div className="hero-icon-card">
                  <span className="hero-icon">🧠</span>
                  <span>Neurology</span>
                </div>
                <div className="hero-icon-card">
                  <span className="hero-icon">👁️</span>
                  <span>Ophthalmology</span>
                </div>
              </div>
              
              <div className="pulse-ring"></div>
            </div>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <div className="features-container">
          <div className="section-header">
            <span className="section-tag">Why Choose Us</span>
            <h2 className="section-title">Healthcare Scheduling,<br /><span className="gradient-text">Reimagined</span></h2>
            <p className="section-description">
              We've built the most intuitive appointment booking experience, powered by AI.
            </p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon icon-ai">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2a10 10 0 0 1 10 10c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2"/>
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>
                </svg>
              </div>
              <h3>AI-Powered Assistant</h3>
              <p>Our intelligent chatbot understands your needs and finds the perfect appointment slot for you.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon icon-calendar">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                  <circle cx="12" cy="15" r="2"/>
                </svg>
              </div>
              <h3>Smart Scheduling</h3>
              <p>Pick your preferred date and time. We'll show you all available slots that match your schedule.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon icon-instant">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                </svg>
              </div>
              <h3>Instant Confirmation</h3>
              <p>Get immediate booking confirmation with calendar integration and email reminders.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon icon-secure">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <polyline points="9 12 11 14 15 10"/>
                </svg>
              </div>
              <h3>Secure & Private</h3>
              <p>Your personal information is protected with enterprise-grade security and encryption.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works" id="how-it-works">
        <div className="how-container">
          <div className="section-header">
            <span className="section-tag">Simple Process</span>
            <h2 className="section-title">Book in <span className="gradient-text">3 Easy Steps</span></h2>
          </div>
          
          <div className="steps">
            <div className="step">
              <div className="step-number">01</div>
              <div className="step-content">
                <h3>Choose Appointment Type</h3>
                <p>Select from general consultation, follow-up, physical exam, or specialist visit.</p>
              </div>
            </div>
            <div className="step-connector"></div>
            <div className="step">
              <div className="step-number">02</div>
              <div className="step-content">
                <h3>Pick Your Date & Time</h3>
                <p>Browse available slots and choose what works best for your schedule.</p>
              </div>
            </div>
            <div className="step-connector"></div>
            <div className="step">
              <div className="step-number">03</div>
              <div className="step-content">
                <h3>Confirm & Relax</h3>
                <p>Fill in your details and receive instant confirmation with reminders.</p>
              </div>
            </div>
          </div>
          
          <div className="how-cta">
            <button className="btn-primary btn-large" onClick={onNavigateToBooking}>
              Start Booking Now
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>
      </section>




      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <div className="nav-logo">
              <div className="logo-icon">
                <span className="logo-cross">+</span>
              </div>
              <span className="logo-text">MediBook</span>
            </div>
            <p>Making healthcare accessible, one appointment at a time.</p>
          </div>
          <div className="footer-links">
            <div className="footer-column">
              <h4>Product</h4>
              <a href="#features">Features</a>
              <a href="#how-it-works">How it Works</a>
              <a href="#pricing">Pricing</a>
            </div>
            <div className="footer-column">
              <h4>Company</h4>
              <a href="#about">About Us</a>
              <a href="#careers">Careers</a>
              <a href="#contact">Contact</a>
            </div>
            <div className="footer-column">
              <h4>Legal</h4>
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 MediBook. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
