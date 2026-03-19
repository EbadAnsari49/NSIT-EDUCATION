import React from 'react';

const Contact = () => {
  const phoneNumbers = ['9922215880', '9699180842'];

  return (
    <div id="contact">
      {/* Contact Hero Section with Video */}
      <section className="py-48 bg-white relative overflow-hidden">
        {/* Background Video: Admin Work */}
        <div className="absolute inset-0 z-0 opacity-50 transition-all duration-1000">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="public/Video/contact.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-white/40"></div>
        </div>

        <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 select-none pointer-events-none opacity-[0.03] whitespace-nowrap overflow-hidden z-0">
          <h2 className="text-[40vw] font-black leading-none uppercase tracking-tighter">BHIWANDI BHIWANDI BHIWANDI</h2>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-7xl md:text-[10vw] font-black text-nsitBlue tracking-tighter leading-[0.8] mb-12">
                LET'S <br />
                <span className="text-nsitRed italic">TALK.</span>
              </h2>
              <div className="w-20 h-2 bg-nsitBlue mb-12 hidden lg:block"></div>
              <p className="text-2xl font-bold text-gray-400 uppercase tracking-widest max-w-sm">
                Your journey to excellence starts with a single call.
              </p>
            </div>

            <div className="flex-1 w-full">
              <div className="space-y-4">
                {phoneNumbers.map((number, index) => (
                  <a 
                    key={index}
                    href={`tel:${number}`}
                    className="group block relative bg-white/80 backdrop-blur-md hover:bg-nsitBlue p-10 md:p-16 rounded-[4rem] transition-all duration-500 overflow-hidden border border-gray-100"
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-400 group-hover:text-white/50 transition-colors block mb-2">Office Line 0{index + 1}</span>
                        <span className="text-4xl md:text-6xl font-black text-gray-900 group-hover:text-white transition-colors tracking-tighter">{number}</span>
                      </div>
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-nsitBlue group-hover:scale-110 group-hover:rotate-45 transition-all shadow-xl">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visit & Map Section */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="flex-1 bg-white p-12 rounded-[4rem] border border-gray-100 shadow-sm group">
               <span className="text-nsitRed font-black uppercase tracking-[0.4em] text-[10px] mb-8 block">Visit Us</span>
               <address className="not-italic text-4xl md:text-5xl font-black text-gray-900 tracking-tighter leading-none mb-10 uppercase">
                 Above Axis Bank <br/>Near Asrar Hotel <br/>Bhiwandi
               </address>
               <div className="w-full h-96 rounded-3xl overflow-hidden shadow-2xl border-4 border-white group-hover:scale-[1.01] transition-transform duration-500">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.4253381671513!2d73.05151527520901!3d19.26388488198188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7bd169766649%3A0x19a0d1b329388f8d!2sDargah%20Rd%2C%20Narpoli%2C%20Bhiwandi%2C%20Maharashtra%20421305!5e0!3m2!1sen!2sin!4v1710864000000!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen="" 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
               </div>
            </div>

            <div className="w-full lg:w-[40%] bg-nsitBlue text-white p-12 rounded-[4rem] flex flex-col justify-between shadow-xl">
               <div>
                 <span className="text-nsitRed font-black uppercase tracking-[0.4em] text-[10px] mb-8 block">Schedule</span>
                 <h3 className="text-5xl font-black tracking-tighter uppercase mb-8 italic">OFFICE HOURS</h3>
               </div>
               <div className="space-y-6">
                  {[
                    { day: "Mon - Sat", time: "09:00 AM - 08:00 PM" },
                    { day: "Sunday", time: "Closed" }
                  ].map((h, i) => (
                    <div key={i} className="flex justify-between border-b border-white/10 pb-4">
                      <span className="font-black uppercase tracking-tighter">{h.day}</span>
                      <span className="text-white/70 font-bold">{h.time}</span>
                    </div>
                  ))}
               </div>
               <div className="mt-12 p-8 bg-white/5 rounded-3xl border border-white/10">
                 <p className="text-sm font-bold text-white/50 uppercase tracking-widest">Location</p>
                 <p className="text-lg font-black tracking-tight">Dargah Rd, Narpoli, Bhiwandi, Maharashtra 421305</p>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
