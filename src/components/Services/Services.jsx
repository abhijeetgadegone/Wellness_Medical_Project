import React from 'react';
import './Services.css'; // Import component-specific CSS

const Services = ({ navigateToSecondPageAndScroll }) => {
  const servicesData = [
    {
      id: 1,
      title: 'Bronchitis',
      description: 'Gentle remedies to soothe respiratory passages and strengthen lung function, promoting easier breathing naturally.',
      image: 'https://c.animaapp.com/mdmtcrybDWfgHi/img/frame-16.png',
      isFeatured: false,
    },
    {
      id: 2,
      title: 'Back Pain',
      description: 'Targeted homeopathic solutions to alleviate chronic and acute back pain, restoring mobility and comfort without side effects.',
      image: 'https://c.animaapp.com/mdmtcrybDWfgHi/img/frame-16-2.png',
      isFeatured: true, // This one is larger in the original design
    },
    {
      id: 3,
      title: 'Constipation',
      description: 'Natural approaches to regulate digestion and promote healthy bowel movements, ensuring gentle and effective relief.',
      image: 'https://c.animaapp.com/mdmtcrybDWfgHi/img/frame-16-1.png',
      isFeatured: false,
    },
    {
      id: 4,
      title: 'Diabetes',
      description: 'Supportive treatments to help manage blood sugar levels and improve overall metabolic health, complementing conventional care.',
      image: 'https://c.animaapp.com/mdmtcrybDWfgHi/img/frame-16-3.png',
      isFeatured: false,
    },
  ];

  return (
    <section id="services-section" className="services-section section-padding">
      <div className="container">
        {/* Section Header */}
        <div className="row mb-5 align-items-center">
          <div className="col-lg-7 col-md-12 mb-4 mb-lg-0 animate__animated animate__fadeInLeft">
            <h2 className="display-4 fw-bold font-rufina text-dark">
              Personalized Homeopathy Treatments for Lasting Wellness
            </h2>
          </div>
          <div className="col-lg-5 col-md-12 animate__animated animate__fadeInRight">
            <p className="lead font-open-sans text-dark mb-4">
              We’re here to support your body’s natural healing—our remedies are gentle, holistic, and tailored to
              your unique health journey.
            </p>
            <button
              className="btn btn-outline-custom btn-lg px-4 py-2"
              onClick={() => navigateToSecondPageAndScroll('our-specialty-section')}
            >
              All Services
              <img className="ms-2" src="https://c.animaapp.com/mdmtcrybDWfgHi/img/arrow-right.svg" alt="Arrow right" width="24" height="24" />
            </button>
          </div>
        </div>

        {/* Service Cards */}
        <div className="row justify-content-center bg-light-green rounded-4 p-4 p-md-5 animate__animated animate__fadeInUp">
          {servicesData.map((service) => (
            <div key={service.id} className={`col-lg-3 col-md-6 col-sm-10 mb-4 d-flex justify-content-center`}>
              <div className={`service-card card border-0 shadow-sm text-center card-hover-effect`}>
                <div className="card-body p-0">
                  <div className="card-img-top-wrapper rounded-3 overflow-hidden mb-3">
                    <img
                      src={service.image}
                      className="img-fluid service-image"
                      alt={service.title}
                    />
                  </div>
                  <h3 className={`h4 fw-bold font-open-sans text-dark mb-2`}>
                    {service.title}
                  </h3>
                  <p className="card-text font-open-sans text-dark-50">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
