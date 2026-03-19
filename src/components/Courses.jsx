import React from 'react';


const Courses = () => {
  const courses = [
    { title: 'CCC', desc: 'Course on Computer Concepts', duration: '3 Months', color: 'bg-nsitBlue' },
    { title: 'Tally Prime', desc: 'Financial Accounting with GST', duration: '3 Months', color: 'bg-nsitRed' },
    { title: 'Web Design', desc: 'Modern Web Development', duration: '6 Months', color: 'bg-nsitBlue' },
    { title: 'Advanced Excel', desc: 'Data Mastery & VBA', duration: '2 Months', color: 'bg-nsitRed' },
  ];

  return (
    <section id="courses" className="py-32 bg-gray-900 text-white overflow-hidden relative">
      {/* Background: Digital Tech & Cyber Theme */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" 
          alt="Cyber Background" 
          className="w-full h-full object-cover opacity-10 grayscale"
        />
        <div className="absolute inset-0 bg-linear-to-b from-gray-900 via-transparent to-gray-900"></div>
      </div>

      {/* High-End Poster Background Elements */}
      <div className="absolute top-20 right-[5%] text-[20vw] font-black text-white/5 select-none pointer-events-none tracking-tighter uppercase vertical-text">
        DIGITAL
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 mb-24">
          <div className="flex-1">
            <h2 className="text-7xl md:text-9xl font-black tracking-tighter mb-8 leading-none">
              SKILL <br />
              <span className="text-nsitRed italic">STACK</span>
            </h2>
            <div className="w-40 h-1 bg-nsitBlue"></div>
          </div>
          <div className="max-w-md text-gray-400">
            <p className="text-xl font-bold uppercase tracking-widest leading-relaxed italic">
              "Traditional learning meets modern execution. Elevate your career with our specialized curriculum."
            </p>
          </div>
        </div>

        {/* Overlapping Staggered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {courses.map((course, index) => (
            <div 
              key={index} 
              className={`group relative min-h-[400px] transition-all duration-700 ${index % 2 !== 0 ? 'md:mt-32' : ''}`}
            >
              {/* Back Card Decoration */}
              <div className="absolute inset-0 bg-white/5 rounded-[3rem] transform rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
              
              <div className="relative h-full bg-gray-800/80 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 flex flex-col justify-between overflow-hidden shadow-2xl">
                {/* Number Indicator */}
                <span className="absolute -top-10 -left-10 text-[180px] font-black text-white/5 select-none group-hover:text-nsitRed/10 transition-colors">
                  0{index + 1}
                </span>

                <div className="relative z-10">
                  <span className={`inline-block px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 ${course.color === 'bg-nsitBlue' ? 'bg-nsitBlue' : 'bg-nsitRed'}`}>
                    Certified
                  </span>
                  <h3 className="text-4xl md:text-5xl font-black text-white mb-2 leading-none uppercase tracking-tighter group-hover:italic transition-all">
                    {course.title}
                  </h3>
                  <p className="text-gray-400 font-bold max-w-xs">{course.desc}</p>
                </div>

                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Duration</span>
                    <span className="text-2xl font-black">{course.duration}</span>
                  </div>
                  <button className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-gray-900 group-hover:bg-nsitRed group-hover:text-white transition-all transform group-hover:rotate-45">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* New Certification Section */}
        <div className="mt-64 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative group">
            <div className="absolute -inset-10 bg-nsitRed/20 blur-[100px] group-hover:bg-nsitRed/30 transition-all"></div>
            <div className="relative bg-gray-800 p-12 rounded-[4rem] border border-white/10 overflow-hidden">
               <div className="absolute top-0 right-0 p-8">
                 <div className="w-24 h-24 bg-nsitRed rounded-full flex items-center justify-center text-white font-black text-xs uppercase tracking-tighter transform rotate-12 group-hover:rotate-0 transition-transform shadow-2xl">
                   Verified
                 </div>
               </div>
               <h3 className="text-4xl font-black mb-8 leading-tight">ISO 9001:2015 <br/><span className="text-nsitRed">CERTIFIED CENTER</span></h3>
               <p className="text-gray-400 font-bold mb-10 leading-relaxed uppercase tracking-tighter italic">
                 "Our certifications are globally recognized and highly valued by employers in the tech and accounting sectors."
               </p>
               <div className="flex flex-wrap gap-4">
                 {['Government Recognized', 'Lifetime Validity', 'Project Based'].map(tag => (
                   <span key={tag} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-400">{tag}</span>
                 ))}
               </div>
            </div>
          </div>

          <div className="space-y-12">
            <div className="inline-flex items-center space-x-3">
              <span className="w-12 h-[2px] bg-nsitBlue"></span>
              <span className="text-xs font-black tracking-[0.6em] text-nsitBlue uppercase">Career Pathway</span>
            </div>
            <h3 className="text-5xl md:text-7xl font-black tracking-tighter leading-none uppercase">From Learning <br/><span className="text-nsitRed italic">To Earning</span></h3>
            <div className="space-y-6">
              {[
                { title: "Skill Acquisition", desc: "Master the latest tools and technologies through our expert-led modules." },
                { title: "Portfolio Building", desc: "Build real-world projects that showcase your talent to potential employers." },
                { title: "Job Placement", desc: "Get direct access to our network of partner companies and interview opportunities." }
              ].map((step, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center font-black text-nsitRed group-hover:bg-nsitRed group-hover:text-white transition-all">
                    0{i+1}
                  </div>
                  <div>
                    <h4 className="text-xl font-black uppercase tracking-tighter mb-1">{step.title}</h4>
                    <p className="text-gray-400 text-sm font-bold uppercase tracking-tighter leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Courses;
