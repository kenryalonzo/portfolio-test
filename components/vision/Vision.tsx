'use client';

import { useRef, useState, useEffect, useMemo } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import dynamic from 'next/dynamic';

// Lazy load with loading fallback
const ThoughtParticles = dynamic(
    () => import('../three/ThoughtParticles'),
    {
        ssr: false,
        loading: () => null // No loading indicator - invisible until ready
    }
);

// Extract animation hook for reuse and clarity
function useMessageAnimation(smoothProgress: ReturnType<typeof useSpring>, start: number) {
    const opacity = useTransform(smoothProgress, [start, start + 0.08, start + 0.12], [0, 1, 1]);
    const y = useTransform(smoothProgress, [start, start + 0.08], [15, 0]);
    const letterSpacing = useTransform(smoothProgress, [start, start + 0.15], ['0em', '0.02em']);
    return { opacity, y, letterSpacing };
}

export default function Vision() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

    // Check reduced motion
    useEffect(() => {
        if (typeof window === 'undefined') return;
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setPrefersReducedMotion(mediaQuery.matches);
        const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
        mediaQuery.addEventListener('change', handler);
        return () => mediaQuery.removeEventListener('change', handler);
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: prefersReducedMotion ? 100 : 40, // Faster if reduced motion
        damping: prefersReducedMotion ? 30 : 20
    });

    // Memoized animations
    const line1 = useMessageAnimation(smoothProgress, 0.1);
    const line2Part1 = useMessageAnimation(smoothProgress, 0.3);
    const line2Part2 = useMessageAnimation(smoothProgress, 0.35);
    const line3a = useMessageAnimation(smoothProgress, 0.5);
    const line3b = useMessageAnimation(smoothProgress, 0.55);
    const line3c = useMessageAnimation(smoothProgress, 0.6);
    const line4 = useMessageAnimation(smoothProgress, 0.75);

    return (
        <section
            ref={containerRef}
            className="relative h-[300vh] bg-[#0A0A0D] text-zinc-200"
            style={{ contain: 'layout style' }}
            aria-label="Vision section - Design philosophy"
        >
            {/* Three.js Layer - Only render if no reduced motion preference */}
            {!prefersReducedMotion && (
                <div className="sticky top-0 h-screen w-full pointer-events-none z-0">
                    <ThoughtParticles />
                </div>
            )}

            <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden px-6 z-10">

                {/* Vignette effect */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(10, 10, 13, 0.6) 100%)'
                    }}
                    aria-hidden="true"
                />

                <div className="max-w-4xl w-full text-center space-y-16 md:space-y-24 relative z-10">
                    <div className="space-y-6">
                        <motion.p
                            style={{ opacity: line1.opacity, y: line1.y }}
                            className="text-2xl md:text-3xl font-light text-zinc-400 font-sans tracking-wide"
                        >
                            I don't start with code.
                        </motion.p>

                        <div className="text-4xl md:text-6xl font-serif text-white tracking-wider">
                            <motion.span
                                style={{ opacity: line2Part1.opacity, y: line2Part1.y }}
                                className="inline-block"
                            >
                                I start with{' '}
                            </motion.span>
                            <motion.span
                                style={{
                                    opacity: line2Part2.opacity,
                                    y: line2Part2.y,
                                    letterSpacing: line2Part2.letterSpacing
                                }}
                                className="text-blue-200/90 italic inline-block"
                            >
                                intention
                            </motion.span>
                            <motion.span style={{ opacity: line2Part2.opacity }} className="inline-block">.</motion.span>
                        </div>
                    </div>

                    <div className="space-y-4 md:space-y-6">
                        <motion.p style={{ opacity: line3a.opacity, y: line3a.y }} className="text-xl md:text-2xl text-zinc-300 font-light">
                            I observe.
                        </motion.p>
                        <motion.p style={{ opacity: line3b.opacity, y: line3b.y }} className="text-xl md:text-2xl text-zinc-300 font-light">
                            I question.
                        </motion.p>
                        <motion.p style={{ opacity: line3c.opacity, y: line3c.y }} className="text-xl md:text-2xl text-zinc-300 font-light">
                            I design before I build.
                        </motion.p>
                    </div>

                    <motion.div style={{ opacity: line4.opacity, y: line4.y }} className="pt-8 md:pt-16 space-y-2">
                        <p className="text-2xl md:text-4xl font-serif text-zinc-100">Clarity creates trust.</p>
                        <p className="text-2xl md:text-4xl font-serif text-zinc-400">Precision creates emotion.</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
