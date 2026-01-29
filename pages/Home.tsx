import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { PERSONAL_INFO, PROJECTS, SKILLS, EXPERIENCE } from '../constants';
import { ArrowRight, Mail, Linkedin, Github, ExternalLink, Code, Database, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import ThreeBackground from '../components/ThreeBackground';
import { cn } from '../lib/utils';

const SectionHeader = ({ title, subtitle }: { title: string, subtitle: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="mb-12">
      <motion.span 
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="text-neon-green font-mono text-sm tracking-wider uppercase"
      >
        {subtitle}
      </motion.span>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-3xl md:text-5xl font-bold mt-2 text-white"
      >
        {title}
      </motion.h2>
      <motion.div 
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="h-1 w-20 bg-neon-purple mt-4 rounded-full origin-left"
      />
    </div>
  );
};

const ProjectCard = ({ project, index }: { project: typeof PROJECTS[0], index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative bg-zinc-900/40 border border-zinc-800 rounded-xl overflow-hidden hover:border-neon-purple/50 transition-all duration-300"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="p-6 md:p-8">
        <div className="flex justify-between items-start mb-4">
          <div className="bg-zinc-800/50 text-neon-green px-3 py-1 rounded-full text-xs font-mono border border-zinc-700">
            {project.type}
          </div>
          <ExternalLink size={20} className="text-zinc-500 group-hover:text-white transition-colors" />
        </div>
        
        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-neon-purple transition-colors">
          {project.title}
        </h3>
        <p className="text-zinc-400 mb-6 line-clamp-3">
          {project.description[0]}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.technologies.slice(0, 3).map((tech, i) => (
            <span key={i} className="text-xs text-zinc-500 font-mono">
              #{tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Home: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  return (
    <div className="relative min-h-screen">
      <ThreeBackground />
      
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center px-6 relative">
        <motion.div 
          className="max-w-4xl w-full z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="font-mono text-neon-green mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse"></span>
            <span>System Online</span>
          </div>

          <h1 className="text-6xl md:text-9xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-500">
            GAURAV<br />SINGH
          </h1>

          <div className="text-xl md:text-3xl text-zinc-400 font-mono mb-8 flex items-center gap-3">
            <span className="text-neon-purple">&gt;</span>
            {PERSONAL_INFO.role} 
            <span className="animate-blink bg-neon-green w-3 h-6 block"></span>
          </div>

          <div className="flex flex-wrap gap-4 mb-16">
            <Link 
              to="/projects"
              className="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2"
            >
              Explore Works <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-zinc-500 to-transparent"></div>
        </motion.div>
      </section>

      {/* About Preview Section */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <SectionHeader title="About The Logic" subtitle="01. Introduction" />
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-lg text-zinc-300 leading-relaxed space-y-6"
            >
              <p>{PERSONAL_INFO.summary}</p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                {EXPERIENCE.slice(0, 2).map((exp) => (
                  <div key={exp.id} className="border-l-2 border-neon-purple pl-4">
                    <h4 className="font-bold text-white">{exp.company}</h4>
                    <span className="text-sm text-zinc-500">{exp.role}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
               {SKILLS[0].skills.slice(0, 4).map((skill, i) => (
                  <div key={i} className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800 hover:border-neon-green/50 transition-colors flex flex-col items-center justify-center text-center gap-2">
                    <Code className="text-neon-green mb-2" />
                    <span className="font-mono text-sm">{skill}</span>
                  </div>
               ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Showcase Section */}
      <section className="py-24 px-6 relative z-10">
         <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-end mb-16">
               <SectionHeader title="Selected Works" subtitle="02. Portfolio" />
               <Link to="/projects" className="hidden md:flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-12">
                  View All <ArrowRight size={16} />
               </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
               {PROJECTS.slice(0, 3).map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
               ))}
            </div>
         </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 relative z-10">
         <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8 }}
               viewport={{ once: true }}
               className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-600 mb-8"
            >
               Ready to Innovate?
            </motion.h2>
            <motion.div
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               transition={{ duration: 0.8, delay: 0.2 }}
               viewport={{ once: true }}
            >
               <a 
                  href={`mailto:${PERSONAL_INFO.email}`} 
                  className="inline-flex h-12 items-center justify-center rounded-md bg-white px-8 text-sm font-medium text-black transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
               >
                  Start a Conversation
               </a>
            </motion.div>
         </div>
      </section>
    </div>
  );
};

export default Home;