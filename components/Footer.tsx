import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO, NAV_LINKS } from '../constants';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 w-full pt-20 pb-24 px-6 border-t border-zinc-900 bg-black/20 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Logo/Name Section */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">
              {PERSONAL_INFO.name.split(' ')[0]}<span className="text-neon-purple">.</span>
            </h3>
            <p className="text-zinc-500 max-w-sm font-mono text-sm leading-relaxed">
              {PERSONAL_INFO.role} based in {PERSONAL_INFO.location}. 
              Building the future of AI and Web interfaces.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-4 text-zinc-500 text-sm font-mono">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:text-neon-green transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Section */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Social</h4>
            <div className="flex gap-4">
              <a 
                href={PERSONAL_INFO.linkedin} 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center border border-zinc-800 hover:border-neon-purple hover:text-neon-purple transition-all"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href={`mailto:${PERSONAL_INFO.email}`}
                className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center border border-zinc-800 hover:border-neon-green hover:text-neon-green transition-all"
              >
                <Mail size={18} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center border border-zinc-800 hover:border-zinc-500 transition-all text-zinc-600"
              >
                <Github size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-zinc-900 gap-6">
          <div className="text-zinc-600 text-xs font-mono order-2 md:order-1">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with Tech & Passion.
          </div>
          
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -5 }}
            className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-xs font-mono uppercase tracking-widest order-1 md:order-2"
          >
            Back to Top <ArrowUp size={14} className="text-neon-green" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
