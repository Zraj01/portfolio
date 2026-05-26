import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import use3DTilt from '../hooks/use3DTilt';
import InteractiveText from './InteractiveText';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Task Management System',
    category: 'Web Development Internship',
    tech: ['React Hooks', 'Tailwind CSS', 'State Management'],
    description: 'A centralized task management platform developed during my internship at Codsoft to improve collaboration and project tracking. Built a responsive UI and optimized component rendering.',
    image: '/task-management.png',
    contain: true,
    noFilter: true,
    aspect: 'aspect-[934/626]'
  },
  {
    title: 'SmartUI Generator',
    category: 'AI Full-Stack Application',
    tech: ['MERN Stack', 'Gemini AI', 'REST APIs', 'Tailwind CSS'],
    description: 'Full-stack AI tool using Gemini API that generates reusable React components from prompts. Reduced frontend development time by 40% using optimized prompt engineering and JSON parsing.',
    image: '/smart-ui.png',
    contain: true,
    noFilter: true,
    aspect: 'aspect-[929/623]'
  },
  {
    title: 'Chest Disease Detection',
    category: 'Medical Diagnostic Platform',
    tech: ['MERN Stack', 'JWT', 'REST APIs', 'React'],
    description: 'A full-stack medical diagnostic platform featuring JWT authentication and a dashboard for Pneumonia/TB prediction with real-time result rendering.',
    image: '/chest-disease.png',
    contain: true,
    noFilter: true,
    aspect: 'aspect-[884/609]'
  }
];

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const yImage = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const isEven = index % 2 === 0;

  // 3D tilt hook for the preview image container
  const { ref: tiltRef, style: tiltStyle } = use3DTilt(10);

  return (
    <div 
      ref={cardRef} 
      onMouseEnter={() => window.dispatchEvent(new CustomEvent('project-hover', { detail: { index } }))}
      onMouseLeave={() => window.dispatchEvent(new CustomEvent('project-hover', { detail: { index: -1 } }))}
      className="project-card sticky top-0 w-full h-screen flex items-center justify-center bg-[#050505]/75 backdrop-blur-[6px] border-t border-white/5 overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${isEven ? '' : 'lg:flex-row-reverse'}`}>
          
          {/* Image Side with 3D Tilt and Specular Highlight */}
          <div 
            ref={tiltRef}
            style={{ ...tiltStyle, transformStyle: 'preserve-3d' }}
            className={`w-full lg:w-1/2 overflow-hidden rounded-xl relative ${project.aspect || 'aspect-[4/3]'} ${project.contain ? 'bg-[#030712]' : ''} border border-white/10 hover:border-[#c5a059]/40 transition-colors duration-500`}
          >
            {/* Specular gloss highlight overlay */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
              style={{
                background: `radial-gradient(circle at var(--gloss-x, 50%) var(--gloss-y, 50%), rgba(255, 255, 255, 0.12) 0%, transparent 65%)`,
                transform: 'translateZ(10px)'
              }}
            />
            <motion.div 
              className="absolute left-0 right-0 w-full h-[130%] -top-[15%]"
              style={{ y: project.contain ? 0 : yImage }}
            >
              <div 
                className={`absolute inset-0 transition-all duration-1000 group-hover:scale-105 ${
                  project.contain ? 'bg-contain bg-center bg-no-repeat' : 'bg-cover bg-center'
                } ${
                  project.noFilter ? '' : 'filter grayscale contrast-110 brightness-[0.8] group-hover:grayscale-0 group-hover:brightness-100 mix-blend-luminosity group-hover:mix-blend-normal'
                }`}
                style={{ backgroundImage: `url(${project.image})` }}
              />
              {!project.noFilter && <div className="absolute inset-0 bg-luxury-black/40 group-hover:bg-transparent transition-colors duration-700"></div>}
            </motion.div>
          </div>

          {/* Content Side with 3D Entrance */}
          <motion.div 
            initial={{ opacity: 0, x: isEven ? 60 : -60, rotateY: isEven ? -15 : 15 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.0, ease: "easeOut" }}
            style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
            className="w-full lg:w-1/2 flex flex-col justify-center text-left"
          >
            <div className="overflow-hidden mb-4">
              <motion.p 
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                className="text-[#c5a059] font-medium tracking-widest uppercase text-xs md:text-sm"
              >
                0{index + 1} — {project.category}
              </motion.p>
            </div>

            <div className="mb-6">
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white tracking-tighter leading-tight">
                <InteractiveText text={project.title} />
              </h3>
            </div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-400 font-light text-lg leading-relaxed mb-8"
            >
              {project.description}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap gap-2 mb-10"
            >
              {project.tech.map((t, i) => (
                <span key={i} className="px-4 py-1.5 border border-white/10 rounded-full text-xs text-gray-300 bg-white/5">
                  {t}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <a href="#" className="inline-flex items-center gap-4 text-white uppercase tracking-widest text-sm font-medium group/btn">
                Explore Project
                <span className="w-12 h-[1px] bg-white group-hover/btn:w-20 group-hover/btn:bg-[#c5a059] transition-all duration-300"></span>
              </a>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  useEffect(() => {
    // GSAP ScrollTrigger Stacked Card Scaling Animation
    const cards = gsap.utils.toArray('.project-card');
    cards.forEach((card, i) => {
      if (i === cards.length - 1) return; // Skip last card scaling
      
      const nextCard = cards[i + 1];
      
      gsap.to(card, {
        scale: 0.92,
        y: -30,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: nextCard,
          start: 'top 85%',
          end: 'top 15%',
          scrub: true,
        }
      });
    });
  }, []);

  return (
    <section id="projects" className="bg-transparent relative z-10 pt-32">
      <div className="container mx-auto px-6 md:px-12 mb-20 text-center flex flex-col items-center">
        <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter">
          <InteractiveText text="Selected Works" />
        </h2>
        <div className="h-[1px] w-24 bg-[#c5a059] mt-6"></div>
      </div>
      
      <div className="relative flex flex-col w-full">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
