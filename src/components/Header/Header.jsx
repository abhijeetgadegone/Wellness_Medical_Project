import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [activeSection, setActiveSection] = useState('hero-section');
  const location = useLocation();

  
  useEffect(() => {
    const sectionIds = [
      'hero-section',
      'about-clinic',
      'services-section',
      'contact-form'
    ];
    
    const secondPageSectionIds = [
      'about-clinic-section',
      'our-doctors-section',
      'our-specialty-section',
      'why-choose-us-section',
      'testimonials-section-2',
      'book-appointment-section'
    ];

    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;

      if (window.innerWidth > 991.98) {
        if (prevScrollPos > currentScrollPos) {
          setIsVisible(true);
        } else if (currentScrollPos > prevScrollPos && currentScrollPos > 84) {
          setIsVisible(false);
        }
      } else {
        setIsVisible(true);
      }
      setPrevScrollPos(currentScrollPos);

      let currentActive = '';
      const idsToCheck = location.pathname === '/' ? sectionIds : secondPageSectionIds;

      for (const id of idsToCheck) {
        const section = document.getElementById(id);
        if (section) {
          const sectionTop = section.offsetTop - 100;
          const sectionBottom = sectionTop + section.offsetHeight;

          if (currentScrollPos >= sectionTop && currentScrollPos < sectionBottom) {
            currentActive = id;
            break;
          }
        }
      }
      setActiveSection(currentActive);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollPos, location.pathname]);

  const handleContactUsClick = (e) => {
    e.preventDefault();
    if (location.pathname === '/about') {
      window.location.href = '/#contact-form';
    } else {
      const element = document.getElementById('contact-form');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className={`header fixed-top shadow-sm ${isVisible ? '' : 'navbar-hidden'}`}>
      <nav className="navbar navbar-expand-lg container-fluid py-3">
        <div className="container d-flex justify-content-between align-items-center">
          <Link 
            className="navbar-brand logo font-poppins text-green fw-bold" 
            to="/"
          >
            LOGO
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link
                  className={`nav-link font-nunito-sans text-dark ${activeSection === 'hero-section' && location.pathname === '/' ? 'active-nav-link' : 'fw-light'}`}
                  aria-current="page"
                  to="/"
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className={`nav-link font-nunito-sans text-dark ${activeSection === 'about-clinic-section' && location.pathname === '/about' ? 'active-nav-link' : 'fw-light'}`}
                  to="/about"
                >
                  About Us
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className={`nav-link font-nunito-sans text-dark ${activeSection === 'our-specialty-section' && location.pathname === '/about' ? 'active-nav-link' : 'fw-light'}`}
                  to="/about#our-specialty-section"
                >
                  Our Services
                </Link>
              </li>
              <li className="nav-item">
                <a
                  className={`nav-link font-nunito-sans text-dark ${(activeSection === 'contact-form' && location.pathname === '/') || 
                              (activeSection === 'book-appointment-section' && location.pathname === '/about') ? 'active-nav-link' : 'fw-light'}`}
                  to="/"
                  onClick={handleContactUsClick}
                >
                  Contact Us
                </a>
              </li>

              

             <li className="nav-item">
            <Link
                to="/Testimonials"
                className={`nav-link font-nunito-sans text-dark login-nav-link ${location.pathname === '/Testimoials' ? 'active-login-link' : 'fw-light'}`}

            >
               Testimonials
              </Link>
            </li>
            
            {/* <li className="nav-item">
            <Link
                to="/login"
                className={`nav-link font-nunito-sans text-dark login-nav-link ${location.pathname === '/login' ? 'active-login-link' : 'fw-light'}`}
            >
               Log In
              </Link>
            </li> */}
            </ul>

           


            <div className="d-flex">
              <Link
                className="btn btn-primary-custom btn-lg px-4 py-2"
                to="/about#book-appointment-section"
              >
                Get Appointment
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;