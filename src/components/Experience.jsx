import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Experience = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const experiences = [
    {
      role: 'Web Development Intern',
      company: 'Codsoft',
      duration: 'Jul 2025 – Aug 2025',
      location: 'Remote',
      project: 'Task Management System',
      description: [
        'Developed a centralized task management platform to improve collaboration and project tracking.',
        'Extensively used React Hooks (useState, useEffect) for state management and side effects.',
        'Built a fully responsive and modern UI using Tailwind CSS.',
        'Optimized component rendering to improve overall UI performance and responsiveness.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-32 px-6 md:px-12 bg-luxury-gray relative" ref={containerRef}>
      <div className="container mx-auto max-w-5xl">
        <div className="mb-20 text-center flex flex-col items-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter"
          >
            Experience
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="h-[1px] w-24 bg-[#c5a059] mt-6"
          />
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-[1px] bg-white/10"></div>

          {experiences.map((exp, index) => (
            <div key={index} className="relative flex flex-col md:flex-row justify-between items-center w-full mb-16">
              {/* Timeline dot */}
              <div className="absolute left-[-5px] md:left-1/2 transform md:-translate-x-1/2 w-[11px] h-[11px] rounded-full bg-[#c5a059] z-10 shadow-[0_0_15px_rgba(197,160,89,0.6)]"></div>

              {/* Content left (empty on mobile, takes space on desktop if index is even) */}
              <div className="hidden md:block md:w-5/12"></div>

              {/* Card */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className={`w-full pl-8 md:pl-0 md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:text-right md:pr-12' : 'md:ml-auto md:pl-12'}`}
              >
                <div className="bg-neutral-900/50 backdrop-blur-sm border border-white/5 p-8 rounded-xl hover:border-[#c5a059]/30 transition-colors duration-500 group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#c5a059]/5 rounded-full blur-3xl group-hover:bg-[#c5a059]/20 transition-all duration-500"></div>
                  
                  <h3 className="text-2xl font-display font-bold text-white mb-1 group-hover:text-[#c5a059] transition-colors">{exp.role}</h3>
                  <div className="flex flex-col md:flex-row gap-2 md:gap-4 text-sm text-gray-400 mb-6 md:justify-end">
                    <span className="font-medium text-white">{exp.company}</span>
                    <span className="hidden md:block">•</span>
                    <span>{exp.duration}</span>
                    <span className="hidden md:block">•</span>
                    <span>{exp.location}</span>
                  </div>

                  <div className="mb-4 text-left">
                    <span className="text-xs uppercase tracking-widest text-[#c5a059] mb-2 block">Project: {exp.project}</span>
                  </div>

                  <ul className="text-left space-y-3">
                    {exp.description.map((desc, i) => (
                      <li key={i} className="text-gray-400 font-light text-sm flex items-start gap-3">
                        <span className="text-[#c5a059] mt-1 text-[10px]">♦</span>
                        <span className="leading-relaxed">{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
