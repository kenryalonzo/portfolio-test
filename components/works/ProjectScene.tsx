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

    const imageY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ['0%', '0%'] : ['0%', '-15%']);
    const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], reducedMotion ? [1, 1, 1] : [1.1, 1, 1.1]);

    return (
        <article ref={containerRef} className="min-h-screen flex flex-col items-center justify-center py-20 px-6" style={{ contain: 'layout' }} aria-labelledby={`project-${index}`}>
            <div className="max-w-7xl w-full grid grid-cols-1 gap-12 md:gap-20">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: reducedMotion ? 0.3 : 1.2, ease: EASE }}
                    className={`w-full aspect-video md:aspect-[21/9] ${!imageUrl ? color : 'bg-zinc-900'} rounded-sm overflow-hidden relative group`}
                >
                    {imageUrl ? (
                        <motion.div style={{ y: imageY, scale: imageScale }} className="w-full h-full">
                            <Image
                                src={imageUrl}
                                alt={`${title} - ${role}`}
                                fill
                                className="object-cover transition-transform duration-1000 group-hover:scale-105"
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
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-700" />
                </motion.div>

                <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 border-t border-white/10 pt-8">
                    <div className="space-y-4">
                        <motion.h3 id={`project-${index}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reducedMotion ? 0.3 : 0.8, delay: 0.2, ease: EASE }} className="text-4xl md:text-6xl font-serif text-white">
                            {title}
                        </motion.h3>
                        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }} className="text-sm text-zinc-400 tracking-widest uppercase">
                            {role}
                        </motion.p>
                    </div>
                    <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.6 }} className="md:max-w-xs text-zinc-300 font-light text-lg md:text-right">
                        {impact}
                    </motion.p>
                </div>
            </div>
        </article>
    );
}
