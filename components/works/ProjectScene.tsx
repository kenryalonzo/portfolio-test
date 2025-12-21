'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

interface ProjectSceneProps {
    title: string;
    role: string;
    impact: string;
    imageUrl?: string;
    color?: string;
    index: number;
}

export default function ProjectScene({ title, role, impact, imageUrl, color = "bg-zinc-800", index }: ProjectSceneProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    // Parallax effect
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    });

    const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
    const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

    return (
        <section
            ref={containerRef}
            className="min-h-screen flex flex-col items-center justify-center py-20 px-6 snap-center"
            aria-labelledby={`project-${index}`}
        >
            <div className="max-w-7xl w-full grid grid-cols-1 gap-12 md:gap-20">

                {/* Visual Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ margin: "-20%", once: true }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className={`w-full aspect-video md:aspect-[21/9] ${!imageUrl ? color : 'bg-zinc-900'} rounded-sm overflow-hidden relative group cursor-pointer`}
                    role="img"
                    aria-label={`${title} project preview`}
                >
                    {imageUrl ? (
                        <motion.div
                            style={{ y: imageY, scale: imageScale }}
                            className="w-full h-full"
                        >
                            <Image
                                src={imageUrl}
                                alt={`${title} - ${role}`}
                                fill
                                className="object-cover transition-all duration-[1200ms] ease-out group-hover:scale-[1.08]"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1400px"
                                priority={index === 0}
                                quality={90}
                                placeholder="blur"
                                blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                            />
                        </motion.div>
                    ) : (
                        <>
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0" />
                        </>
                    )}

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-[1200ms]" />

                    {/* Border */}
                    <div className="absolute inset-0 border border-cyan-500/0 group-hover:border-cyan-500/30 transition-all duration-[1200ms] rounded-sm" />
                </motion.div>

                {/* Info Container */}
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 md:gap-4 border-t border-white/10 pt-8">

                    <div className="space-y-4">
                        <motion.h3
                            id={`project-${index}`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ margin: "-20%", once: true }}
                            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="text-4xl md:text-6xl font-serif text-white tracking-wide"
                        >
                            {title}
                        </motion.h3>

                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ margin: "-20%", once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-sm md:text-base text-zinc-400 font-sans tracking-widest uppercase"
                        >
                            {role}
                        </motion.p>
                    </div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ margin: "-20%", once: true }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="md:max-w-xs text-zinc-300 font-light text-lg md:text-xl md:text-right"
                    >
                        {impact}
                    </motion.p>
                </div>

            </div>
        </section>
    );
}
