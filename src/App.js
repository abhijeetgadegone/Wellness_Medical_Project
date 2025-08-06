import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import HeroSection from './components/HeroSection/HeroSection';
import AboutClinic from './components/AboutClinic/AboutClinic';
import Services from './components/Services/Services';
import CtaSection from './components/CtaSection/CtaSection';
import Features from './components/Features/Features';
import Testimonials from './components/Testimonials/Testimonials';
import ContactForm from './components/ContactForm/ContactForm';
import Footer from './components/Footer/Footer';
import SecondPage from './pages/SecondPage';
import './App.css';

function HomePage() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="home-page">
      <Header />
      <main>
        <HeroSection scrollToSection={scrollToSection} />
        <AboutClinic />
        <Services />
        <CtaSection scrollToSection={scrollToSection} />
        <Features />
        <Testimonials /> 
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<SecondPage />} />
        <Route path="/testimonials" element={<Testimonials />} />
      </Routes>
    </Router>
  );
}

export default App;
