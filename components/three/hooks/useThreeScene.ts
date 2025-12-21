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

        // Renderer setup
        const renderer = new THREE.WebGLRenderer({
            canvas: canvasRef.current,
            alpha: options.alpha ?? true,
            antialias: options.antialias ?? true,
            powerPreference: options.powerPreference ?? 'high-performance'
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Cap at 2x for performance
        rendererRef.current = renderer;

        setIsReady(true);

        // Handle resize
        const handleResize = () => {
            if (!cameraRef.current || !rendererRef.current) return;

            cameraRef.current.aspect = window.innerWidth / window.innerHeight;
            cameraRef.current.updateProjectionMatrix();
            rendererRef.current.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => {
            window.removeEventListener('resize', handleResize);

            if (rendererRef.current) {
                rendererRef.current.dispose();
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
