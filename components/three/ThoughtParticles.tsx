'use client';

import { useCallback, useEffect, useRef, useState, useMemo } from 'react';

// Tree-shaking: Import only what we need instead of entire THREE namespace
import {
    Scene,
    PerspectiveCamera,
    WebGLRenderer,
    BufferGeometry,
    BufferAttribute,
    Points,
    ShaderMaterial,
    Color,
    Vector3,
    AdditiveBlending
} from 'three';

// Constants extracted for clarity and potential reuse
const PARTICLE_COUNT = 250;
const PARTICLE_COLOR = 0x4A9EFF;
const PARTICLE_OPACITY = 0.12;
const MIN_RADIUS = 300;
const MAX_RADIUS = 800;
const CAMERA_Z = 500;

// Shader source as constants (cleaner, potentially cacheable by bundler)
const VERTEX_SHADER = `
    attribute float size;
    void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * (300.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
    }
`;

const FRAGMENT_SHADER = `
    uniform vec3 color;
    uniform float opacity;
    void main() {
        vec2 center = gl_PointCoord - vec2(0.5);
        float dist = length(center);
        if (dist > 0.5) discard;
        float alpha = smoothstep(0.5, 0.2, dist) * opacity;
        gl_FragColor = vec4(color, alpha);
    }
`;

interface ParticleData {
    position: Vector3;
    velocity: Vector3;
    offset: number;
}

export default function ThoughtParticles() {
    const [canvasElement, setCanvasElement] = useState<HTMLCanvasElement | null>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

    const sceneRef = useRef<Scene | null>(null);
    const cameraRef = useRef<PerspectiveCamera | null>(null);
    const rendererRef = useRef<WebGLRenderer | null>(null);
    const pointsRef = useRef<Points | null>(null);
    const animationFrameRef = useRef<number | null>(null);
    const particleDataRef = useRef<ParticleData[]>([]);
    const lastTimeRef = useRef<number>(0);

    // Check for reduced motion preference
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

    // Memoize particle initialization data
    const initialParticleData = useMemo(() => {
        const data: ParticleData[] = [];
        const positions = new Float32Array(PARTICLE_COUNT * 3);
        const sizes = new Float32Array(PARTICLE_COUNT);

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(Math.random() * 2 - 1);
            const radius = MIN_RADIUS + Math.random() * (MAX_RADIUS - MIN_RADIUS);

            const x = radius * Math.sin(phi) * Math.cos(theta);
            const y = radius * Math.sin(phi) * Math.sin(theta);
            const z = radius * Math.cos(phi);

            data.push({
                position: new Vector3(x, y, z),
                velocity: new Vector3(
                    (Math.random() - 0.5) * 0.02,
                    (Math.random() - 0.5) * 0.02,
                    (Math.random() - 0.5) * 0.01
                ),
                offset: Math.random() * Math.PI * 2
            });

            const idx = i * 3;
            positions[idx] = x;
            positions[idx + 1] = y;
            positions[idx + 2] = z;
            sizes[i] = 0.5 + Math.random() * 1.5;
        }

        return { data, positions, sizes };
    }, []);

    // Initialize Three.js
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
        camera.position.z = CAMERA_Z;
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

        // Use memoized data
        particleDataRef.current = initialParticleData.data.map(d => ({
            position: d.position.clone(),
            velocity: d.velocity.clone(),
            offset: d.offset
        }));

        const geometry = new BufferGeometry();
        geometry.setAttribute('position', new BufferAttribute(initialParticleData.positions.slice(), 3));
        geometry.setAttribute('size', new BufferAttribute(initialParticleData.sizes.slice(), 1));

        const material = new ShaderMaterial({
            uniforms: {
                color: { value: new Color(PARTICLE_COLOR) },
                opacity: { value: PARTICLE_OPACITY }
            },
            vertexShader: VERTEX_SHADER,
            fragmentShader: FRAGMENT_SHADER,
            transparent: true,
            blending: AdditiveBlending,
            depthWrite: false
        });

        const points = new Points(geometry, material);
        pointsRef.current = points;
        scene.add(points);

        // Resize with ResizeObserver
        const resizeObserver = new ResizeObserver((entries) => {
            const entry = entries[0];
            if (!entry) return;

            const { width, height } = entry.contentRect;
            if (width === 0 || height === 0) return;
            if (!cameraRef.current || !rendererRef.current) return;

            cameraRef.current.aspect = width / height;
            cameraRef.current.updateProjectionMatrix();
            rendererRef.current.setSize(width, height, false);
        });
        resizeObserver.observe(canvasElement);

        return () => {
            resizeObserver.disconnect();

            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
                animationFrameRef.current = null;
            }

            if (pointsRef.current) {
                scene.remove(pointsRef.current);
                pointsRef.current.geometry.dispose();
                (pointsRef.current.material as ShaderMaterial).dispose();
                pointsRef.current = null;
            }

            if (rendererRef.current) {
                rendererRef.current.dispose();
                rendererRef.current.forceContextLoss();
                rendererRef.current = null;
            }

            sceneRef.current = null;
            cameraRef.current = null;
        };
    }, [canvasElement, prefersReducedMotion, initialParticleData]);

    // Intersection Observer
    useEffect(() => {
        if (!canvasElement) return;

        const observer = new IntersectionObserver(
            ([entry]) => setIsVisible(entry.isIntersecting),
            { threshold: 0.1, rootMargin: '50px' }
        );

        observer.observe(canvasElement);
        return () => observer.disconnect();
    }, [canvasElement]);

    // Animation loop with delta time for consistent speed
    useEffect(() => {
        if (!isVisible || prefersReducedMotion) return;
        if (!rendererRef.current || !sceneRef.current || !cameraRef.current || !pointsRef.current) return;

        const animate = (time: number) => {
            // Calculate delta for frame-rate independent animation
            const delta = lastTimeRef.current ? time - lastTimeRef.current : 16;
            lastTimeRef.current = time;
            const normalizedDelta = delta / 16; // Normalize to 60fps

            const particles = particleDataRef.current;
            const positions = pointsRef.current!.geometry.attributes.position.array as Float32Array;

            for (let i = 0; i < particles.length; i++) {
                const particle = particles[i];
                const timeOffset = time * 0.0005 + particle.offset;

                particle.position.x += (Math.sin(timeOffset) * 0.02 + particle.velocity.x) * normalizedDelta;
                particle.position.y += (Math.cos(time * 0.0003 + particle.offset) * 0.02 + particle.velocity.y) * normalizedDelta;
                particle.position.z += (Math.sin(time * 0.0004 + particle.offset) * 0.01 + particle.velocity.z) * normalizedDelta;

                const distance = particle.position.length();
                if (distance > MAX_RADIUS || distance < MIN_RADIUS) {
                    particle.position.normalize().multiplyScalar((MIN_RADIUS + MAX_RADIUS) / 2);
                }

                const idx = i * 3;
                positions[idx] = particle.position.x;
                positions[idx + 1] = particle.position.y;
                positions[idx + 2] = particle.position.z;
            }

            pointsRef.current!.geometry.attributes.position.needsUpdate = true;
            pointsRef.current!.rotation.y += 0.0001 * normalizedDelta;
            pointsRef.current!.rotation.x += 0.00005 * normalizedDelta;

            rendererRef.current!.render(sceneRef.current!, cameraRef.current!);
            animationFrameRef.current = requestAnimationFrame(animate);
        };

        animationFrameRef.current = requestAnimationFrame(animate);

        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
                animationFrameRef.current = null;
            }
            lastTimeRef.current = 0;
        };
    }, [isVisible, prefersReducedMotion]);

    // Render nothing if user prefers reduced motion
    if (prefersReducedMotion) {
        return null;
    }

    return (
        <canvas
            ref={canvasRefCallback}
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{
                opacity: 0.8,
                contain: 'strict' // CSS containment for render optimization
            }}
            aria-hidden="true"
        />
    );
}
