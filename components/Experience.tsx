
import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

const experiences = [
  {
    role: "Full Stack Developer",
    company: "Catalyst Info Labs",
    period: "2025 - Present",
    desc: "Spearheaded end-to-end web application development using Node.js and modern databases. Managed high-stakes integrations and led technical architecture for new product features.",
    skills: ["Node.js", "AI Integration", "API Design", "System Architecture"],
    achievements: [
      "Optimized API response times by 40% through caching and query optimization.",
      "Successfully integrated multi-provider Payment Gateways.",
      "Implemented intelligent chatbots using Gemini & GPT-4 APIs."
    ]
  },
  {
    role: "React Development Intern",
    company: "CodeBegun",
    period: "2024",
    desc: "Worked closely with the design team to transform Figma mockups into high-fidelity React components. Focused on frontend performance and accessibility standards.",
    skills: ["React", "TypeScript", "Tailwind CSS", "Redux"],
    achievements: [
      "Developed a custom component library used across 3 major projects.",
      "Improved Lighthouse performance scores by average of 25 points.",
      "Integrated complex REST APIs with robust error handling."
    ]
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-6 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/10 to-transparent -z-10"></div>
      
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-6 rounded-full border border-purple-500/20 bg-purple-500/5 text-purple-400 text-xs font-bold uppercase tracking-widest"
          >
            My Career Path
          </motion.div>
          <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tighter">
            Work <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A chronicle of my professional evolution, focusing on building scalable solutions and mastering cutting-edge tech.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500/50 via-blue-500/50 to-transparent md:-translate-x-1/2 hidden sm:block"></div>

          {experiences.map((exp, i) => (
            <div key={i} className="mb-20 relative flex flex-col md:flex-row items-center justify-between">
              
              {/* Timeline Connector Dot */}
              <div className="absolute left-4 md:left-1/2 top-0 -translate-x-1/2 z-20 hidden sm:block">
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="w-12 h-12 bg-black border-2 border-purple-500/50 rounded-full flex items-center justify-center relative"
                >
                  <div className="w-8 h-8 bg-purple-600/20 rounded-full animate-pulse absolute"></div>
                  <Briefcase size={20} className="text-purple-400" />
                </motion.div>
              </div>

              {/* Empty Spacer for alternating layout */}
              <div className={`hidden md:block w-[45%] ${i % 2 === 0 ? 'order-2' : 'order-1'}`}></div>

              {/* Content Card */}
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, margin: "-100px" }}
                className={`w-full md:w-[45%] glass p-8 rounded-[2rem] relative group hover:border-purple-500/40 transition-all duration-500 ${i % 2 === 0 ? 'order-1' : 'order-2'}`}
              >
                {/* Glow Effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-[2rem] blur opacity-0 group-hover:opacity-10 transition duration-500"></div>

                <div className="relative">
                  <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
                    <div className="flex items-center space-x-2 text-purple-400">
                      <Calendar size={16} />
                      <span className="text-xs font-black uppercase tracking-widest">{exp.period}</span>
                    </div>
                    <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold text-gray-400">
                      {exp.company}
                    </div>
                  </div>

                  <h3 className="text-3xl font-black mb-2 text-white group-hover:gradient-text transition-all duration-300">
                    {exp.role}
                  </h3>
                  
                  <p className="text-gray-400 mb-8 leading-relaxed font-medium">
                    {exp.desc}
                  </p>

                  <div className="space-y-3 mb-8">
                    {exp.achievements.map((ach, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <CheckCircle2 size={18} className="text-green-500 mt-1 shrink-0" />
                        <p className="text-sm text-gray-300">{ach}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5">
                    {exp.skills.map((skill) => (
                      <span key={skill} className="text-[10px] px-3 py-1 bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-md font-bold uppercase tracking-tighter">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Mobile Timeline indicator (simplified) */}
              <div className="block sm:hidden absolute left-0 top-0 bottom-0 w-1 bg-white/10 -ml-2"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
