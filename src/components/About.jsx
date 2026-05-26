import React, { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import use3DTilt from '../hooks/use3DTilt';
import InteractiveText from './InteractiveText';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax image reveal
      gsap.fromTo('.about-image-wrapper',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.5,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
          }
        }
      );

      // Subtle image scale
      gsap.fromTo('.about-image',
        { scale: 1.2 },
        {
          scale: 1,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { number: '350+', label: 'Problems Solved' }
  ];

  // 3D tilt hook for the profile photo container
  const { ref: tiltRef, style: tiltStyle } = use3DTilt(10);

  return (
    <section id="about" ref={containerRef} className="py-32 px-6 md:px-12 bg-transparent relative z-10">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left: Image with 3D Tilt and Specular Highlight */}
          <div 
            ref={tiltRef}
            style={{ ...tiltStyle, transformStyle: 'preserve-3d' }}
            className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 group border border-white/5 hover:border-[#c5a059]/25 transition-all duration-500"
          >
            {/* Specular gloss highlight overlay */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
              style={{
                background: `radial-gradient(circle at var(--gloss-x, 50%) var(--gloss-y, 50%), rgba(255, 255, 255, 0.12) 0%, transparent 65%)`,
                transform: 'translateZ(10px)'
              }}
            />
            <div className="about-image-wrapper absolute inset-0 overflow-hidden rounded-sm bg-neutral-900">
              <div 
                className="about-image w-full h-full relative bg-cover bg-center transition-all duration-700 filter grayscale contrast-125 opacity-80 group-hover:grayscale-0 group-hover:opacity-100 mix-blend-luminosity group-hover:mix-blend-normal"
                style={{
                  backgroundImage: 'url("/profile.jpg")',
                  /* Scale by 1.15 and shift slightly to crop out the Gemini watermark in the corner */
                  transform: 'scale(1.15) translate(-2%, -2%)'
                }}
              >
                {/* Luxury gradient overlay to blend with background perfectly */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-90"></div>
                <div className="absolute inset-0 bg-[#c5a059]/10 mix-blend-overlay"></div>
              </div>
            </div>
            
            {/* Decorative elements separated in Z-space */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b border-l border-[#c5a059]/30 transition-all duration-500 group-hover:border-[#c5a059]" style={{ transform: 'translateZ(-15px)' }}></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 border-t border-r border-[#c5a059]/30 transition-all duration-500 group-hover:border-[#c5a059]" style={{ transform: 'translateZ(-15px)' }}></div>
          </div>

          {/* Right: Content */}
          <div ref={textRef} className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h2 className="text-sm font-medium tracking-[0.3em] uppercase text-[#c5a059] mb-4">
                <InteractiveText text="About Me" />
              </h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-8">
                <InteractiveText text="Crafting digital" /> <br />
                <InteractiveText 
                  text="masterpieces." 
                  className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500" 
                />
              </h3>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="space-y-6 text-gray-400 font-light text-lg"
            >
              <p>
                I am a passionate MERN Stack Developer and problem solver currently pursuing my B.Tech in Information Technology at ABES Engineering College.
              </p>
              <p>
                With a strong foundation in Data Structures and Algorithms and a keen eye for premium design, I specialize in building scalable web experiences with clean code and modern user interfaces.
              </p>
            </motion.div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-1 gap-6 pt-8 border-t border-white/10">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="flex flex-col"
                >
                  <span className="text-3xl md:text-4xl font-display font-bold text-white mb-2">{stat.number}</span>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
