'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const DepthFieldBokeh = dynamic(() => import('../three/DepthFieldBokeh'), { ssr: false });

export default function FinalCall() {
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(mq.matches);
        const h = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
        mq.addEventListener('change', h);
        return () => mq.removeEventListener('change', h);
    }, []);

    return (
        <section className="relative min-h-[85vh] flex items-center justify-center bg-transparent px-6 text-center z-20 overflow-hidden" style={{ contain: 'layout' }}>
            {!reducedMotion && <div className="absolute inset-0 pointer-events-none z-0"><DepthFieldBokeh /></div>}

            <div className="absolute inset-0 backdrop-blur-[0.5px] pointer-events-none z-5" aria-hidden="true" />

            <div className="space-y-12 md:space-y-16 relative z-10">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: reducedMotion ? 0.3 : 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="text-5xl md:text-7xl lg:text-9xl font-serif text-white tracking-tight leading-[1.1]"
                >
                    Let's build <br className="hidden md:block" />
                    something <span className="italic text-zinc-400">timeless</span>.
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: reducedMotion ? 0.3 : 1, delay: 0.4 }}
                >
                    <a
                        href="mailto:contact@example.com"
                        className="inline-block px-8 py-4 md:px-12 md:py-5 border border-white/20 rounded-full text-zinc-300 text-sm tracking-[0.2em] uppercase relative overflow-hidden group hover:border-white/40 transition-colors duration-500"
                    >
                        <span className="relative z-10 group-hover:text-white transition-colors duration-500">
                            Start the Journey
                        </span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
