'use client';

import { motion } from 'framer-motion';

export default function FinalCall() {
    return (
        <section className="relative min-h-[80vh] flex flex-col items-center justify-center bg-transparent px-6 text-center z-20 overflow-hidden">

            {/* Subtle backdrop blur for focus effect */}
            <div className="absolute inset-0 backdrop-blur-[0.5px] pointer-events-none" />

            <div className="space-y-12 md:space-y-16 relative z-10">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ margin: "-10%", once: true }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="text-5xl md:text-7xl lg:text-9xl font-serif text-white tracking-tight"
                >
                    Let's build <br className="hidden md:block" />
                    something <span className="italic text-zinc-400">timeless</span>.
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ margin: "-10%", once: true }}
                    transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                >
                    <motion.a
                        href="mailto:contact@example.com"
                        className="inline-block px-8 py-4 md:px-12 md:py-5 border border-white/20 rounded-full text-zinc-300 text-sm md:text-base tracking-[0.2em] uppercase relative overflow-hidden group"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Subtle pulse animation */}
                        <motion.div
                            animate={{
                                scale: [1, 1.05, 1],
                                opacity: [0.5, 0.8, 0.5]
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-cyan-500/10 rounded-full"
                        />

                        {/* Hover gradient overlay */}
                        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-all duration-500 rounded-full" />

                        {/* Border enhancement on hover */}
                        <div className="absolute inset-0 border border-white/0 group-hover:border-white/40 transition-all duration-500 rounded-full" />

                        <span className="relative z-10 group-hover:text-white transition-colors duration-500">
                            Start the Journey
                        </span>
                    </motion.a>
                </motion.div>
            </div>

            {/* Footer Credit */}
            <div className="absolute bottom-8 text-zinc-800 text-xs tracking-widest uppercase">
                © 2025 Visionary
            </div>
        </section>
    );
}
