import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const educationData = [
  {
    school: 'ABES Engineering College (AKTU), Ghaziabad',
    degree: 'B.Tech in Information Technology',
    score: 'CGPA: 7.5',
    duration: 'Nov 2022 – July 2026',
  },
  {
    school: 'St. Anne’s Sr. Sec. School',
    degree: 'Class 12th (CBSE)',
    score: '85%',
    duration: 'Apr 2020 – July 2021',
  },
  {
    school: 'St. Anne’s Sr. Sec. School',
    degree: 'Class 10th (CBSE)',
    score: '79%',
    duration: 'Apr 2018 – July 2019',
  }
];

const extraData = [
  {
    club: 'Chess Club — ABES Engineering College',
    role: 'Event Coordinator',
    desc: 'Managed multiple chess tournaments with 100+ contestants in each.',
  },
  {
    club: 'Environment Club',
    role: 'Active Member',
    desc: 'Participated in sustainability drives and waste management campaigns.',
  }
];

const certData = [
  'HackerRank - Problem Solving',
  'HackerRank - Frontend Development',
  'HackerRank - Backend Development'
];

const Education = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-32 px-6 md:px-12 bg-luxury-gray relative" ref={containerRef}>
      <div className="container mx-auto max-w-7xl">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Education Timeline */}
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tighter mb-12"
            >
              Education
            </motion.h2>
            
            <div className="relative border-l border-white/10 pl-8 ml-4 space-y-12">
              {educationData.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  className="relative group"
                >
                  <div className="absolute -left-[41px] top-2 w-5 h-5 rounded-full bg-luxury-gray border border-[#c5a059] group-hover:bg-[#c5a059] transition-colors duration-300"></div>
                  <h3 className="text-xl font-display font-bold text-white mb-1 group-hover:text-[#c5a059] transition-colors">{item.degree}</h3>
                  <div className="text-[#c5a059] text-xs uppercase tracking-widest mb-3">{item.duration}</div>
                  <p className="text-gray-400 font-medium">{item.school}</p>
                  <p className="text-gray-500 text-sm mt-1">Score: <span className="text-white">{item.score}</span></p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Extracurricular & Certifications */}
          <div className="flex flex-col gap-16">
            
            {/* Extracurricular */}
            <div>
              <motion.h2 
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tighter mb-12"
              >
                Leadership
              </motion.h2>
              <div className="grid gap-6">
                {extraData.map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    className="p-6 bg-neutral-900/50 border border-white/5 rounded-xl hover:border-[#c5a059]/30 transition-all duration-300 group hover:-translate-y-1"
                  >
                    <h3 className="text-lg font-bold text-white group-hover:text-[#c5a059] transition-colors">{item.role}</h3>
                    <p className="text-sm text-[#c5a059] mb-3">{item.club}</p>
                    <p className="text-gray-400 font-light text-sm">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <motion.h2 
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tighter mb-8"
              >
                Certifications
              </motion.h2>
              <div className="flex flex-wrap gap-4">
                {certData.map((cert, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    className="px-5 py-3 bg-neutral-900 border border-white/10 rounded-lg text-sm text-gray-300 font-medium hover:bg-[#c5a059] hover:text-black hover:border-[#c5a059] transition-all duration-300 cursor-default"
                  >
                    {cert}
                  </motion.div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Education;
