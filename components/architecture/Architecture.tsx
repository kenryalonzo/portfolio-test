'use client';

import { motion } from 'framer-motion';

const pillars = [
    {
        number: "01",
        title: "Structure",
        philosophy: "Scalable. Resilient. Intentional.",
        description: "I design systems before interfaces, ensuring clarity, performance, and longevity across every experience."
    },
    {
        number: "02",
        title: "Motion",
        philosophy: "Emotion through movement.",
        description: "Motion is never decorative. It guides attention, creates rhythm, and reinforces meaning."
    },
    {
        number: "03",
        title: "Experience",
        philosophy: "Designed for humans.",
        description: "Every interaction is deliberate. From first scroll to final action, the experience remains coherent and intuitive."
    },
    {
        number: "04",
        title: "Execution",
        philosophy: "Precision over speed.",
        description: "Clean architecture, thoughtful implementation, and details that hold up over time."
    }
];

export default function Architecture() {
    return (
        <section className="bg-transparent py-32 px-6 md:px-12 relative z-20">
            <div className="max-w-7xl mx-auto mb-24 md:mb-32">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="text-sm md:text-base text-zinc-500 tracking-[0.2em] uppercase text-center md:text-left"
                >
                    The Architecture
                </motion.h2>
            </div>

            {/* Connection Lines Container - Desktop Only */}
            <div className="hidden md:block absolute inset-0 max-w-7xl mx-auto px-6 md:px-12 pointer-events-none">
                {/* Vertical line connecting left column pillars (01 & 03) */}
                <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, margin: "-20%" }}
                    transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-6 md:left-12 top-[15%] h-[70%] w-px bg-gradient-to-b from-transparent via-zinc-800/50 to-transparent origin-top"
                />

                {/* Vertical line connecting right column pillars (02 & 04) */}
                <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, margin: "-20%" }}
                    transition={{ duration: 1.5, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute right-6 md:right-12 top-[15%] h-[70%] w-px bg-gradient-to-b from-transparent via-zinc-800/50 to-transparent origin-top"
                />

                {/* Horizontal line connecting columns (subtle) */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: "-20%" }}
                    transition={{ duration: 1.2, delay: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-6 md:left-12 right-6 md:right-12 top-1/2 h-px bg-gradient-to-r from-transparent via-zinc-800/30 to-transparent origin-center"
                />
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24 md:gap-y-32 relative">
                {pillars.map((pillar, index) => (
                    <motion.div
                        key={pillar.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ margin: "-10%", once: true }}
                        transition={{
                            duration: 1,
                            delay: index * 0.1,
                            ease: [0.22, 1, 0.36, 1]
                        }}
                        className="space-y-6 md:space-y-8 border-t border-white/5 pt-8 md:pt-12 relative group"
                    >
                        {/* Cinematic numbering with hover effect */}
                        <motion.div
                            className="absolute -top-1 left-0 text-xs font-mono text-zinc-700 tracking-wider transition-colors duration-500 group-hover:text-cyan-500/50"
                        >
                            {pillar.number} —
                        </motion.div>

                        <h3 className="text-3xl md:text-5xl font-serif text-zinc-200 transition-colors duration-500 group-hover:text-white">
                            {pillar.title}
                        </h3>

                        <div className="space-y-4 max-w-md">
                            {/* Philosophy with subtle glow on hover */}
                            <p className="text-lg md:text-xl text-blue-100/80 italic font-light transition-all duration-500 group-hover:text-blue-100/95 group-hover:drop-shadow-[0_0_8px_rgba(74,158,255,0.15)]">
                                {pillar.philosophy}
                            </p>
                            <p className="text-base md:text-lg text-zinc-500 font-light leading-relaxed transition-colors duration-500 group-hover:text-zinc-400">
                                {pillar.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
