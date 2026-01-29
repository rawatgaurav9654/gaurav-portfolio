import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { EXPERIENCE } from '../constants';
import { Briefcase, MapPin, Calendar, Terminal } from 'lucide-react';

const ExperienceCard = ({ job, index }: { job: typeof EXPERIENCE[0], index: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative pl-12 md:pl-20 pb-16 last:pb-0 group"
        >
            {/* Connection Line Circle */}
            <div className="absolute left-[-6px] top-6 w-3 h-3 rounded-full bg-zinc-900 border-2 border-zinc-700 group-hover:border-neon-green transition-colors z-20">
                <div className="absolute inset-0 rounded-full bg-neon-green/30 animate-ping group-hover:block hidden" />
            </div>

            <div className="bg-zinc-900/30 backdrop-blur-md p-8 rounded-3xl border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/50 transition-all">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-8">
                    <div>
                        <div className="text-neon-green font-mono text-xs mb-2 flex items-center gap-2">
                            <Terminal size={12} /> {job.period}
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-2 leading-tight">
                            {job.role}
                        </h3>
                        <div className="text-zinc-400 font-bold flex items-center gap-2 text-lg">
                            {job.company}
                        </div>
                    </div>
                    <div className="flex flex-col items-start md:items-end gap-2 text-zinc-500 font-mono text-sm bg-black/30 p-3 rounded-xl border border-zinc-800/50">
                        <span className="flex items-center gap-2 text-neon-purple/70"><MapPin size={14} /> {job.location}</span>
                    </div>
                </div>

                <ul className="grid gap-4">
                    {job.achievements.map((item, idx) => (
                        <li key={idx} className="text-zinc-400 flex items-start gap-4 text-sm md:text-base leading-relaxed">
                            <div className="mt-2 h-px w-4 bg-zinc-800 group-hover:w-6 group-hover:bg-neon-green transition-all shrink-0" />
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </motion.div>
    );
};

const Experience: React.FC = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <div ref={containerRef} className="min-h-screen pt-32 pb-40 px-6 max-w-5xl mx-auto relative">
            <div className="mb-24">
                <motion.span 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-neon-green font-mono text-sm tracking-[0.3em] uppercase mb-4 block"
                >
                    Chronicle
                </motion.span>
                <h2 className="text-6xl md:text-8xl font-bold text-white">
                    Evolution <br />
                    <span className="text-zinc-600">Manual</span>
                </h2>
            </div>

            <div className="relative">
                {/* Scroll-Linked Timeline Line */}
                <motion.div 
                    style={{ scaleY, originY: 0 }}
                    className="absolute left-[0px] top-4 bottom-0 w-[1px] bg-gradient-to-b from-neon-green via-neon-purple to-transparent z-10"
                />
                {/* Static Background Line */}
                <div className="absolute left-[0px] top-4 bottom-0 w-[1px] bg-zinc-900 z-0" />

                <div className="space-y-0">
                    {EXPERIENCE.map((job, index) => (
                        <ExperienceCard key={job.id} job={job} index={index} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Experience;