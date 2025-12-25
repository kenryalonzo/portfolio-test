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

            {/* Subtle animated gradient overlay */}
            {!reducedMotion && (
                <motion.div
                    className="absolute inset-0 pointer-events-none z-5"
                    animate={{
                        background: [
                            'radial-gradient(circle at 30% 50%, rgba(74,158,255,0.05) 0%, transparent 50%)',
                            'radial-gradient(circle at 70% 50%, rgba(74,158,255,0.05) 0%, transparent 50%)',
                            'radial-gradient(circle at 30% 50%, rgba(74,158,255,0.05) 0%, transparent 50%)'
                        ]
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                    aria-hidden="true"
                />
            )}

            <div className="space-y-12 md:space-y-16 relative z-10">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9, y: 30 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="text-5xl md:text-7xl lg:text-9xl font-serif text-white tracking-tight leading-[1.1]"
                >
                    Let's build <br className="hidden md:block" />
                    something{' '}
                    <motion.span
                        className="italic text-transparent bg-clip-text bg-gradient-to-r from-zinc-300 via-cyan-200 to-zinc-300"
                        animate={reducedMotion ? {} : {
                            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                        }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                        style={{ backgroundSize: '200% 100%' }}
                    >
                        timeless
                    </motion.span>.
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.4 }}
                >
                    <motion.a
                        href="mailto:contact@example.com"
                        className="inline-block px-10 py-5 md:px-14 md:py-6 border border-white/20 rounded-full text-zinc-200 text-sm tracking-[0.2em] uppercase relative overflow-hidden group"
                        whileHover={{ scale: 1.05, borderColor: 'rgba(255,255,255,0.5)' }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Animated background on hover */}
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                            animate={{ x: ['-100%', '100%'] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        />

                        {/* Glow effect */}
                        <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[inset_0_0_20px_rgba(74,158,255,0.3)]" />

                        <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                            Start the Journey
                        </span>
                    </motion.a>
                </motion.div>

                {/* Floating particles decoration */}
                {!reducedMotion && (
                    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                        {[...Array(5)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute w-1 h-1 bg-cyan-400/40 rounded-full"
                                style={{
                                    left: `${20 + i * 15}%`,
                                    top: `${30 + (i % 3) * 20}%`
                                }}
                                animate={{
                                    y: [0, -20, 0],
                                    opacity: [0.3, 0.7, 0.3]
                                }}
                                transition={{
                                    duration: 3 + i * 0.5,
                                    repeat: Infinity,
                                    delay: i * 0.3,
                                    ease: 'easeInOut'
                                }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
