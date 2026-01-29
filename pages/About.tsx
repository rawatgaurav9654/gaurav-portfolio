import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { SKILLS, EDUCATION, CERTIFICATES } from '../constants';
import { BookOpen, Award, Code2, Cpu, Brain, Rocket } from 'lucide-react';

const TextReveal = ({ children, className }: { children: string, className?: string }) => {
  const words = children.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.05 }}
          viewport={{ once: true }}
          className="inline-block mr-2"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

const About: React.FC = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <div ref={containerRef} className="min-h-screen pt-32 pb-40 px-6 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <motion.div style={{ y: y1 }} className="absolute -top-20 -right-20 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px] pointer-events-none" />
      <motion.div style={{ y: y2 }} className="absolute top-1/2 -left-20 w-80 h-80 bg-neon-blue/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-4">
             <div className="h-px w-12 bg-neon-green" />
             <span className="text-neon-green font-mono tracking-tighter uppercase text-sm">Decoding the developer</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-16">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-600">Digital</span> DNA
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-bold text-zinc-300 flex items-center gap-3 mb-6">
                <Brain className="text-neon-purple" /> Technical Arsenal
              </h3>
              <div className="grid gap-4">
                {SKILLS.map((category, idx) => (
                  <motion.div 
                    key={category.name}
                    initial={{ scale: 0.95, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="group bg-zinc-900/40 backdrop-blur-md p-6 rounded-2xl border border-zinc-800 hover:border-neon-purple/40 transition-all"
                  >
                    <h4 className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-4 font-bold group-hover:text-neon-purple transition-colors">{category.name}</h4>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map(skill => (
                        <span 
                          key={skill} 
                          className="px-3 py-1.5 bg-zinc-950/50 text-zinc-400 text-xs rounded-lg font-mono border border-zinc-800 group-hover:border-zinc-700 transition-all hover:bg-neon-purple/10 hover:text-white"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-16">
            <div className="bg-zinc-900/20 backdrop-blur-xl p-8 rounded-3xl border border-zinc-800/50 shadow-2xl relative group overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                  <Rocket className="text-neon-green w-12 h-12" />
               </div>
               <h3 className="text-3xl font-bold text-white mb-6">Manifesto</h3>
               <TextReveal className="text-lg text-zinc-400 leading-relaxed block">
                  I build systems that bridge the gap between complex data and human intuition. My focus is on high-performance AI integration and scalable full-stack architectures.
               </TextReveal>
            </div>

            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-zinc-300 flex items-center gap-3">
                <Cpu className="text-neon-blue" /> Knowledge Systems
              </h3>
              <div className="space-y-6">
                {EDUCATION.map((edu, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ x: 30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: idx * 0.2 }}
                    viewport={{ once: true }}
                    className="relative pl-8 border-l border-zinc-800 group"
                  >
                    <div className="absolute left-[-4px] top-1.5 w-2 h-2 rounded-full bg-zinc-800 group-hover:bg-neon-blue transition-colors shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                    <h4 className="text-xl text-white font-bold group-hover:text-neon-blue transition-colors">{edu.institution}</h4>
                    <p className="text-zinc-500 font-mono text-sm mt-1">{edu.degree} — {edu.period}</p>
                    <p className="text-zinc-600 text-sm mt-2">{edu.details}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-neon-purple/5 to-transparent p-1 rounded-2xl">
               <div className="bg-zinc-950 rounded-2xl p-6 border border-zinc-800">
                  <h3 className="text-sm uppercase tracking-widest text-zinc-500 mb-6 flex items-center gap-2">
                     <Award size={14} className="text-neon-purple" /> Validations
                  </h3>
                  <div className="grid gap-3">
                     {CERTIFICATES.map((cert, idx) => (
                        <motion.div 
                           key={idx}
                           initial={{ opacity: 0 }}
                           whileInView={{ opacity: 1 }}
                           className="text-sm text-zinc-400 p-3 rounded-lg border border-zinc-900 hover:bg-zinc-900 transition-colors"
                        >
                           {cert}
                        </motion.div>
                     ))}
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;