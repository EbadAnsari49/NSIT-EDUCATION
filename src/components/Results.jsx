import React from 'react';

const Results = () => {
  const toppers = [
    {
      name: 'Isra',
      title: 'SSC TOPPER 2025',
      score: '93%',
      color: 'nsitRed',
      achievement: 'Excellence in Mathematics',
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop'
    },
    {
      name: 'Zeenat',
      title: 'HSC PCB TOPPER 2025',
      score: '92%',
      color: 'nsitBlue',
      achievement: 'Highest in Biology',
      img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop'
    }
  ];

  return (
    <section id="results" className="py-32 bg-gray-50 relative overflow-hidden">
              {/* Background Video */}
            <div className="absolute inset-0 z-0">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover opacity-40"
                  >
                  <source src="/public/Video/Background.mp4" type="video/mp4" />
                </video>

          <div className="absolute inset-0 bg-linear-to-b from-gray-50 via-transparent to-gray-50"></div>
        </div>

     

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-32">
          <div className="inline-block relative mb-12 group">
            <div className="absolute -inset-8 bg-nsitRed blur-3xl opacity-10 group-hover:opacity-30 transition-opacity"></div>
            <h2 className="text-6xl md:text-9xl font-black text-gray-900 tracking-tighter uppercase relative">
              OUR <span className="text-nsitRed italic">LEGACY</span>
            </h2>
          </div>
          <p className="text-xl md:text-3xl font-bold text-gray-400 max-w-2xl mx-auto uppercase tracking-widest italic">
            Consistently producing toppers for over a decade.
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-12 lg:gap-24 justify-center items-stretch">
          {toppers.map((topper, index) => (
            <div key={index} className="flex-1 max-w-xl group">
              <div className="relative h-full bg-white/80 backdrop-blur-xl border border-white rounded-[3.5rem] p-12 shadow-[0_30px_100px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_100px_rgba(0,0,0,0.08)] transition-all duration-700 transform group-hover:-translate-y-6 overflow-hidden">
                
                {/* Floating Score Badge */}
                <div className={`absolute -top-10 -right-4 w-32 h-32 ${topper.color === 'nsitRed' ? 'bg-nsitRed' : 'bg-nsitBlue'} rounded-full flex flex-col items-center justify-center text-white shadow-2xl transform rotate-12 group-hover:rotate-0 transition-transform duration-500 border-4 border-white z-20`}>
                  <span className="text-4xl font-black leading-none">{topper.score}</span>
                  <span className="text-[10px] font-black uppercase tracking-widest">Marks</span>
                </div>

                <div className="flex flex-col items-center text-center relative z-10">
                  {/* Student Photo with Artistic Frame */}
                  <div className="w-56 h-56 rounded-[3.5rem] bg-gray-50 flex items-center justify-center mb-10 overflow-hidden relative border-4 border-white shadow-2xl group-hover:border-nsitRed/30 transition-colors">
                    <img 
                      src={topper.img} 
                      alt={topper.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                    />
                    <div className={`absolute inset-0 bg-linear-to-t ${topper.color === 'nsitRed' ? 'from-nsitRed/20' : 'from-nsitBlue/20'} to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                  </div>

                  <span className="text-xs font-black text-nsitRed uppercase tracking-[0.4em] mb-4 opacity-50 block">
                    {topper.title}
                  </span>
                  
                  <h3 className="text-5xl font-black text-gray-900 mb-6 tracking-tighter uppercase">
                    {topper.name}
                  </h3>

                  <div className="w-full bg-gray-50/50 border border-gray-100/50 p-6 rounded-3xl group-hover:bg-white transition-colors">
                    <p className="text-gray-400 font-bold italic text-lg leading-relaxed">
                      "{topper.achievement}"
                    </p>
                  </div>
                </div>

                {/* Bottom Signature Line */}
                <div className="mt-12 flex items-center justify-center gap-4 relative z-10">
                  <div className="w-8 h-[2px] bg-gray-200"></div>
                  <span className="text-[10px] font-black text-gray-300 uppercase tracking-[0.5em]">Honor Student</span>
                  <div className="w-8 h-[2px] bg-gray-200"></div>
                </div>

                {/* Decorative background image for card */}
                <div className="absolute inset-0 z-0 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                  <img 
                    src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2073&auto=format&fit=crop" 
                    alt="Education Card Background" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* New Wall of Fame Section */}
        <div className="mt-48">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter uppercase">Wall of <span className="text-nsitRed italic">Fame</span></h3>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mt-4">Celebrating our consistent high-achievers</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              { name: "Faizan", score: "89%" }, { name: "Sana", score: "88%" },
              { name: "Ayan", score: "87%" }, { name: "Iqra", score: "86%" },
              { name: "Saif", score: "85%" }, { name: "Zaid", score: "84%" },
              { name: "Hina", score: "83%" }, { name: "Umar", score: "82%" },
              { name: "Alisha", score: "81%" }, { name: "Kabir", score: "80%" },
              { name: "Zara", score: "79%" }, { name: "Rehan", score: "78%" }
            ].map((s, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 flex flex-col items-center justify-center group hover:bg-nsitBlue transition-all duration-500 shadow-sm hover:shadow-xl">
                <span className="text-2xl font-black text-nsitRed group-hover:text-white mb-1 transition-colors">{s.score}</span>
                <span className="text-[10px] font-black text-gray-900 group-hover:text-white uppercase tracking-tighter transition-colors">{s.name}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-20 py-10 border-y border-gray-200 flex flex-col md:flex-row items-center justify-around gap-8 text-center">
            <div>
              <span className="block text-4xl font-black text-nsitBlue">500+</span>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Students Graduated</span>
            </div>
            <div>
              <span className="block text-4xl font-black text-nsitRed">98%</span>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Pass Percentage</span>
            </div>
            <div>
              <span className="block text-4xl font-black text-gray-900">15+</span>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Years Experience</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Results;
