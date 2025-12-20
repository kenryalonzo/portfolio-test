'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function Vision() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Use 'start start' to begin counting when the section hits the top of the viewport
    // and 'end end' when it leaves. 
    // Given h-[300vh] and sticky h-screen, we have 200vh of scrollable "time".
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 40,
        damping: 20
    });

    const useMessageAnim = (start: number) => {
        // Reveal slightly after start
        const opacity = useTransform(smoothProgress, [start, start + 0.1], [0, 1]);
        const y = useTransform(smoothProgress, [start, start + 0.1], [20, 0]);
        return { opacity, y };
    };

    // Adjusted ranges to span the full scroll distance better
    // 0.0 - 0.2: Init
    // 0.2: "I don't start with code"
    const line1 = useMessageAnim(0.1);

    // 0.35: "I start with intention"
    const line2 = useMessageAnim(0.3);

    // 0.5 - 0.65: "I observe..." (Group)
    const line3a = useMessageAnim(0.5);
    const line3b = useMessageAnim(0.55);
    const line3c = useMessageAnim(0.6);

    // 0.8: "Clarity creates trust..."
    const line4 = useMessageAnim(0.75);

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
