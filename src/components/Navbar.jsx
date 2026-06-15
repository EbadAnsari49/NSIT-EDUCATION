import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress((winScroll / height) * 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Admissions', href: '/admissions' },
    { name: 'Results', href: '/results' },
    { name: 'Courses', href: '/courses' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[3px] bg-nsitBlue/10 z-[100]">
        <div 
          className="h-full bg-nsitRed transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        ></div>
      </div>

      <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ${scrolled ? 'py-4' : 'py-10'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`relative flex justify-between items-center h-20 px-10 transition-all duration-700 ${scrolled ? 'bg-white/40 backdrop-blur-3xl rounded-[2rem] shadow-2xl border border-white/50' : 'bg-transparent'}`}>
            
            <Link to="/" className="flex-shrink-0 flex items-center group cursor-pointer">
              <h1 className="text-2xl md:text-3xl font-black tracking-tighter text-nsitBlue leading-none uppercase">
                SHIFA <span className="text-nsitRed transition-all group-hover:italic">CLASSES</span>
              </h1>
            </Link>
            
            <div className="hidden md:block">
              <div className="flex items-center space-x-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="relative px-6 py-2 group/link"
                  >
                    <span className={`relative z-10 text-[10px] font-black uppercase tracking-[0.3em] transition-colors ${location.pathname === link.href ? 'text-nsitRed' : 'text-gray-900 group-hover/link:text-nsitRed'}`}>
                      {link.name}
                    </span>
                    <span className={`absolute inset-x-0 bottom-0 h-[1px] bg-nsitRed transform transition-transform origin-left ${location.pathname === link.href ? 'scale-x-100' : 'scale-x-0 group-hover/link:scale-x-100'}`}></span>
                  </Link>
                ))}
                <div className="ml-6">
                  <Link 
                    to="/contact" 
                    className="px-8 py-3 bg-gray-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] shadow-xl hover:bg-nsitRed hover:-translate-y-1 transition-all"
                  >
                    Connect
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-12 h-12 flex flex-col items-center justify-center gap-1.5 group"
              >
                <span className={`w-8 h-1 bg-nsitBlue rounded-full transition-all ${isOpen ? 'rotate-45 translate-y-2.5 bg-white' : ''}`}></span>
                <span className={`w-8 h-1 bg-nsitBlue rounded-full transition-all ${isOpen ? 'opacity-0' : ''}`}></span>
                <span className={`w-8 h-1 bg-nsitBlue rounded-full transition-all ${isOpen ? '-rotate-45 -translate-y-2.5 bg-white' : ''}`}></span>
              </button>
            </div>
          </div>
        </div>

        {/* Cinematic Full Screen Menu */}
        <div className={`fixed inset-0 bg-gray-900/95 backdrop-blur-2xl z-[-1] transition-all duration-700 ease-in-out md:hidden flex flex-col items-center justify-center ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
          <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] select-none pointer-events-none text-white text-[50vw] font-black vertical-text">
            NSIT
          </div>
          <div className="flex flex-col items-center space-y-10 relative z-10">
            {navLinks.map((link, i) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-6xl font-black text-white uppercase tracking-tighter hover:text-nsitRed transition-all transform ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {link.name}
              </Link>
            ))}
            <div className={`pt-10 transition-all transform ${isOpen ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`} style={{ transitionDelay: '600ms' }}>
              <a href="tel:9922215880" className="px-16 py-6 bg-nsitRed text-white rounded-[2rem] text-2xl font-black uppercase tracking-widest shadow-2xl">
                Call Office
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
