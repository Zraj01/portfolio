import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import Magnetic from './Magnetic';
import InteractiveText from './InteractiveText';

const Hero = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // Parallax effect on mouse move for the background elements
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 20;
      const y = (clientY / window.innerHeight - 0.5) * 20;

      gsap.to('.hero-glow', {
        x: x * 2,
        y: y * 2,
        duration: 1,
        ease: 'power2.out'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const textVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: (i) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: 0.5 + i * 0.1,
        duration: 1,
        ease: [0.6, 0.05, -0.01, 0.9]
      }
    })
  };

  return (
    <section 
      ref={containerRef}
      className="relative h-screen flex flex-col justify-center items-center overflow-hidden px-6"
    >
      {/* Background glow effects */}
      <div className="hero-glow absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-[#c5a059] rounded-full mix-blend-screen filter blur-[120px] opacity-10 animate-pulse-slow"></div>
      <div className="hero-glow absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] bg-white rounded-full mix-blend-screen filter blur-[100px] opacity-5"></div>

      <div className="z-10 w-full max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="overflow-hidden mb-4">
          <motion.p 
            custom={0}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="text-[#c5a059] font-medium tracking-widest uppercase text-sm md:text-base"
          >
            Portfolio Showcase
          </motion.p>
        </div>

        <div className="overflow-hidden">
          <h1 className="text-[12vw] md:text-[8vw] lg:text-[7rem] font-display font-bold leading-[0.9] tracking-tighter uppercase">
            <InteractiveText text="Raj" className="text-white" />{' '}
            <InteractiveText text="Choudhary" className="text-white" />
          </h1>
        </div>

        <div className="mt-8 flex flex-col items-center overflow-hidden">
          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="flex flex-wrap justify-center gap-4 text-gray-400 font-light text-lg md:text-xl"
          >
            <span>MERN Stack Developer</span>
            <span className="hidden md:inline">•</span>
            <span>Frontend Developer</span>
            <span className="hidden md:inline">•</span>
            <span>Problem Solver</span>
          </motion.div>
          
          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="mt-6 text-gray-400 max-w-2xl text-center font-light leading-relaxed text-sm md:text-base"
          >
            "Building scalable web experiences with clean code & premium user interfaces."
          </motion.p>
        </div>

        <motion.div 
          custom={4}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="mt-12 flex flex-col sm:flex-row gap-6 items-center"
        >
          <Magnetic>
            <a href="#projects" className="group relative px-8 py-4 bg-white text-black font-medium overflow-hidden rounded-full transition-transform hover:scale-105">
              <span className="relative z-10">View Work</span>
              <div className="absolute inset-0 bg-[#c5a059] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out z-0"></div>
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#contact" className="group px-8 py-4 border border-white/30 text-white font-medium rounded-full hover:bg-white/5 transition-all duration-300">
              Contact Me
            </a>
          </Magnetic>
          <Magnetic>
            <a href="https://drive.google.com/file/d/17zbAcbWGZOvnv0wO97ehtZ7lVOmLnBVl/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors duration-300">
              Download Resume
              <span className="transform group-hover:translate-y-1 transition-transform">↓</span>
            </a>
          </Magnetic>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 overflow-hidden">
          <motion.div 
            className="w-full h-1/2 bg-white"
            animate={{ y: [0, 50] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
