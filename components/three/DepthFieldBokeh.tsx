'use client';

import { useCallback, useEffect, useRef, useState, useMemo } from 'react';
import {
    Scene,
    PerspectiveCamera,
    WebGLRenderer,
    IcosahedronGeometry,
    Mesh,
    ShaderMaterial,
    Color,
    Vector3,
    AdditiveBlending,
    DoubleSide,
    Material
} from 'three';

const ORB_COUNT = 18;
const ORB_COLOR = 0x4A9EFF;
const ORB_OPACITY = 0.05;

const VERTEX_SHADER = `
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
    }
`;

const FRAGMENT_SHADER = `
    uniform vec3 color;
    uniform float opacity;
    uniform float time;
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    void main() {
        vec3 viewDir = normalize(vViewPosition);
        float fresnel = pow(1.0 - abs(dot(viewDir, vNormal)), 2.0);
        float pulse = sin(time * 0.001) * 0.5 + 0.5;
        gl_FragColor = vec4(color, opacity * fresnel * pulse);
    }
`;

interface OrbData {
    position: Vector3;
    velocity: Vector3;
    scale: number;
    pulseOffset: number;
}

export default function DepthFieldBokeh() {
    const [canvasElement, setCanvasElement] = useState<HTMLCanvasElement | null>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

    const sceneRef = useRef<Scene | null>(null);
    const cameraRef = useRef<PerspectiveCamera | null>(null);
    const rendererRef = useRef<WebGLRenderer | null>(null);
    const orbsRef = useRef<Mesh[]>([]);
    const materialRef = useRef<ShaderMaterial | null>(null);
    const animationFrameRef = useRef<number | null>(null);
    const orbDataRef = useRef<OrbData[]>([]);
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

    // Memoize initial orb positions
    const initialOrbData = useMemo((): OrbData[] => {
        const data: OrbData[] = [];

        for (let i = 0; i < ORB_COUNT; i++) {
            const angle = (i / ORB_COUNT) * Math.PI * 2;
            const radius = 200 + Math.random() * 400;
            const height = (Math.random() - 0.5) * 300;

            data.push({
                position: new Vector3(
                    Math.cos(angle) * radius,
                    height,
                    Math.sin(angle) * radius - 300
                ),
                velocity: new Vector3(
                    (Math.random() - 0.5) * 0.1,
                    (Math.random() - 0.5) * 0.1,
                    (Math.random() - 0.5) * 0.05
                ),
                scale: 0.5 + Math.random() * 1.5,
                pulseOffset: Math.random() * Math.PI * 2
            });
        }

        return data;
    }, []);

    // Memoize shared geometry
    const sharedGeometry = useMemo(() => new IcosahedronGeometry(30, 1), []);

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

        const material = new ShaderMaterial({
            uniforms: {
                color: { value: new Color(ORB_COLOR) },
                opacity: { value: ORB_OPACITY },
                time: { value: 0 }
            },
            vertexShader: VERTEX_SHADER,
            fragmentShader: FRAGMENT_SHADER,
            transparent: true,
            blending: AdditiveBlending,
            depthWrite: false,
            side: DoubleSide
        });
        materialRef.current = material;

        // Clone initial data for mutation
        orbDataRef.current = initialOrbData.map(d => ({
            position: d.position.clone(),
            velocity: d.velocity.clone(),
            scale: d.scale,
            pulseOffset: d.pulseOffset
        }));

        const orbs: Mesh[] = [];
        orbDataRef.current.forEach((data) => {
            const orb = new Mesh(sharedGeometry, material); // Shared geometry = fewer draw calls
            orb.position.copy(data.position);
            orb.scale.setScalar(data.scale);
            orbs.push(orb);
            scene.add(orb);
        });
        orbsRef.current = orbs;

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

            orbs.forEach(orb => scene.remove(orb));
            // Don't dispose shared geometry here - it's memoized
            if (materialRef.current) materialRef.current.dispose();
            if (rendererRef.current) {
                rendererRef.current.dispose();
                rendererRef.current.forceContextLoss();
            }

            sceneRef.current = null;
            cameraRef.current = null;
            rendererRef.current = null;
            orbsRef.current = [];
            orbDataRef.current = [];
            materialRef.current = null;
        };
    }, [canvasElement, prefersReducedMotion, initialOrbData, sharedGeometry]);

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
        if (!rendererRef.current || !sceneRef.current || !cameraRef.current || !materialRef.current) return;

        const animate = (time: number) => {
            const delta = lastTimeRef.current ? time - lastTimeRef.current : 16;
            lastTimeRef.current = time;
            const normalizedDelta = delta / 16;

            materialRef.current!.uniforms.time.value = time;

            orbsRef.current.forEach((orb, i) => {
                const data = orbDataRef.current[i];

                data.position.x += data.velocity.x * normalizedDelta;
                data.position.y += data.velocity.y * normalizedDelta;
                data.position.z += data.velocity.z * normalizedDelta;

                const distance = data.position.length();
                if (distance > 600 || distance < 100) {
                    data.position.normalize().multiplyScalar(300);
                }

                orb.position.copy(data.position);

                const pulse = Math.sin(time * 0.0008 + data.pulseOffset) * 0.2 + 1;
                orb.scale.setScalar(data.scale * pulse);
            });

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
            style={{ opacity: 0.7, contain: 'strict' }}
            aria-hidden="true"
        />
    );
}
