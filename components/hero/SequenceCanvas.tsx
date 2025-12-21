'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { MotionValue, useMotionValueEvent } from 'framer-motion';

interface SequenceCanvasProps {
    scrollProgress: MotionValue<number>;
}

export default function SequenceCanvas({ scrollProgress }: SequenceCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<Map<number, HTMLImageElement>>(new Map());
    const [loaded, setLoaded] = useState(false);
    const currentFrameRef = useRef<number>(0);

    // Configuration
    const frameCount = 199;
    const framePath = useCallback((index: number) =>
        `/assets/hero/frame_${(index + 1).toString().padStart(4, '0')}.webp`,
        []);

    // Progressive image loading strategy
    useEffect(() => {
        const loadImage = (index: number): Promise<HTMLImageElement> => {
            return new Promise((resolve, reject) => {
                const img = new Image();
                img.src = framePath(index);
                img.decode()
                    .then(() => {
                        imagesRef.current.set(index, img);
                        resolve(img);
                    })
                    .catch((err) => {
                        console.warn(`Failed to load frame ${index}:`, err);
                        reject(err);
                    });
            });
        };

        // Priority loading: first frame, last frame, then fill in
        const priorityFrames = [0, frameCount - 1];
        const loadPriority = async () => {
            // Load critical frames first
            await Promise.all(priorityFrames.map(loadImage));
            setLoaded(true);

            // Load remaining frames in batches
            const batchSize = 10;
            for (let i = 1; i < frameCount - 1; i += batchSize) {
                const batch = [];
                for (let j = 0; j < batchSize && i + j < frameCount - 1; j++) {
                    batch.push(loadImage(i + j));
                }
                await Promise.allSettled(batch);
            }
        };

        loadPriority();

        // Cleanup
        return () => {
            imagesRef.current.forEach(img => {
                img.src = '';
            });
            imagesRef.current.clear();
        };
    }, [frameCount, framePath]);

    // Optimized render function with memoization
    const renderFrame = useCallback((index: number) => {
        const canvas = canvasRef.current;
        const img = imagesRef.current.get(index);

        if (!canvas || !img) return;

        const ctx = canvas.getContext('2d', {
            alpha: false,
            desynchronized: true // Better performance for animations
        });
        if (!ctx) return;

        // Calculate aspect ratio (cover behavior)
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);

        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        // Clear and draw
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.filter = 'contrast(1.1) brightness(0.9)';
        ctx.drawImage(
            img,
            0, 0, img.width, img.height,
            centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
        );
    }, []);

    // Handle Resize with debounce
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        let resizeTimeout: NodeJS.Timeout;
        const handleResize = () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
                if (loaded) renderFrame(currentFrameRef.current);
            }, 100); // Debounce 100ms
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initial size

        return () => {
            window.removeEventListener('resize', handleResize);
            clearTimeout(resizeTimeout);
        };
    }, [loaded, renderFrame]);

    // Handle Scroll Update with RAF throttling
    useMotionValueEvent(scrollProgress, "change", (latest) => {
        if (!loaded) return;

        const frameIndex = Math.min(
            frameCount - 1,
            Math.floor(latest * (frameCount - 1)) // Use floor for smoother playback
        );

        // Only render if frame changed
        if (frameIndex !== currentFrameRef.current) {
            currentFrameRef.current = frameIndex;
            requestAnimationFrame(() => renderFrame(frameIndex));
        }
    });

    return (
        <canvas
            ref={canvasRef}
            className="block w-full h-full object-cover"
            aria-label="Hero animation sequence"
        />
    );
}
