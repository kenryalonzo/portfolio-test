'use client';

import { useRef, useEffect, useState, useMemo } from 'react';
import * as THREE from 'three';
import { useThreeScene } from './hooks/useThreeScene';
import { useAnimationFrame } from './hooks/useAnimationFrame';

interface Particle {
    position: THREE.Vector3;
    velocity: THREE.Vector3;
    offset: number;
}

export default function ThoughtParticles() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { scene, camera, renderer, isReady } = useThreeScene(canvasRef, {
        alpha: true,
        antialias: false, // Disable for better performance
        powerPreference: 'low-power' // Subtle effect doesn't need high-performance
    });
    const particlesRef = useRef<Particle[]>([]);
    const pointsRef = useRef<THREE.Points | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    // Memoize shader material to prevent recreation
    const shaderMaterial = useMemo(() => new THREE.ShaderMaterial({
        uniforms: {
            color: { value: new THREE.Color(0x4A9EFF) },
            opacity: { value: 0.12 }
        },
        vertexShader: `
            attribute float size;
            varying float vSize;
            
            void main() {
                vSize = size;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                gl_PointSize = size * (300.0 / -mvPosition.z);
                gl_Position = projectionMatrix * mvPosition;
            }
        `,
        fragmentShader: `
            uniform vec3 color;
            uniform float opacity;
            varying float vSize;
            
            void main() {
                vec2 center = gl_PointCoord - vec2(0.5);
                float dist = length(center);
                
                if (dist > 0.5) discard;
                
                float alpha = smoothstep(0.5, 0.2, dist) * opacity;
                gl_FragColor = vec4(color, alpha);
            }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    }), []);

    // Setup particles
    useEffect(() => {
        if (!scene || !isReady) return;

        const particleCount = 250;
        const particles: Particle[] = [];
        const positions = new Float32Array(particleCount * 3);
        const sizes = new Float32Array(particleCount);

        // Initialize particles
        for (let i = 0; i < particleCount; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(Math.random() * 2 - 1);
            const radius = 300 + Math.random() * 500;

            const x = radius * Math.sin(phi) * Math.cos(theta);
            const y = radius * Math.sin(phi) * Math.sin(theta);
            const z = radius * Math.cos(phi);

            particles.push({
                position: new THREE.Vector3(x, y, z),
                velocity: new THREE.Vector3(
                    (Math.random() - 0.5) * 0.02,
                    (Math.random() - 0.5) * 0.02,
                    (Math.random() - 0.5) * 0.01
                ),
                offset: Math.random() * Math.PI * 2
            });

            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;
            sizes[i] = 0.5 + Math.random() * 1.5;
        }

        particlesRef.current = particles;

        // Create geometry with proper disposal
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

        const points = new THREE.Points(geometry, shaderMaterial);
        pointsRef.current = points;
        scene.add(points);

        return () => {
            if (pointsRef.current) {
                scene.remove(pointsRef.current);
                pointsRef.current.geometry.dispose();
                // Material is memoized, don't dispose here
                pointsRef.current = null;
            }
        };
    }, [scene, isReady, shaderMaterial]);

    // Intersection Observer
    useEffect(() => {
        if (!canvasRef.current) return;

        const observer = new IntersectionObserver(
            (entries) => setIsVisible(entries[0].isIntersecting),
            { threshold: 0.1, rootMargin: '50px' } // Start rendering slightly before visible
        );

        observer.observe(canvasRef.current);
        return () => observer.disconnect();
    }, []);

    // Animation loop
    useAnimationFrame((time) => {
        if (!scene || !camera || !renderer || !pointsRef.current || !isVisible) return;

        const particles = particlesRef.current;
        const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;

        // Update particle positions
        for (let i = 0; i < particles.length; i++) {
            const particle = particles[i];

            // Brownian motion
            particle.position.x += Math.sin(time * 0.0005 + particle.offset) * 0.02 + particle.velocity.x;
            particle.position.y += Math.cos(time * 0.0003 + particle.offset) * 0.02 + particle.velocity.y;
            particle.position.z += Math.sin(time * 0.0004 + particle.offset) * 0.01 + particle.velocity.z;

            // Boundary check
            const distance = particle.position.length();
            if (distance > 800 || distance < 300) {
                particle.position.normalize().multiplyScalar(500);
            }

            // Update buffer
            const idx = i * 3;
            positions[idx] = particle.position.x;
            positions[idx + 1] = particle.position.y;
            positions[idx + 2] = particle.position.z;
        }

        pointsRef.current.geometry.attributes.position.needsUpdate = true;

        // Slow rotation
        pointsRef.current.rotation.y += 0.0001;
        pointsRef.current.rotation.x += 0.00005;

        renderer.render(scene, camera);
    }, isVisible);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none"
            style={{ opacity: 0.8 }}
            aria-hidden="true"
        />
    );
}
