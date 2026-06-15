import React from 'react';


const Courses = () => {
  const courses = [
    { 
      category: '📚 English Medium',
      title: '8th Standard', 
      desc: 'Build a Strong Academic Foundation. Comprehensive coaching with personalized attention, regular assessments, and concept-based learning.', 
      highlight: 'Foundation', 
      color: 'bg-nsitBlue' 
    },
    { 
      category: '📚 English Medium',
      title: '9th Standard', 
      desc: 'Prepare for Future Success. Focused coaching covering all major subjects with weekly tests and doubt-solving sessions.', 
      highlight: 'Growth', 
      color: 'bg-nsitRed' 
    },
    { 
      category: '📚 English Medium',
      title: '10th Standard', 
      desc: 'Board Exam Excellence. Specialized SSC Board preparation with complete syllabus coverage and paper-solving techniques.', 
      highlight: 'SSC Board', 
      color: 'bg-nsitBlue' 
    },
    { 
      category: '📖 Urdu Medium',
      title: '8th Standard', 
      desc: 'Quality Education in Urdu Medium. Dedicated guidance with easy-to-understand teaching methods and individual support.', 
      highlight: 'Urdu Medium', 
      color: 'bg-nsitRed' 
    },
    { 
      category: '📖 Urdu Medium',
      title: '9th Standard', 
      desc: 'Concept-Based Learning. Comprehensive coaching focusing on strong fundamentals, subject mastery, and exam confidence.', 
      highlight: 'Confidence', 
      color: 'bg-nsitBlue' 
    },
    { 
      category: '📖 Urdu Medium',
      title: '10th Standard', 
      desc: 'Board-Oriented Preparation. Complete preparation for SSC Board with detailed explanations and regular tests.', 
      highlight: 'Success', 
      color: 'bg-nsitRed' 
    },
    { 
      category: '💼 XI Commerce',
      title: 'Class 11 Commerce', 
      desc: 'Start Your Commerce Journey. Expert coaching in Accounts, Economics, OCM, Maths, and IT with practical understanding.', 
      highlight: 'Commerce', 
      color: 'bg-nsitBlue' 
    },
    { 
      category: '💼 XII Commerce',
      title: 'Class 12 Commerce', 
      desc: 'Achieve Higher Results. Advanced coaching covering all board subjects with regular assessments and exam prep.', 
      highlight: 'Board Prep', 
      color: 'bg-nsitRed' 
    },
    { 
      category: '🔬 XI Science',
      title: 'Class 11 Science', 
      desc: 'Strong Foundation for Careers. Comprehensive Science coaching with concept clarity and guidance for academic excellence.', 
      highlight: 'Science', 
      color: 'bg-nsitBlue' 
    },
    { 
      category: '🔬 XII Science',
      title: 'Class 12 Science', 
      desc: 'Board & Competitive Prep. Focused coaching with complete syllabus coverage, revision programs, and board strategies.', 
      highlight: 'Science', 
      color: 'bg-nsitRed' 
    },
  ];

  return (
    <section id="courses" className="py-32 bg-gray-50 text-gray-900 overflow-hidden relative">
      {/* Background: Digital Tech & Cyber Theme */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" 
          alt="Cyber Background" 
          className="w-full h-full object-cover object-center opacity-5 grayscale"
        />
        <div className="absolute inset-0 bg-linear-to-b from-gray-50 via-transparent to-gray-50"></div>
      </div>

      {/* High-End Poster Background Elements */}
      <div className="absolute top-20 right-[5%] text-[20vw] font-black text-gray-900/5 select-none pointer-events-none tracking-tighter uppercase vertical-text hidden lg:block">
        SUCCESS
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 mb-24">
          <div className="flex-1">
            <h2 className="text-5xl sm:text-7xl lg:text-9xl font-black tracking-tighter mb-8 leading-none">
              OUR <br />
              <span className="text-nsitRed italic">COURSES</span>
            </h2>
            <div className="w-40 h-1 bg-nsitBlue"></div>
          </div>
          <div className="max-w-md text-gray-500">
            <p className="text-xl font-bold uppercase tracking-widest leading-relaxed italic">
              "Providing specialized coaching for School, Commerce, and Science sections with a track record of 100% results."
            </p>
          </div>
        </div>

        {/* Overlapping Staggered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <div 
              key={index} 
              className="group relative min-h-[350px] transition-all duration-700 hover:-translate-y-2"
            >
              <div className="relative h-full bg-white/80 backdrop-blur-xl border border-gray-100 rounded-[2rem] p-8 flex flex-col justify-between overflow-hidden shadow-2xl">
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-white ${course.color === 'bg-nsitBlue' ? 'bg-nsitBlue' : 'bg-nsitRed'}`}>
                      {course.highlight}
                    </span>
                    <span className="text-xs font-bold text-gray-400 italic">{course.category}</span>
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-2 leading-tight uppercase tracking-tighter group-hover:italic transition-all">
                    {course.title}
                  </h3>
                  <p className="text-gray-500 text-sm font-bold leading-relaxed">{course.desc}</p>
                </div>

                <div className="relative z-10 flex flex-col gap-6 mt-8">
                  <a 
                    href={`https://wa.me/917972812023?text=Hi Mushahid Sir, I am interested in enrolling for the "${course.category} - ${course.title}" course at Shifa Classes.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-gray-900 text-white font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-nsitRed transition-all duration-300 text-[10px] group/btn shadow-xl"
                  >
                    Enroll Now
                    <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                  <div className="w-8 h-1 bg-gray-200 rounded-full group-hover:w-16 group-hover:bg-nsitRed transition-all duration-500"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* New Certification Section */}
        <div className="mt-64 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative group">
            <div className="absolute -inset-10 bg-nsitRed/10 blur-[100px] group-hover:bg-nsitRed/20 transition-all"></div>
            <div className="relative bg-white p-12 rounded-[4rem] border border-gray-100 overflow-hidden shadow-2xl">
               <div className="absolute top-0 right-0 p-8">
                 <div className="w-24 h-24 bg-nsitRed rounded-full flex items-center justify-center text-white font-black text-xs uppercase tracking-tighter transform rotate-12 group-hover:rotate-0 transition-transform shadow-2xl">
                   Verified
                 </div>
               </div>
               <h3 className="text-4xl font-black mb-8 leading-tight">ISO 9001:2015 <br/><span className="text-nsitRed">CERTIFIED CENTER</span></h3>
               <p className="text-gray-500 font-bold mb-10 leading-relaxed uppercase tracking-tighter italic">
                 "Our certifications are globally recognized and highly valued by employers in the tech and accounting sectors."
               </p>
               <div className="flex flex-wrap gap-4">
                 {['Government Recognized', 'Lifetime Validity', 'Project Based'].map(tag => (
                   <span key={tag} className="px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-400">{tag}</span>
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
