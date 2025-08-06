import React from 'react';
import './CtaSection.css'; // Import component-specific CSS

const CtaSection = ({ scrollToSection }) => {
  return (
    <section className="cta-section section-padding">
      <div className="container rounded-4 bg-green text-white p-4 p-md-5 d-flex flex-column flex-lg-row align-items-center justify-content-between animate__animated animate__fadeIn">
        {/* Text Content */}
        <div className="text-center text-lg-start mb-4 mb-lg-0">
          <h2 className="display-4 fw-bold font-rufina mb-3">
            Secure Your First Session with Us
          </h2>
          <button
            className="btn btn-light btn-lg px-5 py-3 fw-bold text-green rounded-3 shadow-sm"
            onClick={() => scrollToSection('contact-form')}
          >
            Consult Now
          </button>
        </div>
        {/* Image */}
        <div className="d-flex justify-content-center">
          <img
            className="img-fluid cta-image"
            src="https://c.animaapp.com/mdmtcrybDWfgHi/img/why-choose-homeopathy1-1.png"
            alt="Why Choose Homeopathy"
          />
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
