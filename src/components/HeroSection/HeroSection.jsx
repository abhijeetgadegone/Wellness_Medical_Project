// HeroSection.js
import React from 'react';
import './HeroSection.css';
// Import Google Fonts (add these to your index.html or public/index.html as well)
// <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600&family=Playfair+Display:wght@700&display=swap" rel="stylesheet">

const HeroSection = ({ scrollToSection }) => {
  return (
    <section id="hero-section" className="hero-section">
      <div className="hero-background-wrapper"></div>
      {/* Adding decorative particles */}
      <div className="hero-decorative-particle"></div>
      <div className="hero-decorative-particle"></div>
      <div className="hero-decorative-particle"></div>
      <div className="hero-decorative-particle"></div>

      <div className="container hero-content-container">
        <div className="row align-items-center">
          {/* Text Content */}
          <div className="col-lg-6 col-md-12 text-center text-md-start mb-4 mb-md-0">
            <h1 className="hero-title">
              Embrace Natural Healing, Live Holistically.
            </h1>
            <p className="hero-subtitle">
              Discover personalized homeopathic care that nurtures your body's
              innate ability to heal, bringing balance and well-being.
            </p>
            <div className="d-flex justify-content-center justify-content-md-start mb-4">
              <button
                className="btn btn-primary-custom"
                onClick={() => scrollToSection('contact-form')}
              >
                Book a Consultation
              </button>
            </div>
            {/* Happy Patients Counter */}
            <div className="happy-patients">
              <div className="patient-avatars">
                <img className="patient-avatar" src="https://c.animaapp.com/mdmtcrybDWfgHi/img/ellipse-8.png" alt="Patient 1" />
                <img className="patient-avatar" src="https://c.animaapp.com/mdmtcrybDWfgHi/img/ellipse-9.png" alt="Patient 2" />
                <img className="patient-avatar" src="https://c.animaapp.com/mdmtcrybDWfgHi/img/ellipse-10.png" alt="Patient 3" />
              </div>
              <div className="patients-count">
                <span className="count">500 +</span>
                <span className="label">Happy Patients</span>
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="col-lg-6 col-md-12 d-flex justify-content-center justify-content-lg-end">
            <img
              className="hero-main-image"
              src="https://c.animaapp.com/mdmtcrybDWfgHi/img/d8259ede37e9ba4c3c0baad80af151fd.png"
              alt="Homeopathy and Natural Healing"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;