import React from 'react';

const Admissions = () => {
  return (
    <section id="admissions" className="py-32 bg-white relative overflow-hidden">
       {/* Background Video: home Work */}
      <div className="absolute inset-0 z-0 opacity-50  group-hover:grayscale-0 transition-all duration-1000">
        
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          >
          <source src="public/Video/Admission.mp4" type="video/mp4" />
        </video>
       </div>
      {/* Background: Blueprint & Structure Theme */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1454165833767-027eeef1593e?q=80&w=2070&auto=format&fit=crop" 
          alt="Blueprint Growth" 
          className="w-full h-full object-cover opacity-[0.05] grayscale"
        />
        {/* Abstract Grid Overlay */}
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(to right, #f1f1f1 1px, transparent 1px), linear-gradient(to bottom, #f1f1f1 1px, transparent 1px)', backgroundSize: '100px 100px' }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
          <div className="max-w-2xl">
            <span className="text-nsitRed font-black uppercase tracking-[0.5em] text-xs mb-6 block border-l-4 border-nsitRed pl-4">Join the Elite</span>
            <h2 className="text-6xl md:text-9xl font-black text-gray-900 tracking-tighter leading-[0.85]">
              ADMISSIONS <br />
              <span className="text-nsitBlue italic">2025-26</span>
            </h2>
          </div>
          <div className="text-right hidden md:block">
            <div className="w-24 h-[2px] bg-nsitBlue ml-auto mb-6"></div>
            <p className="text-gray-400 font-black max-w-xs ml-auto uppercase tracking-widest text-[10px] leading-loose">
              Excellence is not an act, but a habit. Start your journey with NSIT Education Center.
            </p>
          </div>
        </div>

        {/* Bento Grid Layout with 3D Diamond Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-auto">
          
          {/* Main Card: Senior Section */}
          <div className="md:col-span-2 bento-card group p-12 flex flex-col justify-between border border-gray-100 hover:border-nsitRed/20 bg-white/80 backdrop-blur-md shadow-sm overflow-hidden">
          {/* Seat Badge */}
            <div className="absolute top-0 right-0 p-10">
              <div className="relative w-24 h-24 transform rotate-45 bg-nsitRed/10 border-2 border-nsitRed/20 flex items-center justify-center group-hover:bg-nsitRed group-hover:scale-110 transition-all duration-700 shadow-xl">
                <div className="transform -rotate-45 flex flex-col items-center">
                  <span className="text-[10px] font-black text-nsitRed group-hover:text-white uppercase tracking-tighter">Seats</span>
                  <span className="text-2xl font-black text-nsitRed group-hover:text-white">FULL</span>
                </div>
              </div>
            </div>
                 

            
            <div className="relative z-10">
              <h3 className="text-5xl md:text-7xl font-black text-gray-900 mb-8 tracking-tighter">X, XI & XII</h3>
              <div className="inline-block px-6 py-2 bg-nsitRed text-white font-black uppercase tracking-widest text-xs rounded-lg shadow-lg mb-4">
                Science & Commerce
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-end justify-between relative z-10 gap-8">
              <div className="space-y-4">
                 <p className="text-gray-400 font-bold max-w-sm leading-relaxed uppercase tracking-tighter text-xs">
                   Comprehensive coaching for Board Exams and Competitive Entrance Tests including NEET & JEE.
                 </p>
              </div>
              
              <div className="relative w-48 h-48 group-hover:scale-110 transition-transform duration-700">
                <div className="absolute inset-0 border-2 border-nsitRed rounded-[3rem] rotate-12 group-hover:rotate-45 transition-transform duration-1000"></div>
                <div className="absolute inset-0 bg-nsitRed rounded-[3rem] flex items-center justify-center text-center p-6 shadow-2xl">
                   <span className="text-white font-black uppercase tracking-tighter text-xl leading-tight">Apply <br/>Before <br/>May 30</span>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Card: Junior Section */}
          <div className="bento-card  group p-12 text-white flex flex-col justify-between overflow-hidden">
            <div className="absolute inset-0 opacity-10 grayscale pointer-events-none">
              <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop" alt="Books" className="w-full h-full object-cover" />
            </div>

            <div className="relative z-10">
              <span className="text-[10px] font-black tracking-[0.5em] text-nsitBlue uppercase mb-4 block">Foundation</span>
              <h3 className="text-6xl font-black tracking-tighter">VIII & IX</h3>
            </div>
            
            <div className="relative z-10 mt-8 pt-8 border-t border-white/10">
              <p className="text-sm font-medium text-gray-400 leading-relaxed mb-8 italic">
                Developing critical thinking and strong conceptual clarity for young minds.
              </p>
              <button className="w-full py-4 bg-nsitBlue hover:bg-white hover:text-nsitBlue text-white font-black uppercase tracking-widest text-xs transition-all rounded-xl shadow-xl">
                Enroll Today
              </button>
            </div>
          </div>

          {/* Dynamic Highlight Card */}
          <div className="bento-card bg-nsitBlue group p-10 flex flex-col justify-between text-white border-none shadow-2xl">
             <div className="text-4xl font-black tracking-tighter">100%</div>
             <div className="text-[10px] font-black uppercase tracking-widest opacity-60">Result Guarantee</div>
             <div className="mt-4 w-full h-[2px] bg-white/20"></div>
             <p className="text-xs font-bold leading-relaxed mt-4 opacity-80">
               Personalized attention to every student with regular mock tests and analysis.
             </p>
          </div>

          {/* Info Card */}
          <div className="md:col-span-2 bento-card bg-gray-50 p-10 flex items-center justify-between group border border-gray-200">
            <div className="flex gap-8 items-center">
              <div className="w-20 h-20 rounded-full bg-nsitRed/10 flex items-center justify-center text-nsitRed text-3xl font-black group-hover:scale-110 transition-transform">
                !
              </div>
              <div>
                <h4 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Limited Slots Available</h4>
                <p className="text-sm font-bold text-gray-400">Visit our office for a free trial class.</p>
              </div>
            </div>
          </div>

        </div>

        {/* New FAQ Section */}
        <div className="mt-48">
          <div className="text-center mb-20">
            <h3 className="text-5xl md:text-7xl font-black text-nsitBlue tracking-tighter uppercase">Common <span className="text-nsitRed italic">Questions</span></h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { q: "What is the admission criteria?", a: "We prioritize conceptual clarity. Students undergo a basic assessment to help us understand their current level and place them in the right batch." },
              { q: "Do you offer scholarship?", a: "Yes, we offer merit-based scholarships for students who excel in our internal entrance tests or have outstanding past academic records." },
              { q: "Are there weekend batches?", a: "Yes, we have specialized weekend batches designed for students who prefer a flexible learning schedule." },
              { q: "What about doubt clearing?", a: "We conduct dedicated doubt-clearing sessions every Friday, and students can also reach out to mentors during lab hours." }
            ].map((faq, i) => (
              <div key={i} className="p-10 bg-gray-50 rounded-[3rem] border border-gray-100 hover:border-nsitBlue transition-all group">
                <span className="text-nsitRed font-black text-xl mb-4 block group-hover:italic transition-all">Q. {faq.q}</span>
                <p className="text-gray-500 font-bold uppercase tracking-tighter text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Admissions;
