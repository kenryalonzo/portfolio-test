'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, MotionValue } from 'framer-motion';

export default function Vision() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end end'] // Trigger as it enters view until it fully leaves
    });

    // Smooth scroll progress for fluidity
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 40,
        damping: 20
    });

    // Helper to create fade in/out ranges
    const useMessageAnim = (start: number, end: number) => {
        // Reveal slightly before 'start', hold, then fade out slightly after 'end' if needed
        // The instructions imply a cumulative reveal or holding the thought.
        // "Each line fades in gently, then holds" -> We will keep them visible until the very end or fade previous ones out?
        // "Prompt: Lines appear progressively... No fast motion"
        // Let's make them appear and stay effectively, or fade very late.

        // Config: Fade IN between start and start+0.1.
        // We keep them visible.
        const opacity = useTransform(smoothProgress, [start, start + 0.1], [0, 1]);
        const y = useTransform(smoothProgress, [start, start + 0.1], [20, 0]);

        return { opacity, y };
    };

    // 1. "I don’t start with code."
    const line1 = useMessageAnim(0.15, 0.25);

    // 2. "I start with intention." (Emphasis)
    const line2 = useMessageAnim(0.30, 0.40);

    // 3. "I observe. / I question. / I design before I build."
    // Sequential short lines
    const line3a = useMessageAnim(0.45, 0.50);
    const line3b = useMessageAnim(0.50, 0.55);
    const line3c = useMessageAnim(0.55, 0.60);

    // 4. "Clarity creates trust. / Precision creates emotion."
    const line4 = useMessageAnim(0.70, 0.80);

    return (
        <section ref={containerRef} className="relative h-[300vh] bg-[#0B0B0E] text-zinc-200">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden px-6">

                <div className="max-w-4xl w-full text-center space-y-16 md:space-y-24">
                    {/* Block 1 & 2 */}
                    <div className="space-y-6">
                        <motion.p
                            style={line1}
                            className="text-2xl md:text-3xl font-light text-zinc-400 font-sans tracking-wide"
                        >
                            I don’t start with code.
                        </motion.p>
                        <motion.h2
                            style={line2}
                            className="text-4xl md:text-6xl font-serif text-white tracking-wider"
                        >
                            I start with <span className="text-blue-200/90 italic">intention</span>.
                        </motion.h2>
                    </div>

                    {/* Block 3 */}
                    <div className="space-y-4 md:space-y-6">
                        <motion.p style={line3a} className="text-xl md:text-2xl text-zinc-300 font-light">
                            I observe.
                        </motion.p>
                        <motion.p style={line3b} className="text-xl md:text-2xl text-zinc-300 font-light">
                            I question.
                        </motion.p>
                        <motion.p style={line3c} className="text-xl md:text-2xl text-zinc-300 font-light">
                            I design before I build.
                        </motion.p>
                    </div>

                    {/* Block 4 */}
                    <div className="pt-8 md:pt-16 space-y-4">
                        <motion.div style={line4} className="space-y-2">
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
