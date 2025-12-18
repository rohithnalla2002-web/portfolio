
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-900 border border-white/10">
            <img 
              src="https://picsum.photos/seed/rohith/800/800" 
              alt="Rohith Nalla Profile" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-500"
            />
          </div>
          {/* Decorative stats */}
          <div className="absolute -bottom-6 -right-6 glass p-6 rounded-xl hidden md:block">
            <div className="text-3xl font-black gradient-text">1+</div>
            <div className="text-sm text-gray-400 font-medium">Year Experience</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-8 tracking-tighter">
            Passionate <span className="gradient-text">Problem Solver</span> & Developer
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed mb-6">
            Full Stack Developer with hands-on experience in <span className="text-white">React, Node.js, databases, and AI-powered systems</span>. 
            I thrive on building scalable web applications, mobile apps, and intelligent platforms with real-world impact.
          </p>
          <p className="text-lg text-gray-400 leading-relaxed mb-10">
            My approach combines technical rigor with creative design, ensuring every digital product is not only functional but also delightful to use. 
            Whether it's integrating complex APIs or training local LLMs, I bridge the gap between concept and production.
          </p>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-white font-bold mb-2">Location</h4>
              <p className="text-gray-400 text-sm">Warangal, Telangana, India</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-2">Email</h4>
              <p className="text-gray-400 text-sm">nallarohith2002@gmail.com</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-2">Education</h4>
              <p className="text-gray-400 text-sm">B.Tech in Comp Science</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-2">Freelance</h4>
              <p className="text-green-400 text-sm">Available for projects</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
