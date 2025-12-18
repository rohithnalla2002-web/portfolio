
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Monitor, Cpu, BrainCircuit } from 'lucide-react';

const projectList = [
  {
    title: "My Event Matrix",
    category: "Full Stack / AI / Mobile",
    img: "https://picsum.photos/seed/eventmatrix/800/600",
    desc: "A comprehensive event management ecosystem featuring a full-stack website and a companion mobile app, enhanced with AI for intelligent event logistics.",
    stack: ["React", "Node.js", "AI Integration", "React Native"],
    icon: <Cpu size={20} />,
    link: "https://myeventmatrixtest.netlify.app/"
  },
  {
    title: "MPOS",
    category: "Full Stack / Mobile",
    img: "https://picsum.photos/seed/mpos/800/600",
    desc: "A powerful multi-platform Point of Sale system bridging web and mobile for real-time inventory and sales management.",
    stack: ["React", "Express", "MongoDB", "React Native"],
    icon: <Monitor size={20} />,
    link: "https://mpostest.netlify.app/"
  },
  {
    title: "Counselling Management AI",
    category: "AI / Web App",
    img: "https://picsum.photos/seed/counselai/800/600",
    desc: "Innovative academic counselling platform utilizing AI to provide personalized career paths and administrative automation.",
    stack: ["Django", "Python", "Gemini AI", "React"],
    icon: <BrainCircuit size={20} />,
    link: "#"
  },
  {
    title: "Kadarla Designs",
    category: "Personalised E-commerce",
    img: "https://picsum.photos/seed/kadarladesigns/800/600",
    desc: "A premium, personalized e-commerce storefront focusing on tailored shopping experiences and fluid UI/UX.",
    stack: ["React", "Stripe API", "Node.js", "Tailwind"],
    icon: <Monitor size={20} />,
    link: "https://kadarladesigns.netlify.app/"
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-6 bg-black/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Interactive gallery showcasing AI/ML projects that push the boundaries of what&apos;s possible
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectList.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="group relative glass rounded-[2rem] overflow-hidden border border-white/10 hover:border-purple-500/30 transition-all flex flex-col h-full"
            >
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-start justify-between gap-6 mb-6">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-white bg-gradient-to-br from-purple-500/80 to-blue-500/80 shadow-lg shadow-purple-500/10">
                    {project.icon}
                  </div>

                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 rounded-lg border border-white/10 text-gray-300 hover:text-white hover:border-white/20 transition-colors"
                    aria-label={`Open ${project.title}`}
                  >
                    <ExternalLink size={18} />
                  </motion.a>
                </div>

                <h3 className="text-xl md:text-2xl font-black mb-3 text-white group-hover:gradient-text transition-all duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed font-medium mb-6">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.stack.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-200 rounded-full font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
