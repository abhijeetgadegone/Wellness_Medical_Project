import React, { useState } from 'react';
import './ContactForm.css'; // Import component-specific CSS

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });

  const [formStatus, setFormStatus] = useState(''); // 'success', 'error', ''

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.message) {
      setFormStatus('error');
      return;
    }

    // Simulate form submission
    console.log('Form Data Submitted:', formData);
    setFormStatus('success');
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      message: '',
    });

    // Clear status after a few seconds
    setTimeout(() => setFormStatus(''), 3000);
  };

  return (
    <section id="contact-form" className="contact-form section-padding">
      <div className="container">
        <div className="row align-items-center justify-content-between">
          {/* Image Column */}
          <div className="col-lg-6 col-md-12 mb-4 mb-lg-0 d-flex justify-content-center animate__animated animate__fadeInLeft">
            <div className="image-wrapper rounded-top-right-100 rounded-bottom-left-100 p-4">
              <img
                className="img-fluid contact-image"
                src="https://c.animaapp.com/mdmtcrybDWfgHi/img/adobestock-206576390-1.png"
                alt="Contact Us"
              />
            </div>
          </div>
          {/* Form Column */}
          <div className="col-lg-6 col-md-12 d-flex justify-content-center animate__animated animate__fadeInRight">
            <div className="form-container p-4 p-md-5 rounded-4 border border-green shadow-sm">
              <div className="form-header mb-4">
                <h2 className="h3 fw-bold font-rufina text-dark mb-2">Get in touch</h2>
                <p className="text-muted font-open-sans">You can reach us anytime</p>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="row mb-3 g-3">
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control-custom"
                      placeholder="First Name"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control-custom"
                      placeholder="Last Name"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <input
                    type="email"
                    className="form-control-custom"
                    placeholder="Email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="tel"
                    className="form-control-custom"
                    placeholder="Phone Number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-4">
                  <textarea
                    className="form-control-custom"
                    placeholder="Message"
                    rows="5"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>
                {formStatus === 'success' && (
                  <div className="alert alert-success animate__animated animate__fadeIn" role="alert">
                    Thank you for your message! We will get back to you soon.
                  </div>
                )}
                {formStatus === 'error' && (
                  <div className="alert alert-danger animate__animated animate__fadeIn" role="alert">
                    Please fill in all fields.
                  </div>
                )}
                <button type="submit" className="btn btn-primary-custom w-100 py-3 fw-bold">
                  Get Your First Appointment
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
