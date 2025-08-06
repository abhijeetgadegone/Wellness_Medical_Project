import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import {
  AboutClinicSection,
  OurDoctors,
  OurSpecialty,
  WhyChooseUs,
  TestimonialsSection,
  BookAppointment
} from '../components/CombinedSecondPageComponents';
import './SecondPage.css';

const SecondPage = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  return (
    <div className="second-page">
      <Header />
      <main>
        <AboutClinicSection />
        <OurDoctors />
        <OurSpecialty />
        <WhyChooseUs />
        <TestimonialsSection />
        <BookAppointment />
      </main>
      <Footer />
    </div>
  );
};

export default SecondPage;