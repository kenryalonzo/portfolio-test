'use client';

import { motion } from 'framer-motion';

interface ProjectSceneProps {
    title: string;
    role: string;
    impact: string;
    color?: string;
    index: number;
}

export default function ProjectScene({ title, role, impact, color = "bg-zinc-800", index }: ProjectSceneProps) {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center py-20 px-6 snap-center">
            <div className="max-w-7xl w-full grid grid-cols-1 gap-12 md:gap-20">

                {/* Visual Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ margin: "-20%" }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className={`w-full aspect-video md:aspect-[21/9] ${color} rounded-sm overflow-hidden relative group cursor-pointer`}
                >
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-700" />

                    {/* Placeholder Image Logic (Gradient for now) */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0" />
                </motion.div>

                {/* Info Container */}
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 md:gap-4 border-t border-white/10 pt-8">

                    <div className="space-y-4">
                        <motion.h3
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ margin: "-20%" }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-4xl md:text-6xl font-serif text-white tracking-wide"
                        >
                            {title}
                        </motion.h3>

                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ margin: "-20%" }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-sm md:text-base text-zinc-400 font-sans tracking-widest uppercase"
                        >
                            {role}
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ margin: "-20%" }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="md:max-w-xs text-zinc-300 font-light text-lg md:text-xl text-right"
                    >
                        {impact}
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
