import React from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-md md:w-auto md:bottom-8">
      <div className="bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-full px-4 py-3 shadow-2xl shadow-neon-purple/10 flex items-center justify-between gap-1 md:gap-4">
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `relative px-3 py-2 rounded-full transition-all duration-300 flex flex-col items-center group ${
                isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="nav-bg"
                    className="absolute inset-0 bg-zinc-800 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <link.icon className={`w-5 h-5 mb-1 ${isActive ? 'text-neon-green' : ''}`} />
                <span className="text-[10px] font-mono tracking-tighter hidden md:block">{link.name}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;