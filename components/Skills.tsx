
import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Zap, Cpu } from 'lucide-react';

const skillCategories = [
  {
    title: "Frontend",
    icon: <Code2 size={24} className="text-blue-400" />,
    skills: ["React JS", "React Native", "Remix", "JavaScript (ES6+)", "HTML5/CSS3", "Tailwind CSS", "Bootstrap"]
  },
  {
    title: "Backend",
    icon: <Database size={24} className="text-purple-400" />,
    skills: ["Node.js", "Express.js", "Python", "Django", "PHP", "REST APIs"]
  },
  {
    title: "Databases",
    icon: <Zap size={24} className="text-yellow-400" />,
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Firebase", "Redis"]
  },
  {
    title: "Specialized",
    icon: <Cpu size={24} className="text-red-400" />,
    skills: ["AI Integration", "Deployment Expert", "Payment Gateways", "Auth0", "CI/CD", "Git/GitHub"]
  }
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-black/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter">My <span className="gradient-text">Tech Stack</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Expertise across the full development lifecycle, from modern frontend frameworks to robust cloud-based backends.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-2xl hover:border-purple-500/50 transition-all group"
            >
              <div className="mb-6 p-4 bg-white/5 rounded-xl w-fit group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
              <h3 className="text-xl font-bold mb-6 text-white">{cat.title}</h3>
              <ul className="space-y-4">
                {cat.skills.map((skill, si) => (
                  <li key={skill} className="flex flex-col">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-300">{skill}</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '100%' }}
                        transition={{ duration: 1.5, delay: (i * 0.1) + (si * 0.05) }}
                        className={`h-full bg-gradient-to-r ${i % 2 === 0 ? 'from-purple-500 to-blue-500' : 'from-blue-500 to-cyan-500'}`}
                        style={{ width: `${85 + (Math.random() * 15)}%` }} // Random visual variation
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
