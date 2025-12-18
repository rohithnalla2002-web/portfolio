
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MapPin, Mail, Github, Linkedin, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('https://formspree.io/f/xgowwdlz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        let msg = 'Something went wrong. Please try again.';
        try {
          const data = await res.json();
          if (data?.errors?.length) msg = data.errors.map((e: any) => e.message).join(' ');
        } catch {
          // ignore JSON parse failures
        }
        setStatus('error');
        setErrorMessage(msg);
        return;
      }

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      setStatus('error');
      setErrorMessage('Network error. Please check your connection and try again.');
    }
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-black mb-8 tracking-tighter">Get in <span className="gradient-text">Touch</span></h2>
          <p className="text-gray-400 text-lg mb-12 max-w-md leading-relaxed">
            I'm currently looking for new opportunities and freelance projects. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="space-y-8 mb-12">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-purple-400">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Email me at</p>
                <p className="text-lg font-bold">nallarohith2002@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-blue-400">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Location</p>
                <p className="text-lg font-bold">Warangal, Telangana</p>
              </div>
            </div>
          </div>

          <div className="flex space-x-4">
            <a
              href="https://github.com/rohithnalla2002-web"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 glass rounded-full flex items-center justify-center text-white hover:bg-purple-600 transition-colors"
              aria-label="GitHub profile"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/rohith-nalla-996097250"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 glass rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass p-8 md:p-12 rounded-3xl relative"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2 ml-1">Your Name</label>
              <input 
                required
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Rohith Nalla"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:border-purple-500 outline-none transition-all placeholder:text-gray-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2 ml-1">Email Address</label>
              <input 
                required
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="example@gmail.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:border-purple-500 outline-none transition-all placeholder:text-gray-700"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2 ml-1">Message</label>
              <textarea 
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                placeholder="How can I help you today?"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:border-purple-500 outline-none transition-all resize-none placeholder:text-gray-700"
              ></textarea>
            </div>
            <button 
              disabled={status !== 'idle'}
              className="w-full py-5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-black rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {status === 'loading' ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={18} />
                </>
              )}
            </button>

            {status === 'error' && (
              <p className="text-sm text-red-400 font-semibold">
                {errorMessage || 'Something went wrong. Please try again.'}
              </p>
            )}
          </form>

          <AnimatePresence>
            {status === 'success' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/90 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center text-center p-8 z-20"
              >
                <CheckCircle size={80} className="text-green-500 mb-6" />
                <h3 className="text-3xl font-black mb-2">Message Sent!</h3>
                <p className="text-gray-400">Thanks for reaching out. I'll get back to you as soon as possible.</p>
                <button 
                  onClick={() => {
                    setStatus('idle');
                    setErrorMessage('');
                  }}
                  className="mt-8 text-sm font-bold underline text-purple-400"
                >
                  Send another one
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
