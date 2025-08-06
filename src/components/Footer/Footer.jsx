import React from 'react';
import './Footer.css'; // Import component-specific CSS

const Footer = () => {
  return (
    <footer className="footer bg-green text-white py-5">
      <div className="container">
        <div className="row mb-5">
          {/* Column 1: Logo, Address, Contact, Social Links */}
          <div className="col-lg-6 col-md-12 mb-4 mb-lg-0">
            <h3 className="logo-footer font-poppins fw-bold text-white mb-4">LOGO</h3>
            <div className="contact-info mb-4">
              <div className="mb-3">
                <p className="fw-bold mb-1">Address:</p>
                <p className="mb-0">Level 1, 12 Sample St, Pune MH 2000</p>
              </div>
              <div>
                <p className="fw-bold mb-1">Contact:</p>
                <p className="mb-0">
                  <a href="tel:18001234567" className="text-white text-decoration-underline">1800 123 4567</a>
                </p>
                <p className="mb-0">
                  <a href="mailto:info@logo.io" className="text-white text-decoration-underline">info@logo.io</a>
                </p>
              </div>
            </div>
            <div className="social-links d-flex gap-3">
              <a href="#" className="text-white social-icon-hover">
                <img src="https://c.animaapp.com/mdmtcrybDWfgHi/img/icon---facebook.svg" alt="Facebook" width="24" height="24" />
              </a>
              <a href="#" className="text-white social-icon-hover">
                <img src="https://c.animaapp.com/mdmtcrybDWfgHi/img/icon---instagram.svg" alt="Instagram" width="24" height="24" />
              </a>
              <a href="#" className="text-white social-icon-hover">
                <img src="https://c.animaapp.com/mdmtcrybDWfgHi/img/icon---x.svg" alt="X" width="24" height="24" />
              </a>
              <a href="#" className="text-white social-icon-hover">
                <img src="https://c.animaapp.com/mdmtcrybDWfgHi/img/icon---linkedin.svg" alt="LinkedIn" width="24" height="24" />
              </a>
              <a href="#" className="text-white social-icon-hover">
                <img src="https://c.animaapp.com/mdmtcrybDWfgHi/img/icon---youtube.svg" alt="YouTube" width="24" height="24" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-lg-6 col-md-12">
            <div className="row">
              <div className="col-md-6 col-sm-12">
                <ul className="list-unstyled footer-links-list">
                  <li><a href="#" className="text-white fw-bold link-hover">Our Services</a></li>
                  <li><a href="#" className="text-white fw-bold link-hover">About Us</a></li>
                  <li><a href="#" className="text-white fw-bold link-hover">Contact Us</a></li>
                </ul>
              </div>
              {/* Add more link lists if needed, matching original design's flexibility */}
            </div>
          </div>
        </div>

        {/* Credits Section */}
        <hr className="footer-divider my-4" />
        <div className="row align-items-center justify-content-between text-muted">
          <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
            <p className="mb-0">&copy; All rights reserved.</p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <ul className="list-inline mb-0 footer-policy-links">
              <li className="list-inline-item"><a href="#" className="text-white link-hover">Privacy Policy</a></li>
              <li className="list-inline-item"><a href="#" className="text-white link-hover">Terms of Service</a></li>
              <li className="list-inline-item"><a href="#" className="text-white link-hover">Cookies Settings</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
