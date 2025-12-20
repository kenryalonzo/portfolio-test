'use client';

import { useEffect, useRef, useState } from 'react';
import { MotionValue, useMotionValueEvent } from 'framer-motion';

interface SequenceCanvasProps {
    scrollProgress: MotionValue<number>;
}

export default function SequenceCanvas({ scrollProgress }: SequenceCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);

    // Configuration
    const frameCount = 199; // Total actual frames found
    const framePath = (index: number) => {
        // Files seem to start at frame_0001 based on user directory content
        return `/assets/hero/frame_${(index + 1).toString().padStart(4, '0')}.webp`;
    };

    // Preload Images
    useEffect(() => {
        let loadedCount = 0;
        const imgArray: HTMLImageElement[] = [];

        // Load all frames
        const loadPromises = new Array(frameCount).fill(0).map((_, i) => {
            const src = framePath(i);
            return new Promise<HTMLImageElement>((resolve, reject) => {
                const img = new Image();
                img.src = src;
                img.onload = () => resolve(img);
                img.onerror = () => {
                    // Keep resolving to avoid breaking the Promise.all
                    console.warn(`Failed to load ${src}`);
                    resolve(new Image());
                };
            });
        });

        Promise.all(loadPromises).then((loadedImages) => {
            setImages(loadedImages);
            setLoaded(true);
        });
    }, []);

    // Draw function
    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const img = images[index];

        // Drawing logic: Cover
        // Calculate aspect ratio to cover the canvas
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);

        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Add cinematic fade/filter if needed
        ctx.filter = 'contrast(1.1) brightness(0.9)';
        ctx.drawImage(img, 0, 0, img.width, img.height, centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
    };

    // Handle Resize
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            // Redraw current frame
            const currentProgress = scrollProgress.get();
            const index = Math.min(
                frameCount - 1,
                Math.ceil(currentProgress * (frameCount - 1))
            );
            if (loaded) renderFrame(index);
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initial size

        return () => window.removeEventListener('resize', handleResize);
    }, [loaded, scrollProgress]);

    // Handle Scroll Update
    useMotionValueEvent(scrollProgress, "change", (latest) => {
        if (!loaded) return;

        const frameIndex = Math.min(
            frameCount - 1,
            Math.ceil(latest * (frameCount - 1))
        );

        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    return (
        <canvas
            ref={canvasRef}
            className="block w-full h-full object-cover"
        />
    );
}
