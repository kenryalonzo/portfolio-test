import { useEffect, useRef, useCallback } from 'react';

interface AnimationFrameCallback {
    (time: number): void;
}

export function useAnimationFrame(
    callback: AnimationFrameCallback,
    isActive: boolean = true
) {
    const requestRef = useRef<number>();
    const previousTimeRef = useRef<number>();
    const callbackRef = useRef(callback);

    // Update callback ref when callback changes
    useEffect(() => {
        callbackRef.current = callback;
    }, [callback]);

    useEffect(() => {
        if (!isActive) return;

        const animate = (time: number) => {
            if (previousTimeRef.current !== undefined) {
                callbackRef.current(time);
            }
            previousTimeRef.current = time;
            requestRef.current = requestAnimationFrame(animate);
        };

        requestRef.current = requestAnimationFrame(animate);

        return () => {
            if (requestRef.current) {
                cancelAnimationFrame(requestRef.current);
            }
            previousTimeRef.current = undefined;
        };
    }, [isActive]); // Only depend on isActive, not callback
}
