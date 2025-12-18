
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowDown } from 'lucide-react';

const roles = ["Full Stack Developer", "AI Integrations Expert", "Mobile App Specialist", "UI/UX Innovator"];

const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typingSpeed = isDeleting ? 40 : 80;
    const currentRole = roles[roleIndex];

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setDisplayText(currentRole.substring(0, isDeleting ? displayText.length - 1 : displayText.length + 1));
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]"
      />
      <motion.div 
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.05, 0.15, 0.05],
          rotate: [0, -90, 0]
        }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center z-10"
      >
        <motion.div 
          className="inline-block mb-8 px-6 py-2 rounded-full border border-purple-500/20 bg-purple-500/5 text-purple-400 text-sm font-bold tracking-[0.2em] uppercase"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          Engineering Excellence
        </motion.div>
        
        <h1 className="text-7xl md:text-[9rem] font-black mb-8 tracking-tighter leading-none select-none">
          Rohith <span className="gradient-text">Nalla</span>
        </h1>
        
        <div className="h-16 flex items-center justify-center mb-12">
          <p className="text-2xl md:text-4xl text-gray-400 font-light tracking-tight">
            I&apos;m <span className="text-white font-bold border-r-4 border-purple-500 pr-3">{displayText}</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-10 py-5 bg-white text-black font-black rounded-2xl flex items-center justify-center group shadow-2xl shadow-white/10"
          >
            Explore Projects
            <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={24} />
          </motion.a>
          
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-10 py-5 glass text-white font-black rounded-2xl hover:bg-white/10 transition-colors border-white/20"
          >
            Start Conversation
          </motion.a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 flex flex-col items-center cursor-pointer group"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 mb-4 group-hover:text-purple-400 transition-colors">Scroll to Begin</span>
        <div className="p-2 border border-white/10 rounded-full group-hover:border-purple-500/50 transition-colors">
          <ArrowDown className="text-gray-500 animate-bounce" size={20} />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
