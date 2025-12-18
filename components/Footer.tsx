
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/5 mt-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="text-2xl font-black gradient-text">RN.</span>
          <p className="text-gray-500 text-sm mt-2">© {new Date().getFullYear()} Rohith Nalla. All rights reserved.</p>
        </div>
        
        <div className="flex space-x-8 text-sm font-medium text-gray-500">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#projects" className="hover:text-white transition-colors">Work</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
        </div>

        <div className="flex items-center space-x-2 text-xs text-gray-500">
          <span>Made with</span>
          <span className="text-red-500">♥</span>
          <span>using React & Tailwind</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
