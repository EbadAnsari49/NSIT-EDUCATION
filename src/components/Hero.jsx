import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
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
       {/* Background Video: home Work */}
      <div className="absolute inset-0 z-0 opacity-40 group-hover:grayscale-0 transition-all duration-1000">
        
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          >
          <source src="public/Video/Home2.mp4" type="video/mp4" />
        </video>
       </div>
      {/* Hyper-Creative Background Layer */}
      <div 
        className="absolute inset-0 z-0 transition-transform duration-500 ease-out pointer-events-none"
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12">
          
          {/* Left Side: Impact Title */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center space-x-3 mb-6 animate-reveal">
              <span className="w-12 h-[2px] bg-nsitRed shadow-[0_0_10px_rgba(209,47,47,0.5)]"></span>
              <span className="text-sm font-black tracking-[0.6em] text-nsitRed uppercase">Infinite Wisdom</span>
            </div>
            
            <h1 className="relative">
              <span className="block text-[12vw] lg:text-[10vw] font-black text-nsitBlue leading-[0.8] tracking-tighter animate-reveal animate-delay-100 drop-shadow-2xl">NSIT</span>
              <span className="block text-[8vw] lg:text-[7vw] font-black text-nsitRed leading-[0.8] tracking-tighter animate-reveal animate-delay-200 ml-[5%]">EDUCATION</span>
              <div className="relative inline-block mt-4 animate-reveal animate-delay-300">
                <span className="block text-[4vw] lg:text-[3vw] font-black text-gray-900 leading-none tracking-[0.5em] border-b-[12px] border-nsitBlue/20 pb-2">CENTER</span>
                <div className="absolute -bottom-1 left-0 w-full h-1 bg-nsitBlue animate-shimmer bg-linear-to-r from-nsitBlue/0 via-nsitBlue to-nsitBlue/0"></div>
              </div>
            </h1>

            <div className="mt-12 space-y-8 animate-reveal animate-delay-400">
              <div className="relative">
                <p className="text-xl md:text-4xl text-gray-800 font-black italic leading-tight max-w-xl relative z-10">
                  "Turning pages today, <br /><span className="text-nsitRed">writing history</span> tomorrow."
                </p>
                <div className="absolute -left-4 -top-4 text-6xl text-gray-100 -z-10 select-none">“</div>
              </div>
              
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                {['Science', 'Commerce', 'Computer', 'Design'].map((tag) => (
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
                  <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-8 leading-tight uppercase tracking-tighter">
                    Shahana Education <br />& Welfare Society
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
