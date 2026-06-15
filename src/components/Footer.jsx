import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-32 pb-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col lg:flex-row justify-between items-start gap-24 mb-32">
          
          <div className="flex-1 space-y-12">
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter uppercase leading-none">
              SHIFA <br />
              <span className="text-nsitRed transition-all group-hover:italic">CLASSES</span>
            </h2>
            <div className="flex space-x-2">
              <div className="w-10 h-10 bg-nsitBlue rounded-full"></div>
              <div className="w-10 h-10 bg-nsitRed rounded-full"></div>
              <div className="w-10 h-10 bg-gray-900 rounded-full"></div>
            </div>
          </div>

          <div className="flex-1 w-full grid grid-cols-2 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-nsitRed block mb-8">Navigation</span>
              <ul className="space-y-4 font-black uppercase tracking-tighter text-2xl text-gray-400">
                <li><Link to="/" className="hover:text-nsitBlue transition-colors">Home</Link></li>
                <li><Link to="/admissions" className="hover:text-nsitBlue transition-colors">Admissions</Link></li>
                <li><Link to="/results" className="hover:text-nsitBlue transition-colors">Results</Link></li>
                <li><Link to="/courses" className="hover:text-nsitBlue transition-colors">Courses</Link></li>
              </ul>
            </div>
            <div className="space-y-6">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-nsitRed block mb-8">Location</span>
              <address className="not-italic text-lg font-bold text-gray-400 leading-relaxed uppercase tracking-widest">
                Shop No.8 Basement Floor, <br />Nasheman-e-Zohra Apt, <br />Huda College Road, <br />Near Kotergate Masjid, <br />Bhiwandi - 421302
              </address>
            </div>
          </div>

        </div>

        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start space-y-2">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em]">
              © {new Date().getFullYear()} SHIFA CLASSES - ALL RIGHTS RESERVED
            </p>
            <p className="text-[10px] font-black text-nsitBlue uppercase tracking-[0.4em]">
              Developed By Ebad Ansari
            </p>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-black text-gray-900 uppercase tracking-[0.4em]">
            <span>Mushahid Sir</span>
            <span className="w-1 h-1 bg-nsitRed rounded-full"></span>
            <span>Since 2014</span>
          </div>
        </div>

      </div>

      {/* Extreme Poster Background Elements */}
      <div className="absolute bottom-[-10%] left-[-5%] text-[30vw] font-black text-gray-50 opacity-[0.05] select-none pointer-events-none tracking-tighter uppercase leading-none">
        2014
      </div>
    </footer>
  );
};

export default Footer;
