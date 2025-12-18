
import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Smartphone, BrainCircuit, CreditCard, Layers } from 'lucide-react';

const serviceData = [
  {
    title: "Web App Development",
    icon: <Globe size={32} className="text-blue-400" />,
    desc: "Responsive, high-performance web applications using the latest frameworks like React and Remix."
  },
  {
    title: "Mobile App Dev",
    icon: <Smartphone size={32} className="text-purple-400" />,
    desc: "Cross-platform mobile experiences that feel native, built with React Native for iOS and Android."
  },
  {
    title: "AI Integrations",
    icon: <BrainCircuit size={32} className="text-green-400" />,
    desc: "Leveraging LLMs and predictive models to add 'intelligence' to your existing product workflows."
  },
  {
    title: "Payment Gateway",
    icon: <CreditCard size={32} className="text-yellow-400" />,
    desc: "Secure, reliable financial transactions integration with Stripe, Razorpay, or custom providers."
  },
  {
    title: "API Design",
    icon: <Layers size={32} className="text-red-400" />,
    desc: "Robust REST and GraphQL API architectures designed for scalability, security, and developer ease."
  }
];

const Services: React.FC = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter">My <span className="gradient-text">Expertise</span></h2>
        <p className="text-gray-400 max-w-xl mx-auto">Providing end-to-end digital solutions tailored to modern business needs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {serviceData.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ translateY: -10 }}
            className="glass p-10 rounded-3xl border border-white/5 hover:border-purple-500/30 transition-all cursor-default"
          >
            <div className="mb-6">{service.icon}</div>
            <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
            <p className="text-gray-400 leading-relaxed">
              {service.desc}
            </p>
          </motion.div>
        ))}
        {/* Call to action card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 p-10 rounded-3xl border border-purple-500/30 flex flex-col justify-center items-center text-center group"
        >
          <h3 className="text-2xl font-bold mb-4 text-white">Have a custom requirement?</h3>
          <p className="text-gray-400 mb-8 text-sm">Let's discuss how I can help bring your specific vision to life.</p>
          <a href="#contact" className="px-6 py-3 bg-white text-black font-black rounded-xl group-hover:scale-105 transition-transform">
            Let's Talk
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
