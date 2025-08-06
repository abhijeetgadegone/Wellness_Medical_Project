import React, { useState } from 'react';
import './CombinedSecondPageStyles.css';

// AboutClinicSection Component
const AboutClinicSection = () => {
  return (
    <section id="about-clinic-section" className="about-clinic-section section-padding">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-md-12 text-center">
            <h2 className="display-4 fw-bold font-poppins text-dark mb-4 animate__animated animate__fadeInDown">
              About Clinic
            </h2>
            <p className="lead font-poppins text-dark text-justify animate__animated animate__fadeInUp">
              At Homeopathy and Wellness, we provide natural, gentle, and effective homeopathic treatments for all ages. Our
              experienced practitioners focus on healing the root cause, promoting overall health and balance. We combine
              traditional homeopathy with wellness therapies to support your mind, body, and spirit. Committed to
              compassionate care, we help you achieve lasting wellness—naturally.
            </p>
          </div>
        </div>
        <div className="row mt-5 justify-content-center animate__animated animate__fadeIn">
          <div className="col-lg-12">
            <div className="overlap-wrapper rounded-4 overflow-hidden shadow-lg">
              <div className="frame-wrapper">
                <div className="d-flex justify-content-end align-items-end h-100 p-4">
                  <button className="btn btn-outline-light btn-lg text-white border-white rounded-3 px-5 py-3 font-poppins fw-bold hover-effect">
                    Book your appointment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// OurDoctors Component
const OurDoctors = () => {
  return (
    <section id="our-doctors-section" className="our-doctors-section section-padding">
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div className="col-12 text-center">
            <h2 className="display-4 fw-bold font-poppins text-dark animate__animated animate__fadeInDown">
              Our Doctors
            </h2>
          </div>
        </div>
        <div className="row align-items-stretch doctor-card-row animate__animated animate__fadeInUp">
          <div className="col-lg-6 col-md-12 mb-4 mb-lg-0">
            <div className="doctor-image-container h-100 rounded shadow-lg overflow-hidden">
              <img
                className="img-fluid w-100 h-100 object-fit-cover"
                src="https://c.animaapp.com/mdr21kcxgLr0ws/img/doctor.png"
                alt="Dr. Poonam Kolkhede Verulkar"
              />
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className="doctor-info-card h-100 p-4 p-lg-5 rounded-3">
              <h3 className="h3 fw-bold font-poppins text-dark mb-2">
                Dr. Poonam Kolkhede Verulkar
              </h3>
              <p className="h5 font-poppins text-dark-emphasis mb-3">
                B.H.M.S ( Bachelor of Homeopathic Medicine and Surgery ), CCH, CGO
              </p>
              <h4 className="h4 fw-bold font-poppins text-dark mb-2">DIRECTOR</h4>
              <p className="font-poppins text-dark-emphasis text-justify mb-4">
                Dr. Poonam Kolkhede Verulkar Is A Highly Skilled And Compassionate Homeopath, Renowned For Her
                Expertise In Understanding The Mind Aspect Of Patient Well. With A Bachelor's Degree In Homeopathic
                Medicine And Surgery (b.h.m.s.) And Certifications In Gynaecology And Obstetrics (cgo) And Community
                Health (cch), Dr. Poonam Is Dedicated To Providing Personalized, Effective Healthcare Solutions To
                Her Patients. Her Journey In The Field Of Homeopathy Began With A Deep Passion For Holistic Healing
                And A Commitment To Improving The Well-being Of Others.
              </p>
              <button className="btn btn-primary-custom btn-lg px-5 py-3">
                CONTACT US
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
// OurSpecialty Component
const OurSpecialty = () => {
  const specialties = [
    {
      icon: 'https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-24.svg',
      title: 'Excessive anxiety',
      consultation: 'Get consultation from our Neuro Surgery team',
    },
    {
      icon: 'https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-22.svg',
      title: 'Depression',
      consultation: 'Get consultation from our Neuro Surgery team',
    },
    {
      icon: 'https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-20.svg',
      title: 'Stress',
      consultation: 'Get consultation from our Neuro Surgery team',
    },
    {
      icon: 'https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-9.svg',
      title: 'Asthma',
      consultation: 'Get consultation from our Cardiology team',
    },
    {
      icon: 'https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-25.svg',
      title: 'Arthritis',
      consultation: 'Get consultation from our Pharmacy team',
    },
    {
      icon: 'https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-21.svg',
      title: 'Allergy',
      consultation: 'Get consultation from our Trained staff team',
    },
    {
      icon: 'https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-23.svg',
      title: 'Conjunctivitis',
      consultation: 'Get consultation from our DNA Mapping team',
    },
    {
      icon: 'https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-1.svg',
      title: 'Pigmentation',
      consultation: 'Get consultation from our Pharmacy team',
    },
    {
      icon: 'https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-7.svg',
      title: 'Hair fall',
      consultation: 'Get consultation from our Emergency Medical Aid team',
    },
  ];

  return (
    <section id="our-specialty-section" className="our-specialty-section section-padding">
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div className="col-12 text-center">
            <h2 className="display-4 fw-bold font-poppins text-dark mb-4 animate__animated animate__fadeInDown">
              Our Specialty
            </h2>
            <p className="lead font-poppins text-dark animate__animated animate__fadeInUp">
              We provide the world class services with the best medical team.
            </p>
          </div>
        </div>
        <div className="row justify-content-center g-4 specialty-grid animate__animated animate__fadeInUp">
          {specialties.map((item, index) => (
            <div key={index} className="col-xl-4 col-lg-6 col-md-6 col-sm-12 d-flex">
              <div className="specialty-card card border-0 shadow-sm rounded-3 p-4 text-center card-hover-effect w-100">
                <div className="icon-wrapper mx-auto mb-4">
                  <img src={item.icon} alt={item.title} className="img-fluid specialty-icon" />
                </div>
                <h3 className="h4 fw-bold font-montserrat text-dark mb-2">
                  {item.title}
                </h3>
                <p className="font-montserrat text-dark-emphasis mb-0">
                  {item.consultation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// WhyChooseUs Component
const WhyChooseUs = () => {
  const reasons = [
    {
      icon: 'https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-2.svg',
      title: 'Holistic & Comprehensive Approach',
      description: 'We assess your mental, emotional, and physical well-being to craft personalized treatment plans for deep, lasting healing.',
    },
    {
      icon: 'https://c.animaapp.com/mdr21kcxgLr0ws/img/vector.svg',
      title: 'Tailored Treatments',
      description: 'Personalized solutions targeting root causes, not just symptoms, for complete recovery.',
    },
    {
      icon: 'https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-12.svg',
      title: 'Safe & Natural',
      description: 'Side-effect free remedies from pure plant/mineral extracts, safe for all ages including infants.',
    },
    {
      icon: 'https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-11.svg',
      title: 'Quality Assurance',
      description: 'GMP & ISO-certified facilities in Germany/UK/Europe/India ensure highest quality standards.',
    },
    {
      icon: 'https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-19.svg',
      title: 'Proven Track Record',
      description: '30+ years expertise with 22,000+ patients successfully treated through natural solutions.',
    },
    {
      icon: 'https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-15.svg',
      title: 'Affordable Care',
      description: 'Transparent pricing with consultations & medications from $85 - accessible holistic healing.',
    },
  ];

  return (
    <section id="why-choose-us-section" className="why-choose-us-section section-padding">
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div className="col-12 text-center">
            <h2 className="display-4 fw-bold font-poppins text-dark mb-4 animate__animated animate__fadeInDown">
              Why Choose Us
            </h2>
            <p className="lead font-poppins text-dark animate__animated animate__fadeInUp">
              As Singapore's pioneering Homeopathic Centre, we deliver compassionate holistic care for over three decades.
            </p>
          </div>
        </div>
        <div className="row justify-content-center g-4 reason-grid animate__animated animate__fadeInUp">
          {reasons.map((reason, index) => (
            <div key={index} className="col-lg-6 col-md-12 d-flex">
              <div className="reason-card card border-0 shadow-sm rounded-3 p-4 d-flex flex-row align-items-center card-hover-effect w-100">
                <div className="icon-wrapper me-4">
                  <img src={reason.icon} alt={reason.title} className="img-fluid reason-icon" />
                </div>
                <div className="text-content">
                  <h3 className="h5 fw-bold font-poppins text-dark mb-2">
                    {reason.title}
                  </h3>
                  <p className="font-poppins text-dark-emphasis mb-0">
                    {reason.description}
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

// TestimonialsSection Component
const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      quote: 'I went to doctor for my cold and cough problem. It was so bad that i was puking because of cough. She gave me medicine and within 3 days i could see that my cold was better and no cough. She is very patient and understanding. Above all, her attitude is warm and kind. Thank you Dr. for being patient and understanding.',
      author: 'Pallavi Sethi',
      role: 'Patient',
    },
    {
      id: 2,
      quote: 'The personalized approach here is truly remarkable. They listened to all my concerns and provided a treatment plan that has significantly improved my well-being.',
      author: 'Jane Doe',
      role: 'Patient',
    },
    {
      id: 3,
      quote: 'I\'ve tried various treatments, but homeopathy at this clinic has given me the best results. The staff is incredibly supportive and knowledgeable.',
      author: 'John Smith',
      role: 'Patient',
    },
    {
      id: 4,
      quote: 'The care I received was exceptional. The doctors are highly skilled and genuinely compassionate. I highly recommend this clinic for anyone seeking holistic healing.',
      author: 'Emily White',
      role: 'Patient',
    },
    {
      id: 5,
      quote: 'After years of discomfort, I finally found relief through their natural treatments. The team is dedicated and truly cares about their patients\' well-being.',
      author: 'Michael Brown',
      role: 'Patient',
    },
    {
      id: 6,
      quote: 'Outstanding service and effective remedies. My health has significantly improved since I started my treatment here. A truly transformative experience.',
      author: 'Sarah Lee',
      role: 'Patient',
    },
    {
      id: 7,
      quote: 'I appreciate the holistic view they take. It\'s not just about symptoms, but about overall health. The results speak for themselves.',
      author: 'Chris Green',
      role: 'Patient',
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const slidesPerPage = 3;
  const totalSlides = Math.ceil(testimonials.length / slidesPerPage);

  const goToNextSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide + 1) % totalSlides);
  };

  const goToPrevSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide - 1 + totalSlides) % totalSlides);
  };

  return (
    <section id="testimonials-section-2" className="testimonials-section-2 section-padding">
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div className="col-12 text-center">
            <h2 className="display-4 fw-bold font-poppins text-dark mb-4 animate__animated animate__fadeInDown">
              Testimonials
            </h2>
            <p className="lead font-poppins text-dark animate__animated animate__fadeInUp">
              We treat our patients like family. Here's what they have to say about our services.
            </p>
          </div>
        </div>

        <div className="row justify-content-center animate__animated animate__fadeInUp">
          <div className="col-12">
            <div className="testimonial-carousel-container position-relative">
              <div className="testimonial-carousel-track" style={{ transform: `translateX(-${currentSlide * 100 / totalSlides}%)` }}>
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="testimonial-card-item">
                    <div className="testimonial-content card shadow-sm rounded-3 p-4 h-100">
                      <p className="font-poppins text-dark text-justify mb-3">
                        {testimonial.quote}
                      </p>
                      <div className="author-info d-flex align-items-center">
                        <div>
                          <h4 className="h6 fw-bold font-poppins text-dark mb-0">
                            {testimonial.author}
                          </h4>
                          <p className="small text-muted font-poppins mb-0">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                      <span className="quote-mark font-anonymous-pro text-green">”</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="carousel-control-prev" type="button" onClick={goToPrevSlide}>
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button className="carousel-control-next" type="button" onClick={goToNextSlide}>
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// BookAppointment Component
const BookAppointment = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    message:''
  });

  const [formStatus, setFormStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.mobile || !formData.email) {
      setFormStatus('error');
      return;
    }
    console.log('Book Appointment Data Submitted:', formData);
    setFormStatus('success');
    setFormData({
      name: '',
      mobile: '',
      email: '',
      message:''
    });
    setTimeout(() => setFormStatus(''), 3000);
  };

  return (
    <section id="book-appointment-section" className="book-appointment-section section-padding">
      <div className="container-fluid p-0">
        <div className="row g-0">
          <div className="col-lg-6 col-md-12 d-flex justify-content-center align-items-center p-4 p-md-5 appointment-form-col">
            <div className="appointment-form-container p-4 p-md-5 rounded-4 shadow-lg animate__animated animate__fadeInLeft">
              <h2 className="h3 fw-bold font-poppins text-white mb-4">Book Appointment</h2>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control-custom-dark"
                    placeholder="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="tel"
                    className="form-control-custom-dark"
                    placeholder="Mobile"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="email"
                    className="form-control-custom-dark"
                    placeholder="Email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  
                </div>
                <div className="mb-4">
                  <input
                    type="text"
                    className="form-control-custom-dark"
                    placeholder="Message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                  />
                  
                </div>
                
                {formStatus === 'success' && (
                  <div className="alert alert-success animate__animated animate__fadeIn" role="alert">
                    Appointment request sent! We will contact you soon.
                  </div>
                )}
                {formStatus === 'error' && (
                  <div className="alert alert-danger animate__animated animate__fadeIn" role="alert">
                    Please fill in all fields.
                  </div>
                )}
                <button type="submit" className="btn btn-book-now w-100 py-3 fw-bold">
                  Book Now
                </button>
              </form>
            </div>
          </div>
          <div className="col-lg-6 col-md-12 d-flex justify-content-center align-items-center p-4 p-md-5 contact-info-col">
            <div className="contact-info-container text-white animate__animated animate__fadeInRight">
              <h2 className="h3 fw-bold font-poppins text-white mb-4">Contact</h2>
              <div className="contact-item d-flex align-items-center mb-3">
                <div className="icon-wrapper me-3">
                  <img src="https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-6.svg" alt="Location" width="24" height="24" />
                </div>
                <p className="mb-0 font-poppins">92 Serangoon Rd, #02, Singapore 21799</p>
              </div>
              <div className="contact-item d-flex align-items-center mb-3">
                <div className="icon-wrapper me-3">
                  <img src="https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-17.svg" alt="Phone" width="24" height="24" />
                </div>
                <p className="mb-0 font-poppins">+65-88933212</p>
              </div>
              <div className="contact-item d-flex align-items-center mb-5">
                <div className="icon-wrapper me-3">
                  <img src="https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-8.svg" alt="Email" width="24" height="24" />
                </div>
                <p className="mb-0 font-poppins">dr.poonamsg@gmail.com</p>
              </div>
              <h3 className="h4 fw-bold font-poppins text-white mb-3">Follow us on</h3>
              <div className="social-icons d-flex gap-3">
                <a href="#" className="social-icon-link">
                  <img src="https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-4.svg" alt="Instagram" width="48" height="48" />
                </a>
                <a href="#" className="social-icon-link">
                  <img src="https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-3.svg" alt="Whatsapp" width="48" height="48" />
                </a>
                <a href="#" className="social-icon-link">
                  <img src="https://c.animaapp.com/mdr21kcxgLr0ws/img/vector-14.svg" alt="Facebook" width="48" height="48" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export {
  AboutClinicSection,
  OurDoctors,
  OurSpecialty,
  WhyChooseUs,
  TestimonialsSection,
  BookAppointment
};