import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  SiCplusplus, SiJavascript, SiHtml5, SiReact, SiNodedotjs, SiExpress, SiTailwindcss,
  SiMongodb, SiPostgresql, SiGit, SiGithub, SiPostman
} from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import use3DTilt from '../hooks/use3DTilt';
import InteractiveText from './InteractiveText';

const skillsData = [
  { category: 'Languages', items: [
    { name: 'C++', icon: <SiCplusplus className="text-2xl" /> },
    { name: 'JavaScript', icon: <SiJavascript className="text-2xl" /> },
    { name: 'SQL', icon: <SiPostgresql className="text-2xl" /> },
    { name: 'HTML5', icon: <SiHtml5 className="text-2xl" /> },
    { name: 'CSS3', icon: <FaCss3Alt className="text-2xl" /> },
  ]},
  { category: 'Frameworks', items: [
    { name: 'React.js', icon: <SiReact className="text-2xl" /> },
    { name: 'Node.js', icon: <SiNodedotjs className="text-2xl" /> },
    { name: 'Express.js', icon: <SiExpress className="text-2xl" /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-2xl" /> },
  ]},
  { category: 'Database & Tools', items: [
    { name: 'MongoDB', icon: <SiMongodb className="text-2xl" /> },
    { name: 'Git', icon: <SiGit className="text-2xl" /> },
    { name: 'GitHub', icon: <SiGithub className="text-2xl" /> },
    { name: 'Postman', icon: <SiPostman className="text-2xl" /> },
    { name: 'VS Code', icon: <VscVscode className="text-2xl" /> },
  ]},
  { category: 'Core Concepts', items: [
    { name: 'DSA', icon: <div className="text-xl font-display font-bold">DSA</div> },
    { name: 'OOPs', icon: <div className="text-xl font-display font-bold">OOP</div> },
    { name: 'REST APIs', icon: <div className="text-xl font-display font-bold">API</div> },
  ]}
];

const SkillCard = ({ skill, index }) => {
  const { ref, style } = use3DTilt(15);

  return (
    <motion.div
      ref={ref}
      style={{ ...style, transformStyle: 'preserve-3d' }}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
      }}
      className="group relative flex items-center gap-4 p-4 rounded-lg bg-neutral-900/40 border border-white/5 hover:border-[#c5a059]/25 transition-colors cursor-pointer overflow-hidden"
    >
      {/* Specular gloss highlight */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
        style={{
          background: `radial-gradient(circle at var(--gloss-x, 50%) var(--gloss-y, 50%), rgba(255, 255, 255, 0.08) 0%, transparent 65%)`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#c5a059]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="text-gray-400 group-hover:text-[#c5a059] transition-colors duration-300 z-10" style={{ transform: 'translateZ(20px)' }}>
        {skill.icon}
      </div>
      <span className="font-medium text-gray-300 group-hover:text-white transition-colors duration-300 z-10" style={{ transform: 'translateZ(10px)' }}>
        {skill.name}
      </span>
    </motion.div>
  );
};

const Skills = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 px-6 md:px-12 bg-transparent relative" ref={containerRef}>
      <div className="container mx-auto max-w-7xl">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter">
            <InteractiveText text="Technical Arsenal" />
          </h2>
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="h-[1px] w-full max-w-md bg-gradient-to-r from-[#c5a059] to-transparent mt-6 origin-left"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12">
          {skillsData.map((category, catIndex) => (
            <motion.div 
              key={catIndex}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={{
                visible: { transition: { staggerChildren: 0.1, delayChildren: catIndex * 0.2 } }
              }}
              className="flex flex-col gap-6"
            >
              <h3 className="text-xl font-display text-gray-500 uppercase tracking-widest border-b border-white/10 pb-4">
                {category.category}
              </h3>
              <div className="flex flex-col gap-3">
                {category.items.map((skill, index) => (
                  <SkillCard key={index} skill={skill} index={index} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
