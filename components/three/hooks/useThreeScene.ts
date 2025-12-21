import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ThreeSceneOptions {
    alpha?: boolean;
    antialias?: boolean;
    powerPreference?: 'high-performance' | 'low-power' | 'default';
}

export function useThreeScene(
    canvasRef: React.RefObject<HTMLCanvasElement>,
    options: ThreeSceneOptions = {}
) {
    const sceneRef = useRef<THREE.Scene | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        if (!canvasRef.current) return;

        // Scene setup
        const scene = new THREE.Scene();
        sceneRef.current = scene;

        // Camera setup
        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            2000
        );
        camera.position.z = 500;
        cameraRef.current = camera;

        // Renderer setup with optimizations
        const renderer = new THREE.WebGLRenderer({
            canvas: canvasRef.current,
            alpha: options.alpha ?? true,
            antialias: options.antialias ?? true,
            powerPreference: options.powerPreference ?? 'high-performance',
            stencil: false, // Disable if not needed
            depth: true,
            logarithmicDepthBuffer: false // Only enable if needed for large scenes
        });

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Performance optimizations
        renderer.sortObjects = false; // Disable if not needed
        renderer.autoClear = true;

        rendererRef.current = renderer;
        setIsReady(true);

        // Debounced resize handler
        let resizeTimeout: NodeJS.Timeout;
        const handleResize = () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                if (!cameraRef.current || !rendererRef.current) return;

                cameraRef.current.aspect = window.innerWidth / window.innerHeight;
                cameraRef.current.updateProjectionMatrix();
                rendererRef.current.setSize(window.innerWidth, window.innerHeight);
            }, 100);
        };

        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => {
            window.removeEventListener('resize', handleResize);
            clearTimeout(resizeTimeout);

            if (rendererRef.current) {
                rendererRef.current.dispose();
                rendererRef.current.forceContextLoss();
                rendererRef.current = null;
            }

            if (sceneRef.current) {
                sceneRef.current.clear();
                sceneRef.current = null;
            }

            cameraRef.current = null;
            setIsReady(false);
        };
    }, [canvasRef, options.alpha, options.antialias, options.powerPreference]);

    return {
        scene: sceneRef.current,
        camera: cameraRef.current,
        renderer: rendererRef.current,
        isReady
    };
}
