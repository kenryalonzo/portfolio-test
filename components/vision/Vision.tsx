'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function Vision() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 40,
        damping: 20
    });

    // Enhanced animation helper with more precise control
    const useMessageAnim = (start: number, wordDelay: number = 0) => {
        const opacity = useTransform(
            smoothProgress,
            [start, start + 0.08, start + 0.12],
            [0, 1, 1]
        );
        const y = useTransform(
            smoothProgress,
            [start, start + 0.08],
            [15, 0]
        );

        // Letter spacing animation for emphasis
        const letterSpacing = useTransform(
            smoothProgress,
            [start, start + 0.15],
            ['0em', '0.02em']
        );

        return { opacity, y, letterSpacing, delay: wordDelay };
    };

    // Staggered word animations
    const line1 = useMessageAnim(0.1);
    const line2Base = 0.3;

    // "I start with" appears together
    const line2Part1 = useMessageAnim(line2Base);
    // "intention" appears with slight delay and emphasis
    const line2Part2 = useMessageAnim(line2Base + 0.05);

    const line3a = useMessageAnim(0.5);
    const line3b = useMessageAnim(0.55);
    const line3c = useMessageAnim(0.6);
    const line4 = useMessageAnim(0.75);

    return (
        <section ref={containerRef} className="relative h-[300vh] bg-[#0A0A0D] text-zinc-200">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden px-6">

                {/* Subtle vignette effect for depth of field */}
                <div className="absolute inset-0 pointer-events-none">
                    <div
                        className="absolute inset-0"
                        style={{
                            background: 'radial-gradient(ellipse at center, transparent 40%, rgba(10, 10, 13, 0.6) 100%)'
                        }}
                    />
                </div>

                <div className="max-w-4xl w-full text-center space-y-16 md:space-y-24 relative z-10">
                    {/* Block 1 & 2 */}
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
                            <motion.span
                                style={{ opacity: line2Part2.opacity }}
                                className="inline-block"
                            >
                                .
                            </motion.span>
                        </div>
                    </div>

                    {/* Block 3 - Sequential micro-reveals */}
                    <div className="space-y-4 md:space-y-6">
                        <motion.p
                            style={{ opacity: line3a.opacity, y: line3a.y }}
                            className="text-xl md:text-2xl text-zinc-300 font-light"
                        >
                            I observe.
                        </motion.p>
                        <motion.p
                            style={{ opacity: line3b.opacity, y: line3b.y }}
                            className="text-xl md:text-2xl text-zinc-300 font-light"
                        >
                            I question.
                        </motion.p>
                        <motion.p
                            style={{ opacity: line3c.opacity, y: line3c.y }}
                            className="text-xl md:text-2xl text-zinc-300 font-light"
                        >
                            I design before I build.
                        </motion.p>
                    </div>

                    {/* Block 4 - Final statement with emphasis */}
                    <div className="pt-8 md:pt-16 space-y-4">
                        <motion.div
                            style={{ opacity: line4.opacity, y: line4.y }}
                            className="space-y-2"
                        >
                            <p className="text-2xl md:text-4xl font-serif text-zinc-100">
                                Clarity creates trust.
                            </p>
                            <p className="text-2xl md:text-4xl font-serif text-zinc-400">
                                Precision creates emotion.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
