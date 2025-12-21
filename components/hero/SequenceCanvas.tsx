'use client';

import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { MotionValue, useMotionValueEvent } from 'framer-motion';

interface SequenceCanvasProps {
    scrollProgress: MotionValue<number>;
}

// Configuration
const FRAME_COUNT = 199;
const BATCH_SIZE = 10;
const PRIORITY_FRAMES = [0, FRAME_COUNT - 1];

export default function SequenceCanvas({ scrollProgress }: SequenceCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<Map<number, HTMLImageElement>>(new Map());
    const [loadingState, setLoadingState] = useState<'loading' | 'ready' | 'error'>('loading');
    const currentFrameRef = useRef<number>(0);
    const contextRef = useRef<CanvasRenderingContext2D | null>(null);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

    // Check for reduced motion
    useEffect(() => {
        if (typeof window === 'undefined') return;

        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setPrefersReducedMotion(mediaQuery.matches);

        const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
        mediaQuery.addEventListener('change', handler);
        return () => mediaQuery.removeEventListener('change', handler);
    }, []);

    // Memoize frame path generator
    const getFramePath = useCallback((index: number) =>
        `/assets/hero/frame_${(index + 1).toString().padStart(4, '0')}.webp`,
        []);

    // Progressive image loading
    useEffect(() => {
        const controller = new AbortController();

        const loadImage = (index: number): Promise<HTMLImageElement> => {
            return new Promise((resolve, reject) => {
                if (controller.signal.aborted) {
                    reject(new Error('Aborted'));
                    return;
                }

                const img = new Image();
                img.src = getFramePath(index);

                img.decode()
                    .then(() => {
                        if (!controller.signal.aborted) {
                            imagesRef.current.set(index, img);
                            resolve(img);
                        }
                    })
                    .catch(reject);
            });
        };

        const loadInSequence = async () => {
            try {
                // Priority frames first
                await Promise.all(PRIORITY_FRAMES.map(loadImage));
                setLoadingState('ready');

                // Load remaining in batches
                for (let i = 1; i < FRAME_COUNT - 1 && !controller.signal.aborted; i += BATCH_SIZE) {
                    const batch = [];
                    for (let j = 0; j < BATCH_SIZE && i + j < FRAME_COUNT - 1; j++) {
                        if (!imagesRef.current.has(i + j)) {
                            batch.push(loadImage(i + j));
                        }
                    }
                    await Promise.allSettled(batch);

                    // Small delay between batches to not block main thread
                    await new Promise(resolve => setTimeout(resolve, 10));
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    console.warn('Frame loading error:', error);
                    setLoadingState('error');
                }
            }
        };

        loadInSequence();

        return () => {
            controller.abort();
            imagesRef.current.forEach(img => { img.src = ''; });
            imagesRef.current.clear();
        };
    }, [getFramePath]);

    // Optimized render function
    const renderFrame = useCallback((index: number) => {
        const canvas = canvasRef.current;
        const img = imagesRef.current.get(index);

        if (!canvas || !img) return;

        // Cache context
        if (!contextRef.current) {
            contextRef.current = canvas.getContext('2d', {
                alpha: false,
                desynchronized: true
            });
        }

        const ctx = contextRef.current;
        if (!ctx) return;

        // Cover behavior
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);

        const centerX = (canvas.width - img.width * ratio) / 2;
        const centerY = (canvas.height - img.height * ratio) / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Apply cinematic filter only if not reduced motion
        if (!prefersReducedMotion) {
            ctx.filter = 'contrast(1.1) brightness(0.9)';
        }

        ctx.drawImage(
            img,
            0, 0, img.width, img.height,
            centerX, centerY, img.width * ratio, img.height * ratio
        );
    }, [prefersReducedMotion]);

    // Handle Resize with ResizeObserver
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const resizeObserver = new ResizeObserver((entries) => {
            const entry = entries[0];
            if (!entry) return;

            // Use devicePixelContentBoxSize if available for sharper rendering
            const dpr = window.devicePixelRatio || 1;
            const width = entry.contentRect.width;
            const height = entry.contentRect.height;

            canvas.width = width * Math.min(dpr, 2);
            canvas.height = height * Math.min(dpr, 2);

            // Reset context cache on resize
            contextRef.current = null;

            if (loadingState === 'ready') {
                renderFrame(currentFrameRef.current);
            }
        });

        resizeObserver.observe(canvas);

        return () => resizeObserver.disconnect();
    }, [loadingState, renderFrame]);

    // Handle scroll - with reduced motion fallback
    useMotionValueEvent(scrollProgress, "change", (latest) => {
        if (loadingState !== 'ready') return;

        const frameIndex = prefersReducedMotion
            ? 0 // Show first frame only if reduced motion
            : Math.min(FRAME_COUNT - 1, Math.floor(latest * (FRAME_COUNT - 1)));

        if (frameIndex !== currentFrameRef.current) {
            currentFrameRef.current = frameIndex;
            requestAnimationFrame(() => renderFrame(frameIndex));
        }
    });

    return (
        <canvas
            ref={canvasRef}
            className="block w-full h-full object-cover"
            style={{ contain: 'strict' }}
            aria-label="Hero animation sequence"
            role="img"
        />
    );
}
