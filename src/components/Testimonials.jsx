import React from 'react';

const testimonials = [
  {
    name: "Rahul Sharma",
    course: "Full Stack Development",
    text: "NSIT provided me with the practical skills I needed to land my dream job. The mentors are incredibly supportive.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Priya Patel",
    course: "Data Science",
    text: "The curriculum at NSIT is up-to-date with industry standards. I appreciated the balance between theory and real-world application.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Amit Kumar",
    course: "Web Design",
    text: "Transitioning into design was smooth thanks to NSIT. The focus on portfolio building helped me showcase my work.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Sneha Reddy",
    course: "Python Programming",
    text: "I started as a total beginner. Now I'm building complex automation scripts. The step-by-step guidance was perfect.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Vikram Singh",
    course: "UI/UX Design",
    text: "The practical approach at NSIT is what sets it apart. Working on real industry briefs gave me so much confidence.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Anjali Gupta",
    course: "Digital Marketing",
    text: "The career guidance and placement support at NSIT are top-notch. They really care about your future career path.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Rohan Verma",
    course: "C++ Programming",
    text: "Deep technical concepts were explained in a very simplified manner. It's the best place to clear your coding basics.",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Meera Khan",
    course: "Graphic Design",
    text: "Creative freedom combined with professional techniques. NSIT helped me find my own unique style as a designer.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop"
  }
];

const TestimonialCard = ({ t }) => (
  <div className="flex-shrink-0 w-[350px] mx-6 group">
    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 relative overflow-hidden h-full flex flex-col">
      {/* Decorative Quote Icon */}
      <div className="absolute top-4 right-6 text-5xl text-gray-50 group-hover:text-nsitRed/5 transition-colors font-serif italic pointer-events-none">“</div>
      
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-lg border-2 border-white group-hover:scale-110 transition-transform duration-500">
          <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
        </div>
        <div>
          <h3 className="text-lg font-black text-nsitBlue tracking-tight">{t.name}</h3>
          <span className="text-[9px] font-black text-nsitRed uppercase tracking-[0.2em]">{t.course}</span>
        </div>
      </div>

      <p className="text-gray-600 leading-relaxed italic text-sm flex-grow">
        "{t.text}"
      </p>

      {/* Star Rating Overlay */}
      <div className="mt-4 flex gap-1">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="w-3 h-3 text-nsitRed" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" />
          </svg>
        ))}
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  // Split testimonials for two rows
  const firstRow = testimonials.slice(0, 4);
  const secondRow = testimonials.slice(4, 8);

  return (
    <section id="testimonials" className="py-32 pb-64 bg-white overflow-hidden relative">
      
      {/* Massive Background Poster Typography */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] select-none pointer-events-none text-[35vw] font-black tracking-tighter text-nsitBlue leading-none uppercase">
        VIBES
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 text-center relative z-10">
        <div className="inline-flex items-center space-x-3 mb-6 animate-reveal">
          <span className="w-12 h-[2px] bg-nsitRed"></span>
          <span className="text-xs font-black tracking-[0.6em] text-nsitRed uppercase">Community Feedback</span>
          <span className="w-12 h-[2px] bg-nsitRed"></span>
        </div>
        <h2 className="text-6xl md:text-8xl font-black text-nsitBlue tracking-tighter uppercase leading-[0.85]">
          Voices of <br />
          <span className="text-nsitRed italic">Achievement</span>
        </h2>
      </div>

      {/* Infinite Scrolling Rows */}
      <div className="relative space-y-12">
        {/* Row 1: Left to Right */}
        <div className="flex overflow-hidden">
          <div className="flex animate-marquee pause-on-hover">
            {/* Double the array for seamless looping */}
            {[...firstRow, ...firstRow, ...firstRow].map((t, i) => (
              <TestimonialCard key={i} t={t} />
            ))}
          </div>
        </div>

        {/* Row 2: Right to Left */}
        <div className="flex overflow-hidden">
          <div className="flex animate-marquee-reverse pause-on-hover">
            {/* Double the array for seamless looping */}
            {[...secondRow, ...secondRow, ...secondRow].map((t, i) => (
              <TestimonialCard key={i} t={t} />
            ))}
          </div>
        </div>
      </div>

      {/* Floating Abstract "Grainy" Elements */}
      <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-nsitRed/5 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-nsitBlue/5 rounded-full blur-[120px] -z-10"></div>
      
      {/* Scrolling Text Ribbon */}
      <div className="mt-32 py-10 bg-gray-900 overflow-hidden rotate-[-2deg] scale-105 shadow-2xl relative z-20">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array(10).fill(0).map((_, i) => (
            <span key={i} className="text-white text-4xl md:text-6xl font-black uppercase tracking-tighter mx-10 opacity-30">
              Transforming Lives <span className="text-nsitRed mx-4">•</span> Since 2008 <span className="text-nsitRed mx-4">•</span> Build Your Future
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;