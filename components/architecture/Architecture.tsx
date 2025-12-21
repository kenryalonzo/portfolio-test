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
                <motion.h2 id="arch-h" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reducedMotion ? 0.3 : 0.8, ease: EASE }} className="text-sm text-zinc-500 tracking-[0.2em] uppercase">
                    The Architecture
                </motion.h2>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24 relative z-10">
                {PILLARS.map((p, i) => (
                    <motion.article key={p.title} initial={{ opacity: 0, y: reducedMotion ? 0 : 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reducedMotion ? 0.3 : 1, delay: i * 0.1, ease: EASE }} className="space-y-6 border-t border-white/5 pt-8 group">
                        <span className="text-xs font-mono text-zinc-700" aria-hidden="true">{p.number} —</span>
                        <h3 className="text-3xl md:text-5xl font-serif text-zinc-200 group-hover:text-white transition-colors">{p.title}</h3>
                        <p className="text-lg text-blue-100/80 italic">{p.philosophy}</p>
                        <p className="text-zinc-500 font-light">{p.description}</p>
                    </motion.article>
                ))}
            </div>
        </section>
    );
}
