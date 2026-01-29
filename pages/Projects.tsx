import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { PROJECTS } from '../constants';
import { Github, ExternalLink, Code, Layers, Sparkles, Box } from 'lucide-react';

const TiltCard = ({ project, index }: { project: typeof PROJECTS[0], index: number }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className="group relative h-[450px] w-full bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden cursor-none"
    >
      <div 
        style={{ transform: "translateZ(50px)" }}
        className="absolute inset-x-6 top-8 z-20"
      >
        <div className="flex justify-between items-center mb-6">
            <div className={`p-3 rounded-2xl bg-zinc-950/50 border border-zinc-800 ${
                project.type === 'AI/ML' ? 'text-neon-purple shadow-[0_0_15px_rgba(168,85,247,0.3)]' : 
                project.type === 'Web Dev' ? 'text-neon-blue shadow-[0_0_15px_rgba(34,211,238,0.3)]' : 
                'text-neon-green shadow-[0_0_15px_rgba(34,197,94,0.3)]'
            }`}>
                {project.type === 'AI/ML' ? <Sparkles size={24} /> : project.type === 'Web Dev' ? <Layers size={24} /> : <Code size={24} />}
            </div>
            <div className="flex gap-4">
                <ExternalLink size={20} className="text-zinc-500 hover:text-white transition-colors" />
            </div>
        </div>

        <h3 className="text-3xl font-bold text-white mb-2 leading-tight">
          {project.title}
        </h3>
        <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest mb-6">
          {project.company}
        </p>

        <div className="space-y-4 mb-8">
            {project.description.slice(0, 2).map((desc, i) => (
                <p key={i} className="text-zinc-400 text-sm leading-relaxed line-clamp-2">
                    {desc}
                </p>
            ))}
        </div>
      </div>

      <div 
        style={{ transform: "translateZ(30px)" }}
        className="absolute inset-x-6 bottom-8 z-20 flex flex-wrap gap-2"
      >
        {project.technologies.slice(0, 4).map(tech => (
            <span key={tech} className="px-3 py-1 bg-zinc-950 border border-zinc-800 text-[10px] font-bold text-zinc-400 rounded-lg uppercase tracking-wider">
                {tech}
            </span>
        ))}
      </div>

      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-neon-purple/5 blur-[80px] group-hover:bg-neon-purple/10 transition-colors pointer-events-none" />
    </motion.div>
  );
};

const Projects: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-40 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="mb-20">
         <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 mb-4"
         >
            <Box className="text-neon-blue" size={20} />
            <span className="text-neon-blue font-mono text-sm tracking-widest uppercase">The Archive</span>
         </motion.div>
         <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-bold text-white mb-6"
         >
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-white to-zinc-600">Projects</span>
         </motion.h2>
         <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-500 max-w-2xl text-lg font-mono"
         >
            Explorations in AI, Full-Stack Architecture, and Computer Vision.
         </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, index) => (
          <TiltCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </div>
  );
};

export default Projects;