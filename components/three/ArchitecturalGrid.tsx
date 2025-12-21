'use client';

import { useCallback, useEffect, useRef, useState, useMemo } from 'react';
import {
    Scene,
    PerspectiveCamera,
    WebGLRenderer,
    BufferGeometry,
    Float32BufferAttribute,
    LineSegments,
    ShaderMaterial,
    Color,
    AdditiveBlending
} from 'three';

const GRID_SIZE = 20;
const GRID_STEP = 50;
const GRID_COLOR = 0x4A9EFF;
const GRID_OPACITY = 0.08;

const VERTEX_SHADER = `
    uniform float time;
    varying float vOpacity;
    void main() {
        vec3 pos = position;
        float wave = sin(pos.x * 0.1 + time * 0.0003) * sin(pos.y * 0.1 + time * 0.0002) * 2.0;
        pos.z += wave;
        vOpacity = 1.0 - abs(pos.z) / 100.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
`;

const FRAGMENT_SHADER = `
    uniform vec3 color;
    uniform float opacity;
    varying float vOpacity;
    void main() {
        gl_FragColor = vec4(color, opacity * max(vOpacity, 0.0));
    }
`;

export default function ArchitecturalGrid() {
    const [canvasElement, setCanvasElement] = useState<HTMLCanvasElement | null>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

    const sceneRef = useRef<Scene | null>(null);
    const cameraRef = useRef<PerspectiveCamera | null>(null);
    const rendererRef = useRef<WebGLRenderer | null>(null);
    const gridRef = useRef<LineSegments | null>(null);
    const materialRef = useRef<ShaderMaterial | null>(null);
    const animationFrameRef = useRef<number | null>(null);
    const lastTimeRef = useRef<number>(0);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setPrefersReducedMotion(mediaQuery.matches);

        const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
        mediaQuery.addEventListener('change', handler);
        return () => mediaQuery.removeEventListener('change', handler);
    }, []);

    const canvasRefCallback = useCallback((node: HTMLCanvasElement | null) => {
        setCanvasElement(node);
    }, []);

    // Memoize grid geometry
    const gridPositions = useMemo(() => {
        const positions: number[] = [];
        const halfSize = GRID_SIZE / 2;

        for (let i = 0; i <= GRID_SIZE; i++) {
            const offset = (i - halfSize) * GRID_STEP;
            // Horizontal lines
            positions.push(-halfSize * GRID_STEP, offset, 0);
            positions.push(halfSize * GRID_STEP, offset, 0);
            // Vertical lines
            positions.push(offset, -halfSize * GRID_STEP, 0);
            positions.push(offset, halfSize * GRID_STEP, 0);
        }

        return new Float32Array(positions);
    }, []);

    useEffect(() => {
        if (!canvasElement || prefersReducedMotion) return;
        if (canvasElement.clientWidth === 0 || canvasElement.clientHeight === 0) return;

        const scene = new Scene();
        sceneRef.current = scene;

        const camera = new PerspectiveCamera(
            75,
            canvasElement.clientWidth / canvasElement.clientHeight,
            0.1,
            2000
        );
        camera.position.z = 500;
        cameraRef.current = camera;

        let renderer: WebGLRenderer;
        try {
            renderer = new WebGLRenderer({
                canvas: canvasElement,
                alpha: true,
                antialias: false,
                powerPreference: 'low-power',
                failIfMajorPerformanceCaveat: false
            });
            renderer.setSize(canvasElement.clientWidth, canvasElement.clientHeight, false);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            rendererRef.current = renderer;
        } catch (error) {
            console.warn('Three.js renderer creation failed:', error);
            return;
        }

        const geometry = new BufferGeometry();
        geometry.setAttribute('position', new Float32BufferAttribute(gridPositions, 3));

        const material = new ShaderMaterial({
            uniforms: {
                color: { value: new Color(GRID_COLOR) },
                opacity: { value: GRID_OPACITY },
                time: { value: 0 }
            },
            vertexShader: VERTEX_SHADER,
            fragmentShader: FRAGMENT_SHADER,
            transparent: true,
            blending: AdditiveBlending,
            depthWrite: false
        });
        materialRef.current = material;

        const grid = new LineSegments(geometry, material);
        grid.position.z = -800;
        gridRef.current = grid;
        scene.add(grid);

        const resizeObserver = new ResizeObserver(([entry]) => {
            if (!entry) return;
            const { width, height } = entry.contentRect;
            if (width === 0 || height === 0 || !cameraRef.current || !rendererRef.current) return;

            cameraRef.current.aspect = width / height;
            cameraRef.current.updateProjectionMatrix();
            rendererRef.current.setSize(width, height, false);
        });
        resizeObserver.observe(canvasElement);

        return () => {
            resizeObserver.disconnect();
            if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);

            if (gridRef.current) {
                scene.remove(gridRef.current);
                gridRef.current.geometry.dispose();
            }
            if (materialRef.current) materialRef.current.dispose();
            if (rendererRef.current) {
                rendererRef.current.dispose();
                rendererRef.current.forceContextLoss();
            }

            sceneRef.current = null;
            cameraRef.current = null;
            rendererRef.current = null;
            gridRef.current = null;
            materialRef.current = null;
        };
    }, [canvasElement, prefersReducedMotion, gridPositions]);

    useEffect(() => {
        if (!canvasElement) return;
        const observer = new IntersectionObserver(
            ([entry]) => setIsVisible(entry.isIntersecting),
            { threshold: 0.1, rootMargin: '50px' }
        );
        observer.observe(canvasElement);
        return () => observer.disconnect();
    }, [canvasElement]);

    useEffect(() => {
        if (!isVisible || prefersReducedMotion) return;
        if (!rendererRef.current || !sceneRef.current || !cameraRef.current || !gridRef.current || !materialRef.current) return;

        const animate = (time: number) => {
            const delta = lastTimeRef.current ? time - lastTimeRef.current : 16;
            lastTimeRef.current = time;
            const normalizedDelta = delta / 16;

            materialRef.current!.uniforms.time.value = time;
            gridRef.current!.rotation.x = Math.sin(time * 0.0001) * 0.1;
            gridRef.current!.rotation.y = Math.cos(time * 0.00008) * 0.1;

            rendererRef.current!.render(sceneRef.current!, cameraRef.current!);
            animationFrameRef.current = requestAnimationFrame(animate);
        };

        animationFrameRef.current = requestAnimationFrame(animate);
        return () => {
            if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
            lastTimeRef.current = 0;
        };
    }, [isVisible, prefersReducedMotion]);

    if (prefersReducedMotion) return null;

    return (
        <canvas
            ref={canvasRefCallback}
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ opacity: 0.6, contain: 'strict' }}
            aria-hidden="true"
        />
    );
}
