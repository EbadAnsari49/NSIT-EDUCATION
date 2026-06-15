import React from 'react';
import schoolImg from '../assets/school.jpg';
import sifaImg from '../assets/sifa.jpeg';

const Admissions = () => {
  const whyChooseUs = [
    { title: "100% Result-Oriented", desc: "Designed to maximize student performance in exams." },
    { title: "Experienced Faculty", desc: "Teachers with years of experience and passion." },
    { title: "Regular Tests", desc: "Frequent tests to track progress and identify areas for improvement." },
    { title: "Personal Attention", desc: "Small batches to ensure individual focus and doubt-solving." },
    { title: "Strong Foundation", desc: "Focus on clarity of concepts, not just rote learning." },
    { title: "Exam Preparation", desc: "Training to handle exams confidently and manage time effectively." }
  ];

  return (
    <div id="admissions">
      {/* Hero Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <img src={schoolImg} alt="Background" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-white/60"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
            <div className="max-w-2xl">
              <span className="text-nsitRed font-black uppercase tracking-[0.5em] text-xs mb-6 block border-l-4 border-nsitRed pl-4">Join the Elite</span>
              <h2 className="text-5xl sm:text-7xl lg:text-[8vw] font-black text-gray-900 tracking-tighter leading-[0.85]">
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

          {/* About Section Integration */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-3">
                <span className="w-8 h-[2px] bg-nsitRed"></span>
                <span className="text-xs font-black tracking-[0.4em] text-nsitRed uppercase">About Shifa Classes</span>
              </div>
              <h3 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase leading-none">
                English & Urdu <span className="text-nsitBlue italic">Medium</span>
              </h3>
              <p className="text-lg font-bold text-gray-500 uppercase tracking-tight leading-relaxed">
                Mushahid Sir’s Shifa Commerce Classes offers comprehensive education for students in both English and Urdu mediums, ensuring concept clarity and academic success.
              </p>
              <div className="p-8 bg-gray-50 rounded-[2.5rem] border-l-8 border-nsitBlue">
                <p className="text-sm font-black text-nsitBlue uppercase tracking-widest leading-relaxed">
                  "Education is not just about passing exams, but about building a strong foundation for future success."
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="h-64 bg-nsitBlue rounded-[3rem] p-8 text-white flex flex-col justify-end">
                  <span className="text-2xl font-black mb-2">8th / 9th / 10th</span>
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Standard</p>
                </div>
                <div className="h-48 bg-gray-100 rounded-[3rem] p-8 flex flex-col justify-end">
                   <span className="text-2xl font-black text-gray-900">XI / XII</span>
                   <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Commerce</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="h-48 bg-nsitRed rounded-[3rem] p-8 text-white flex flex-col justify-end">
                  <span className="text-2xl font-black">XI / XII</span>
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Science</p>
                </div>
                <div className="h-64 bg-gray-900 rounded-[3rem] p-8 text-white flex flex-col justify-end">
                  <span className="text-3xl font-black mb-2">17th No. Form</span>
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Special Batches</p>
                </div>
              </div>
            </div>
          </div>

          {/* Admission Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 bento-card p-12 bg-white/80 backdrop-blur-md border border-gray-100 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-10">
                <div className="relative w-24 h-24 transform rotate-45 bg-nsitRed/10 border-2 border-nsitRed/20 flex items-center justify-center group-hover:bg-nsitRed group-hover:scale-110 transition-all duration-700">
                  <div className="transform -rotate-45 flex flex-col items-center">
                    <span className="text-[10px] font-black text-nsitRed group-hover:text-white uppercase tracking-tighter">Seats</span>
                    <span className="text-2xl font-black text-nsitRed group-hover:text-white uppercase">Open</span>
                  </div>
                </div>
              </div>
              <h3 className="text-5xl md:text-7xl font-black text-gray-900 mb-8 tracking-tighter uppercase">Higher <br/><span className="text-nsitRed italic">Secondary</span></h3>
              <div className="flex flex-col md:flex-row gap-8 items-start md:items-end justify-between">
                <p className="text-gray-400 font-bold max-w-sm uppercase tracking-tighter text-xs leading-relaxed">
                  Complete preparation for X (SSC), XI & XII (Science & Commerce) with board-oriented teaching and career-oriented support.
                </p>
                <a 
                  href="https://wa.me/917972812023?text=Hi Mushahid Sir, I want to enroll today at NSIT."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-10 py-5 bg-nsitBlue text-white font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-nsitRed transition-colors shadow-xl inline-block"
                >
                  Enroll Today
                </a>
              </div>
            </div>

            <div className="bento-card p-10 bg-gray-900 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 z-0">
                <img src={sifaImg} alt="Foundation Background" className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-linear-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
              </div>
              <div className="relative z-10">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-60 block mb-4">Foundation</span>
                <h3 className="text-5xl font-black tracking-tighter">CLASS <br/>VIII & IX</h3>
              </div>
              <p className="text-xs font-bold opacity-80 leading-relaxed uppercase tracking-tight relative z-10">
                Focus on building strong fundamentals and preparing students for higher academic challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-6xl md:text-[8vw] font-black text-gray-900 tracking-tighter uppercase leading-none">
              WHY <span className="text-nsitRed italic">CHOOSE</span> US?
            </h2>
            <div className="w-24 h-[2px] bg-nsitBlue mx-auto mt-8"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, i) => (
              <div key={i} className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
                <div className="w-12 h-12 rounded-2xl bg-nsitBlue/5 flex items-center justify-center text-nsitBlue font-black text-xl mb-8 group-hover:bg-nsitBlue group-hover:text-white transition-colors">
                  {i + 1}
                </div>
                <h4 className="text-2xl font-black text-gray-900 mb-4 tracking-tighter uppercase italic">{item.title}</h4>
                <p className="text-gray-500 font-bold uppercase tracking-tighter text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-32 p-12 bg-gray-900 rounded-[4rem] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-96 h-96 bg-nsitRed/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:bg-nsitRed/20 transition-all duration-1000"></div>
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="max-w-2xl text-center lg:text-left">
                <span className="text-nsitRed font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">Our Mission</span>
                <h3 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase leading-none">
                  Empowering Students to <span className="text-nsitRed italic">Excel & Succeed.</span>
                </h3>
              </div>
              <a 
                href="https://wa.me/917972812023?text=Hi Mushahid Sir, I would like to contact NSIT for admissions."
                target="_blank"
                rel="noopener noreferrer"
                className="px-12 py-6 bg-white text-gray-900 font-black uppercase tracking-widest text-sm rounded-full hover:bg-nsitRed hover:text-white transition-all shadow-2xl whitespace-nowrap inline-block"
              >
                Contact Us Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
