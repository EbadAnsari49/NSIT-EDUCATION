import React from 'react';

const Methodology = () => {
  const pillars = [
    { 
      title: 'CONCEPTUAL', 
      desc: 'Focus on root concepts rather than rote learning.', 
      icon: '🧠',
      accent: 'bg-nsitBlue'
    },
    { 
      title: 'PRACTICAL', 
      desc: 'Real-world projects and hands-on lab sessions.', 
      icon: '💻',
      accent: 'bg-nsitRed'
    },
    { 
      title: 'MODERN', 
      desc: 'Curriculum updated to match 2026 industry standards.', 
      icon: '🚀',
      accent: 'bg-orange-500'
    },
    { 
      title: 'PERSONAL', 
      desc: 'Small batches for individual attention to every student.', 
      icon: '🤝',
      accent: 'bg-emerald-500'
    }
  ];

  return (
    <section className="relative z-20 py-48 bg-white overflow-hidden border-t border-gray-100">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-nsitBlue/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 select-none pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row items-start gap-24">
          
          {/* Content Side */}
          <div className="flex-1 lg:sticky lg:top-40">
            <div className="inline-flex items-center space-x-4 mb-10 group">
              <span className="w-16 h-[3px] bg-nsitRed transition-all duration-500 group-hover:w-24"></span>
              <span className="text-sm font-black tracking-[0.8em] text-nsitRed uppercase">The NSIT Way</span>
            </div>
            
            <h2 className="text-7xl md:text-[9vw] font-black text-gray-900 tracking-tighter leading-[0.8] uppercase mb-16 relative">
              OUR <br />
              <span className="text-nsitBlue italic relative">
                PHILOSOPHY
                <svg className="absolute -bottom-4 left-0 w-full h-8 text-nsitRed/20 -z-10" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0 10 Q25 0 50 10 T100 10" fill="none" stroke="currentColor" strokeWidth="8" />
                </svg>
              </span>
            </h2>

            <div className="space-y-8 max-w-lg">
              <p className="text-2xl font-bold text-gray-500 uppercase tracking-tight leading-snug">
                "WE DON'T JUST TEACH SUBJECTS; WE <span className="text-nsitBlue">ARCHITECT FUTURES</span> THROUGH A RIGOROUS PEDAGOGICAL FRAMEWORK."
              </p>
              
              <div className="pt-8 flex items-center gap-6">
                <div className="flex -space-x-4">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Student" />
                    </div>
                  ))}
                </div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-400">
                  Trusted by <span className="text-nsitBlue">5000+</span> alumni
                </p>
              </div>
            </div>
          </div>

          {/* Pillars Grid Side */}
          <div className="flex-1 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-1000">
              {pillars.map((p, i) => (
                <div 
                  key={i} 
                  className={`group relative p-10 bg-white rounded-[3rem] border border-gray-100 hover:border-nsitBlue/20 transition-all duration-700 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] hover:-translate-y-4`}
                >
                  {/* Card Background Glow */}
                  <div className={`absolute inset-0 ${p.accent}/0 group-hover:${p.accent}/5 rounded-[3rem] transition-colors duration-700`}></div>
                  
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-12">
                      <div className={`w-16 h-16 ${p.accent} text-white rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                        {p.icon}
                      </div>
                      <span className="text-5xl font-black text-gray-100 group-hover:text-nsitBlue/10 transition-colors duration-500">0{i+1}</span>
                    </div>

                    <h3 className="text-3xl font-black text-gray-900 mb-6 tracking-tighter uppercase italic group-hover:text-nsitBlue transition-colors">
                      {p.title}
                    </h3>
                    
                    <p className="text-gray-400 group-hover:text-gray-600 font-bold text-base leading-relaxed uppercase tracking-tight transition-colors">
                      {p.desc}
                    </p>

                    <div className="mt-8 pt-8 border-t border-gray-50 flex items-center text-nsitBlue opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                      <span className="text-xs font-black uppercase tracking-widest mr-2">Learn More</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pedagogy Watermark */}
            <div className="mt-20 text-right overflow-hidden">
               <span className="text-[12vw] font-black text-gray-900/5 select-none tracking-tighter uppercase block leading-none -mr-10">
                 PEDAGOGY
               </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Methodology;
