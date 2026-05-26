import React from 'react';
import { motion } from 'framer-motion';

/**
 * A component that splits text into individual characters and applies:
 * 1. A staggered 3D flip reveal on scroll.
 * 2. An interactive 3D spin and scale bounce on hover.
 * @param {object} props
 * @param {string} props.text The text content to animate.
 * @param {string} props.className Optional tailwind styling classes.
 */
export default function InteractiveText({ text, className = "" }) {
  const words = text.split(" ");

  // Stagger reveal container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.02,
        delayChildren: 0.15,
      }
    }
  };

  // 3D character flip variants
  const charVariants = {
    hidden: { 
      opacity: 0,
      y: 50,
      rotateX: -90,
      scale: 0.85,
    },
    visible: { 
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 14,
        stiffness: 110,
      }
    }
  };

  return (
    <motion.span
      className={`inline-block ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      style={{ perspective: "1000px" }}
    >
      {words.map((word, wordIdx) => (
        <span key={wordIdx} className="inline-block whitespace-nowrap mr-[0.25em]" style={{ transformStyle: "preserve-3d" }}>
          {word.split("").map((char, charIdx) => (
            <motion.span
              key={charIdx}
              variants={charVariants}
              className="inline-block origin-bottom hover:text-[#c5a059] cursor-default transition-colors duration-200 select-none"
              style={{ transformStyle: "preserve-3d" }}
              whileHover={{ 
                scale: 1.3,
                rotateY: 360,
                y: -12,
                z: 20,
                transition: { duration: 0.5, ease: "easeOut" }
              }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.span>
  );
}
