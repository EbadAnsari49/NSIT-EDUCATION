import React, { useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Methodology from './components/Methodology';
import Testimonials from './components/Testimonials';
import Admissions from './components/Admissions';
import Results from './components/Results';
import Courses from './components/Courses';
import Contact from './components/Contact';
import Footer from './components/Footer';
import NsitBotWidget from './components/NsitBot/NsitBotWidget';



// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX - 10}px, ${e.clientY - 10}px, 0)`;
      }
    };

    const handleMouseEnter = () => document.body.classList.add('cursor-hover');
    const handleMouseLeave = () => document.body.classList.remove('cursor-hover');
    
    window.addEventListener('mousemove', handleMouseMove);
    
    // Initial interactive elements setup
    const setupInteractivity = () => {
      const interactiveElements = document.querySelectorAll('a, button, .star-badge, .bento-card, .group');
      interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
      });
    };
    
    setupInteractivity();
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);
  
  return (
    <Router>
      <div className="min-h-screen bg-white relative">
        <div id="custom-cursor" ref={cursorRef}></div>
        <ScrollToTop />
        <Navbar />
        <main className=""> {/* Removed pt-20 to allow content to start at the top under fixed navbar */}
          <Routes>
            <Route path="/" element={
              <div id="home" className="relative flex flex-col">
                <section className="relative z-10"><Hero /></section>
                <section className="relative z-20"><Methodology /></section>
                <section className="relative z-30"><Testimonials /></section>
              </div>
            } />
            <Route path="/admissions" element={<div id="admissions"><Admissions /></div>} />
            <Route path="/results" element={<div id="results"><Results /></div>} />
            <Route path="/courses" element={<div id="courses"><Courses /></div>} />
            <Route path="/contact" element={<div id="contact"><Contact /></div>} />
          </Routes>
        </main>
        <Footer />
        <NsitBotWidget />
      </div>
    </Router>
  );
}

export default App;
