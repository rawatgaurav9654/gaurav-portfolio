import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../constants';
import { Mail, Phone, MapPin, Linkedin, Send, MessageSquare, Globe } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-40 px-6 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-neon-purple/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-neon-green/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl w-full z-10"
      >
        <div className="text-center mb-20">
            <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/50 border border-zinc-800 text-neon-green text-xs font-mono uppercase tracking-widest mb-6"
            >
                <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                Available for collaboration
            </motion.div>
            <h2 className="text-6xl md:text-9xl font-bold text-white tracking-tighter mb-4">
                Let's <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-700 italic">Sync</span>
            </h2>
            <p className="text-zinc-500 max-w-xl mx-auto text-lg font-mono">
                Initiate a secure connection to discuss your next strategic AI or Web deployment.
            </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Quick Contact Cards */}
          <motion.a 
            href={`mailto:${PERSONAL_INFO.email}`}
            whileHover={{ y: -5 }}
            className="group bg-zinc-900/30 backdrop-blur-xl p-8 rounded-3xl border border-zinc-800 hover:border-neon-green/50 transition-all text-center"
          >
            <div className="w-16 h-16 bg-zinc-950 rounded-2xl border border-zinc-800 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Mail className="text-neon-green w-8 h-8" />
            </div>
            <h3 className="text-white font-bold text-xl mb-2">Email</h3>
            <p className="text-zinc-500 font-mono text-sm break-all">{PERSONAL_INFO.email}</p>
          </motion.a>

          <motion.a 
             href={PERSONAL_INFO.linkedin}
             target="_blank"
             rel="noreferrer"
             whileHover={{ y: -5 }}
             className="group bg-zinc-900/30 backdrop-blur-xl p-8 rounded-3xl border border-zinc-800 hover:border-neon-purple/50 transition-all text-center"
          >
            <div className="w-16 h-16 bg-zinc-950 rounded-2xl border border-zinc-800 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Linkedin className="text-neon-purple w-8 h-8" />
            </div>
            <h3 className="text-white font-bold text-xl mb-2">LinkedIn</h3>
            <p className="text-zinc-500 font-mono text-sm italic">@gaurav-singh-rawat</p>
          </motion.a>

          <div className="group bg-zinc-900/30 backdrop-blur-xl p-8 rounded-3xl border border-zinc-800 text-center">
            <div className="w-16 h-16 bg-zinc-950 rounded-2xl border border-zinc-800 flex items-center justify-center mx-auto mb-6">
                <Globe className="text-neon-blue w-8 h-8" />
            </div>
            <h3 className="text-white font-bold text-xl mb-2">Location</h3>
            <p className="text-zinc-500 font-mono text-sm">{PERSONAL_INFO.location}</p>
          </div>
        </div>

        {/* Console Interface Simulation */}
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12 bg-black border border-zinc-900 rounded-3xl overflow-hidden shadow-2xl"
        >
            <div className="bg-zinc-900/50 px-6 py-4 border-b border-zinc-900 flex justify-between items-center">
                <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-zinc-800" />
                    <div className="w-3 h-3 rounded-full bg-zinc-800" />
                    <div className="w-3 h-3 rounded-full bg-zinc-800" />
                </div>
                <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Secured Node: {PERSONAL_INFO.location}</span>
            </div>
            <div className="p-8 font-mono text-sm h-48 relative">
                <div className="space-y-4">
                    <div className="flex gap-3">
                        <span className="text-neon-green">➜</span>
                        <span className="text-zinc-500 text-xs md:text-sm">Initializing communication protocols...</span>
                    </div>
                    <div className="flex gap-3">
                        <span className="text-neon-green">➜</span>
                        <span className="text-zinc-400 text-xs md:text-sm">Status: <span className="text-white bg-neon-blue/20 px-2 py-0.5 rounded">ONLINE</span> Buffer: 1024kb</span>
                    </div>
                    <div className="flex gap-3 mt-8">
                        <span className="text-neon-green animate-pulse">_</span>
                        <span className="text-zinc-600 italic">Waiting for incoming transmission...</span>
                    </div>
                </div>
                <div className="absolute bottom-8 right-8 text-zinc-800 select-none hidden md:block">
                    <MessageSquare size={60} />
                </div>
            </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Contact;