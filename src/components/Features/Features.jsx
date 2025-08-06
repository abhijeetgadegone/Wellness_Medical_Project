import React from 'react';
import './Features.css';

const Features = () => {
  const featuresData = [
    {
      icon: 'https://c.animaapp.com/mdmtcrybDWfgHi/img/research-1.png',
      title: 'Years of Research & Practice',
      description: 'Backed by decades of homeopathic knowledge and real-world clinical experience.',
    },
    {
      icon: 'https://c.animaapp.com/mdmtcrybDWfgHi/img/medical.png',
      title: 'Transparency in Treatment',
      description: 'Clear communication about remedies, progress, and what to expect—no guesswork.',
    },
    {
      icon: 'https://c.animaapp.com/mdmtcrybDWfgHi/img/experiment-flask-with-leaves-symbol.png',
      title: 'Safe & Side-Effect-Free Formulas',
      description: 'Our remedies are gentle, natural, and suitable for people of all ages.',
    },
    {
      icon: 'https://c.animaapp.com/mdmtcrybDWfgHi/img/examination.png',
      title: 'Patient-Centric Approach',
      description: 'We take time to understand you—your lifestyle, symptoms, and wellness goals.',
    },
    {
      icon: 'https://c.animaapp.com/mdmtcrybDWfgHi/img/schedule.png',
      title: 'Flexible Appointments',
      description: 'We offer convenient scheduling options to fit your routine and needs.',
    },
    {
      icon: 'https://c.animaapp.com/mdmtcrybDWfgHi/img/loupe.png',
      title: 'Root-Cause Approach',
      description: 'We treat the underlying causes—not just the symptoms.',
    },
  ];

  // Split the features data into two columns for the desktop layout
  const firstColumn = featuresData.slice(0, 3);
  const secondColumn = featuresData.slice(3, 6);

  return (
    <section className="features-section section-padding">
      <div className="container">
        {/* Section Header */}
        <div className="row mb-5 align-items-center">
          <div className="col-lg-7 col-md-12 mb-4 mb-lg-0 animate__animated animate__fadeInLeft">
            <h2 className="display-4 fw-bold font-rufina text-dark">
              Modern Homeopathy With a Personal Touch
            </h2>
          </div>
          <div className="col-lg-5 col-md-12 animate__animated animate__fadeInRight">
            <p className="lead font-open-sans text-dark">
              Gentle, natural healing designed around you
            </p>
          </div>
        </div>

        {/* Features Grid and Decorative Image */}
        <div className="row justify-content-center features-grid">
          {/* First column of feature cards */}
          <div className="col-md-12 card-column">
            {firstColumn.map((feature, index) => (
              <div key={index} className="feature-card-wrapper">
                <div className="feature-card card border-2 border-green rounded-3 p-4 shadow-lg card-hover-effect animate__animated animate__fadeInUp">
                  <div className="d-flex align-items-center">
                    <img
                      className="feature-icon me-4"
                      src={feature.icon}
                      alt={feature.title}
                      width="70"
                      height="70"
                    />
                    <div className="feature-content">
                      <h3 className="h5 fw-bold font-open-sans text-dark mb-2">
                        {feature.title}
                      </h3>
                      <p className="mb-0 font-open-sans text-dark">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Decorative Image Container (hidden on small screens) */}
          <div className="col-lg-2 decorative-image-container">
            <img
              className="img-fluid decorative-image"
              src="https://c.animaapp.com/mdmtcrybDWfgHi/img/bf4b0391b88e3199853f5fe18c3b5605-1.png"
              alt="Decorative"
            />
          </div>

          {/* Second column of feature cards */}
          <div className="col-md-12 card-column">
            {secondColumn.map((feature, index) => (
              <div key={index} className="feature-card-wrapper">
                <div className="feature-card card border-2 border-green rounded-3 p-4 shadow-lg card-hover-effect animate__animated animate__fadeInUp">
                  <div className="d-flex align-items-center">
                    <img
                      className="feature-icon me-4"
                      src={feature.icon}
                      alt={feature.title}
                      width="70"
                      height="70"
                    />
                    <div className="feature-content">
                      <h3 className="h5 fw-bold font-open-sans text-dark mb-2">
                        {feature.title}
                      </h3>
                      <p className="mb-0 font-open-sans text-dark">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
