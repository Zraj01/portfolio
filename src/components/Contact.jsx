import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { SiLeetcode } from 'react-icons/si';
import { FaLinkedin, FaGithub, FaHackerrank } from 'react-icons/fa';

const Contact = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setFormState({ name: '', email: '', message: '' });
      alert('Message sent successfully!');
    }, 1500);
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const socials = [
    { name: 'LinkedIn', icon: <FaLinkedin />, url: 'https://www.linkedin.com/in/raj-choudhary-3b700428b/' },
    { name: 'GitHub', icon: <FaGithub />, url: 'https://github.com/Zraj01' },
    { name: 'LeetCode', icon: <SiLeetcode />, url: 'https://leetcode.com/u/rajchoudhary0311/' },
    { name: 'HackerRank', icon: <FaHackerrank />, url: 'https://www.hackerrank.com/profile/rajchoudhary0311' },
  ];

  return (
    <section id="contact" className="py-32 px-6 md:px-12 bg-luxury-black relative overflow-hidden" ref={containerRef}>
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-[#c5a059]/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Left: Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-sm font-medium tracking-[0.3em] uppercase text-[#c5a059] mb-4">Let's Connect</h2>
              <h3 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8">
                Got a project in <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">mind?</span>
              </h3>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-12"
            >
              <p className="text-gray-400 font-light text-lg mb-8 max-w-md">
                I'm currently available for freelance projects and full-time opportunities. Let's build something extraordinary together.
              </p>
              <div className="space-y-4">
                <div>
                  <span className="block text-xs uppercase tracking-widest text-gray-500 mb-1">Email</span>
                  <a href="mailto:rajchoudhary0311@gmail.com" className="text-xl md:text-2xl font-display font-medium text-white hover:text-[#c5a059] transition-colors relative group inline-block">
                    rajchoudhary0311@gmail.com
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#c5a059] transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <span className="block text-xs uppercase tracking-widest text-gray-500 mb-4">Follow Me</span>
              <div className="flex gap-4">
                {socials.map((social, i) => (
                  <a 
                    key={i}
                    href={social.url}
                    className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-black hover:bg-[#c5a059] hover:border-[#c5a059] transition-all duration-300"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="bg-neutral-900/50 backdrop-blur-md border border-white/5 p-8 md:p-10 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#c5a059]/10 rounded-full blur-3xl"></div>
              
              <div className="space-y-8 relative z-10">
                <div className="relative group">
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-[#c5a059] transition-colors peer placeholder-transparent"
                    placeholder="Name"
                  />
                  <label htmlFor="name" className="absolute left-0 top-3 text-gray-500 text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#c5a059] peer-valid:-top-4 peer-valid:text-xs peer-valid:text-gray-400 cursor-text">
                    What's your name?
                  </label>
                </div>

                <div className="relative group">
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-[#c5a059] transition-colors peer placeholder-transparent"
                    placeholder="Email"
                  />
                  <label htmlFor="email" className="absolute left-0 top-3 text-gray-500 text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#c5a059] peer-valid:-top-4 peer-valid:text-xs peer-valid:text-gray-400 cursor-text">
                    What's your email?
                  </label>
                </div>

                <div className="relative group">
                  <textarea 
                    id="message"
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-[#c5a059] transition-colors peer placeholder-transparent resize-none"
                    placeholder="Message"
                  ></textarea>
                  <label htmlFor="message" className="absolute left-0 top-3 text-gray-500 text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#c5a059] peer-valid:-top-4 peer-valid:text-xs peer-valid:text-gray-400 cursor-text">
                    Tell me about your project
                  </label>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative w-full py-4 bg-white text-black font-medium rounded-full overflow-hidden transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100 mt-4"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    {!isSubmitting && <span className="group-hover:translate-x-1 transition-transform">→</span>}
                  </span>
                  <div className="absolute inset-0 bg-[#c5a059] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out z-0"></div>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
