'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const ArchitecturalGrid = dynamic(() => import('../three/ArchitecturalGrid'), { ssr: false });

const PILLARS = [
    { number: "01", title: "Structure", philosophy: "Scalable. Resilient. Intentional.", description: "I design systems before interfaces, ensuring clarity and longevity." },
    { number: "02", title: "Motion", philosophy: "Emotion through movement.", description: "Motion guides attention, creates rhythm, and reinforces meaning." },
    { number: "03", title: "Experience", philosophy: "Designed for humans.", description: "Every interaction is deliberate. The experience remains coherent." },
    { number: "04", title: "Execution", philosophy: "Precision over speed.", description: "Clean architecture and details that hold up over time." }
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Architecture() {
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(mq.matches);
        const h = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
        mq.addEventListener('change', h);
        return () => mq.removeEventListener('change', h);
    }, []);

    return (
        <section className="bg-transparent py-32 px-6 md:px-12 relative z-20" style={{ contain: 'layout' }} aria-labelledby="arch-h">
            {!reducedMotion && <div className="absolute inset-0 pointer-events-none z-0"><ArchitecturalGrid /></div>}

            <div className="max-w-7xl mx-auto mb-24 relative z-10">
                <motion.h2
                    id="arch-h"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: EASE }}
                    className="text-sm text-zinc-500 tracking-[0.2em] uppercase"
                >
                    The Architecture
                </motion.h2>
            </div>

            {/* Animated connection lines */}
            {!reducedMotion && (
                <div className="hidden md:block absolute inset-0 max-w-7xl mx-auto pointer-events-none z-5" aria-hidden="true">
                    <motion.div
                        initial={{ scaleY: 0, opacity: 0 }}
                        whileInView={{ scaleY: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.3, ease: EASE }}
                        className="absolute left-12 top-[20%] h-[60%] w-px bg-gradient-to-b from-cyan-500/0 via-cyan-500/30 to-cyan-500/0 origin-top"
                    />
                    <motion.div
                        initial={{ scaleY: 0, opacity: 0 }}
                        whileInView={{ scaleY: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.5, ease: EASE }}
                        className="absolute right-12 top-[20%] h-[60%] w-px bg-gradient-to-b from-cyan-500/0 via-cyan-500/30 to-cyan-500/0 origin-top"
                    />
                </div>
            )}

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20 relative z-10">
                {PILLARS.map((p, i) => (
                    <motion.article
                        key={p.title}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.8, delay: i * 0.15, ease: EASE }}
                        whileHover={reducedMotion ? {} : { y: -8, transition: { duration: 0.3 } }}
                        className="space-y-5 border-t border-white/10 pt-8 group cursor-default"
                    >
                        <motion.span
                            className="text-xs font-mono text-zinc-600 group-hover:text-cyan-400 transition-colors duration-300"
                            aria-hidden="true"
                        >
                            {p.number} —
                        </motion.span>

                        <h3 className="text-3xl md:text-5xl font-serif text-zinc-200 group-hover:text-white transition-all duration-300 group-hover:tracking-wider">
                            {p.title}
                        </h3>

                        <p className="text-lg text-blue-200/70 italic group-hover:text-blue-200 transition-colors duration-300 group-hover:drop-shadow-[0_0_12px_rgba(74,158,255,0.3)]">
                            {p.philosophy}
                        </p>

                        <p className="text-zinc-500 font-light group-hover:text-zinc-400 transition-colors duration-300 leading-relaxed">
                            {p.description}
                        </p>

                        {/* Hover indicator line */}
                        <motion.div
                            className="h-px bg-gradient-to-r from-cyan-500/0 via-cyan-500/50 to-cyan-500/0 origin-left"
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 0 }}
                            transition={{ duration: 0.3 }}
                            style={{ scaleX: 0 }}
                        />
                    </motion.article>
                ))}
            </div>
        </section>
    );
}
