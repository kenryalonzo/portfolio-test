'use client';

import { motion } from 'framer-motion';

export default function FinalCall() {
    return (
        <section className="relative min-h-[80vh] flex flex-col items-center justify-center bg-[#0B0B0E] px-6 text-center z-20">

            <div className="space-y-12 md:space-y-16">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ margin: "-10%" }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="text-5xl md:text-7xl lg:text-9xl font-serif text-white tracking-tight"
                >
                    Let’s build <br className="hidden md:block" />
                    something <span className="italic text-zinc-400">timeless</span>.
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ margin: "-10%" }}
                    transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                >
                    <a
                        href="mailto:contact@example.com"
                        className="inline-block px-8 py-4 md:px-12 md:py-5 border border-white/20 rounded-full text-zinc-300 text-sm md:text-base tracking-[0.2em] uppercase hover:bg-white/5 hover:border-white/40 transition-all duration-500"
                    >
                        Start the Journey
                    </a>
                </motion.div>
            </div>

            {/* Footer Credit */}
            <div className="absolute bottom-8 text-zinc-800 text-xs tracking-widest uppercase">
                © 2025 Visionary
            </div>

        </section>
    );
}
