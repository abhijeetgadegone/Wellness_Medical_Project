import React from 'react';
import './AboutClinic.css'; // Import component-specific CSS

const AboutClinic = ({ navigateToSecondPageAndScroll }) => {
  return (
    <section id="about-clinic" className="about-clinic section-padding">
      <div className="container">
        <div className="row align-items-center">
          {/* Image Column */}
          <div className="col-lg-6 col-md-12 mb-4 mb-lg-0 animate__animated animate__fadeInLeft">
            <img
              className="img-fluid rounded shadow-lg clinic-image"
              src="https://c.animaapp.com/mdmtcrybDWfgHi/img/group-5.png"
              alt="Clinic Interior"
            />
          </div>
          {/* Text Content Column */}
          <div className="col-lg-6 col-md-12 animate__animated animate__fadeInRight">
            <div className="about-content p-4">
              <h2 className="display-4 fw-bold font-rufina text-dark mb-4">
                Helping You Heal, Grow, and Thrive Naturally
              </h2>
              <p className="lead font-open-sans text-dark mb-4">
                Our experienced homeopaths offer personalized remedies that address the root cause of your health concerns.
                We focus on restoring balance, strengthening immunity, and supporting your long-term well-being—all in a
                calm, patient-centered setting.
              </p>
              <button
                className="btn btn-outline-custom btn-lg px-4 py-2"
                onClick={() => navigateToSecondPageAndScroll('about-clinic-section')}
              >
                About Clinic
                <img className="ms-2" src="https://c.animaapp.com/mdmtcrybDWfgHi/img/arrow-right.svg" alt="Arrow right" width="24" height="24" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutClinic;
