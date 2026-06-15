import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import bookImg from '../assets/book.jpg';

const Hero = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 60,
        y: (e.clientY / window.innerHeight - 0.5) * 60
      });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center bg-white overflow-hidden">
       {/* Background Image: home Work */}
      <div className="absolute inset-0 z-0 opacity-40 md:opacity-50 transition-all duration-1000">
        <img 
          src={bookImg} 
          alt="Background" 
          className="w-full h-full object-cover object-center"
        />
       </div>
      {/* Hyper-Creative Background Layer */}
      <div 
        className="absolute inset-0 z-0 transition-transform duration-500 ease-out pointer-events-none hidden md:block"
        style={{ transform: `translate3d(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px, 0)` }}
      >
        {/* Books & Textures Overlay */}
        <div className="absolute inset-0 opacity-[0.08] mix-blend-multiply">
          <img 
            src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2073&auto=format&fit=crop" 
            alt="Library" 
            className="w-full h-full object-cover grayscale"
          />
        </div>

        {/* Floating Typography & Elements */}
        <div className="absolute top-[20%] left-[5%] opacity-[0.03] select-none">
          <span className="text-[25vw] font-black leading-none tracking-tighter vertical-text uppercase">LEARN</span>
        </div>
        <div className="absolute bottom-[10%] right-[5%] opacity-[0.03] select-none">
          <span className="text-[20vw] font-black leading-none tracking-widest uppercase">WRITE</span>
        </div>

        {/* Abstract "Coding" / "Text" Overlays */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full h-full opacity-[0.05] font-mono text-[10px] leading-relaxed overflow-hidden whitespace-pre">
          {Array(50).fill(0).map((_, i) => (
            <div key={i} className="animate-pulse" style={{ animationDelay: `${i * 100}ms` }}>
              {"const success = (student) => student.hardwork + student.consistency; ".repeat(10)}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20 lg:pt-0">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12">
          
          {/* Left Side: Impact Title */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center space-x-3 mb-6 animate-reveal">
              <span className="w-12 h-[2px] bg-nsitRed shadow-[0_0_10px_rgba(209,47,47,0.5)]"></span>
              <span className="text-sm font-black tracking-[0.2em] text-nsitRed uppercase">Since 2014 | 100% Results</span>
            </div>
            
            <h1 className="relative">
              <span className="block text-5xl sm:text-6xl lg:text-[6vw] font-black text-nsitBlue leading-[0.9] tracking-tighter animate-reveal animate-delay-100 drop-shadow-2xl">Mushahid Sir’s</span>
              <span className="block text-4xl sm:text-5xl lg:text-[5vw] font-black text-nsitRed leading-[0.9] tracking-tighter animate-reveal animate-delay-200 mt-2">Shifa Commerce Classes</span>
            </h1>

            <div className="mt-8 space-y-6 animate-reveal animate-delay-400">
              <div className="relative">
                 <p className="text-xl md:text-2xl text-gray-800 font-bold leading-tight max-w-xl relative z-10">
                   WhatsApp: <span className="text-nsitRed">7972812023, 9503180738</span>
                 </p>
              </div>
              
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                {['Commerce', 'Accounts', 'Economics', 'OCM'].map((tag) => (
                  <span key={tag} className="px-6 py-2 bg-white border border-gray-100 shadow-sm rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-nsitBlue hover:border-nsitBlue transition-all cursor-default">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Society Badge with Book Texture */}
          <div className="w-full lg:w-[45%] animate-reveal animate-delay-500">
            <div className="relative group">
              {/* Floating Book Icon Decorative */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-white rounded-full shadow-2xl flex items-center justify-center animate-float z-20 group-hover:scale-110 transition-transform">
                <svg className="w-16 h-16 text-nsitRed" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19,2L14,6.5V17.5L19,13V2M6.5,5C4.85,5 3.5,6.35 3.5,8V20C3.5,21.65 4.85,23 6.5,23H18V21H6.5C5.95,21 5.5,20.55 5.5,20V8C5.5,7.45 5.95,7 6.5,7H18V5H6.5M10,18.41L8.41,20L10,21.59L11.59,20L10,18.41Z" />
                </svg>
              </div>
              
              <div className="glass-card rounded-[5rem] p-12 md:p-20 relative overflow-hidden group-hover:shadow-[0_50px_100px_rgba(0,0,0,0.1)] transition-all duration-700">
                {/* Book Texture Overlay for Card */}
                <div className="absolute inset-0 z-0 opacity-[0.25]  group-hover:grayscale-0 group-hover:opacity-50 transition-all duration-1000">
                  <img 
                    src="https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=2074&auto=format&fit=crop" 
                    alt="Old Books" 
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="relative z-10">
                  <div className="w-20 h-1 bg-nsitRed mb-8 rounded-full"></div>
                  <h2 className="text-3xl md:text-4xl font-black text-rose-400 mb-8 leading-tight uppercase tracking-tighter">
                    SHIFA <span  className='text-4xl rounded-full bg-orange-200 text-emerald-500 opacity-[0.70] px-5'>COMMERCE</span> CLASSES 
                  </h2>
                  
                  <div className="grid grid-cols-2 gap-8 border-t border-gray-100/50 pt-8 mb-10">
                    <div>
                      <span className="text-[10px] font-black text-nsitRed uppercase tracking-[0.4em] mb-2 block">Reg. Code</span>
                      <span className="text-xl font-bold text-nsitBlue">MAH/338/2021</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-nsitRed uppercase tracking-[0.4em] mb-2 block">Thane F-No.</span>
                      <span className="text-xl font-bold text-nsitBlue">F - 43000</span>
                    </div>
                  </div>
                  
                  <Link to="/admissions">
  <button className="relative w-full py-6 bg-gray-900 text-white rounded-3xl text-xl font-black uppercase tracking-[0.3em] shadow-2xl overflow-hidden group/btn hover:bg-nsitRed transition-colors">
    <span className="relative z-10">Secure Admission</span>
  </button>
</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Page Progress Indicator */}
      <div className="absolute left-10 bottom-10 flex flex-col items-center gap-4 opacity-30">
        <span className="text-[10px] font-black vertical-text uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-20 bg-nsitBlue animate-shimmer"></div>
      </div>
    </section>
  );
};

export default Hero;
