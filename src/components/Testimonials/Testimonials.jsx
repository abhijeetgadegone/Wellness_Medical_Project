import React, { useState } from 'react';
import './Testimonials.css'; // Import component-specific CSS

const Testimonials = () => {
  const testimonialsData = [
    {
      id: 1,
      quote: "In an emergency situation, I was amazed by how quickly they accommodated me. The dentist's skill and compassion were evident. I'm grateful for their prompt care.",
      author: 'David Gahan',
      location: 'Detroit, Michigan',
      image: 'https://c.animaapp.com/mdmtcrybDWfgHi/img/image-31.png',
    },
    {
      id: 2,
      quote: "The personalized approach here is truly remarkable. They listened to all my concerns and provided a treatment plan that has significantly improved my well-being.",
      author: 'Jane Doe',
      location: 'Pune, India',
      image: 'https://placehold.co/123x123/cccccc/000000?text=JD', // Placeholder for second image
    },
    {
      id: 3,
      quote: "I've tried various treatments, but homeopathy at this clinic has given me the best results. The staff is incredibly supportive and knowledgeable.",
      author: 'John Smith',
      location: 'Mumbai, India',
      image: 'https://placehold.co/123x123/cccccc/000000?text=JS', // Placeholder for third image
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonialsData.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonialsData.length - 1 ? 0 : prevIndex + 1
    );
  };

  const currentTestimonial = testimonialsData[currentIndex];

  return (
    <section className="testimonials-section section-padding">
      <div className="container rounded-4 bg-light-green p-4 p-md-5 overflow-hidden position-relative animate__animated animate__fadeIn">
        {/* Background Map Image */}
        <div className="background-map-overlay"></div>

        <div className="row justify-content-center text-center position-relative z-1">
          <div className="col-12">
            <h2 className="display-4 fw-bold font-rufina text-dark mb-5">
              What People Say About Us
            </h2>
          </div>
          <div className="col-lg-9 col-md-10 col-sm-12">
            <div className="testimonial-card p-4 p-md-5 rounded-4 shadow-lg bg-white">
              {/* Author Image */}
              <div className="author-image-wrapper mx-auto mb-4 rounded-circle overflow-hidden">
                <img
                  src={currentTestimonial.image}
                  alt={currentTestimonial.author}
                  className="img-fluid author-image"
                />
              </div>
              {/* Quote and Navigation */}
              <div className="d-flex align-items-center justify-content-center mb-4">
                {/* Previous Button */}
                <button className="btn btn-link p-0 text-dark me-4 arrow-button" onClick={handlePrev}>
                  <svg width="53" height="53" viewBox="0 0 53 53" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="26.5" cy="26.5" r="23.5" stroke="#1E1E1E" strokeWidth="2"/>
                    <path d="M29.5 17.5L20.5 26.5L29.5 35.5" stroke="#1E1E1E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                {/* Quote Text */}
                <p className="lead fw-bold font-open-sans text-dark mb-0 testimonial-quote">
                  &#34;{currentTestimonial.quote}&#34;
                </p>

                {/* Next Button - Corrected SVG path for right arrow */}
                <button className="btn btn-link p-0 text-dark ms-4 arrow-button" onClick={handleNext}>
                  <svg width="53" height="53" viewBox="0 0 53 53" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="26.5" cy="26.5" r="23.5" stroke="#1E1E1E" strokeWidth="2"/>
                    <path d="M23.5 17.5L32.5 26.5L23.5 35.5" stroke="#1E1E1E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
              {/* Author Info */}
              <div className="author-info">
                <h4 className="h5 fw-bold font-open-sans text-dark mb-1">
                  {currentTestimonial.author}
                </h4>
                <p className="text-muted font-open-sans mb-0">
                  {currentTestimonial.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
