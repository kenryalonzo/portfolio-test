'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef, useEffect, useState } from 'react';

interface ProjectSceneProps {
    title: string;
    role: string;
    impact: string;
    imageUrl?: string;
    color?: string;
    index: number;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ProjectScene({ title, role, impact, imageUrl, color = "bg-zinc-800", index }: ProjectSceneProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [reducedMotion, setReducedMotion] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(mq.matches);
        const h = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
        mq.addEventListener('change', h);
        return () => mq.removeEventListener('change', h);
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    });

    const imageY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ['0%', '0%'] : ['0%', '-20%']);
    const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], reducedMotion ? [1, 1, 1] : [1.15, 1.05, 1.15]);

    return (
        <article
            ref={containerRef}
            className="min-h-screen flex flex-col items-center justify-center py-20 px-6"
            style={{ contain: 'layout' }}
            aria-labelledby={`project-${index}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="max-w-7xl w-full grid grid-cols-1 gap-12 md:gap-20">
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 1, ease: EASE }}
                    className={`w-full aspect-video md:aspect-[21/9] ${!imageUrl ? color : 'bg-zinc-900'} rounded-lg overflow-hidden relative group cursor-pointer`}
                >
                    {imageUrl ? (
                        <motion.div style={{ y: imageY, scale: imageScale }} className="w-full h-full">
                            <Image
                                src={imageUrl}
                                alt={`${title} - ${role}`}
                                fill
                                className="object-cover transition-all duration-700 group-hover:saturate-110"
                                sizes="(max-width: 768px) 100vw, 1400px"
                                priority={index === 0}
                                quality={90}
                                placeholder="blur"
                                blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                            />
                        </motion.div>
                    ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0" />
                    )}

                    {/* Dynamic overlay */}
                    <motion.div
                        className="absolute inset-0 bg-black/40 transition-all duration-700"
                        animate={{ opacity: isHovered ? 0.1 : 0.4 }}
                    />

                    {/* Hover border glow */}
                    <motion.div
                        className="absolute inset-0 rounded-lg border-2 border-cyan-500/0 group-hover:border-cyan-500/30 transition-all duration-500"
                        animate={{ boxShadow: isHovered ? 'inset 0 0 30px rgba(74,158,255,0.1)' : 'inset 0 0 0px rgba(74,158,255,0)' }}
                    />

                    {/* View project indicator */}
                    <motion.div
                        className="absolute bottom-6 right-6 flex items-center gap-2 text-white/0 group-hover:text-white/70 transition-all duration-500"
                        animate={{ x: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0 }}
                    >
                        <span className="text-xs tracking-widest uppercase">View Project</span>
                        <motion.span animate={{ x: isHovered ? [0, 5, 0] : 0 }} transition={{ duration: 1, repeat: Infinity }}>→</motion.span>
                    </motion.div>
                </motion.div>

                <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 border-t border-white/10 pt-8">
                    <div className="space-y-4">
                        <motion.h3
                            id={`project-${index}`}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
                            className="text-4xl md:text-6xl font-serif text-white"
                        >
                            {title}
                        </motion.h3>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-sm text-zinc-400 tracking-widest uppercase flex items-center gap-3"
                        >
                            <span className="w-8 h-px bg-cyan-500/50" />
                            {role}
                        </motion.p>
                    </div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="md:max-w-xs text-zinc-300 font-light text-lg md:text-right leading-relaxed"
                    >
                        {impact}
                    </motion.p>
                </div>
            </div>
        </article>
    );
}
