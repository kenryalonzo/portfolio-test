'use client';

import { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { useThreeScene } from './hooks/useThreeScene';
import { useAnimationFrame } from './hooks/useAnimationFrame';

interface Orb {
    mesh: THREE.Mesh;
    offset: number;
    basePosition: THREE.Vector3;
    radius: number;
}

export default function DepthFieldBokeh() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { scene, camera, renderer, isReady } = useThreeScene(canvasRef);
    const orbsRef = useRef<Orb[]>([]);
    const [isVisible, setIsVisible] = useState(false);

    // Setup bokeh orbs
    useEffect(() => {
        if (!scene || !isReady) return;

        const orbCount = 18;
        const orbs: Orb[] = [];

        for (let i = 0; i < orbCount; i++) {
            // Random position in circle around center
            const angle = (i / orbCount) * Math.PI * 2 + Math.random() * 0.5;
            const radius = 300 + Math.random() * 300; // 300-600px from center
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            const z = -200 + Math.random() * 400; // Depth variation

            // Random size
            const size = 20 + Math.random() * 60; // 20-80px

            // Low-poly sphere for performance
            const geometry = new THREE.SphereGeometry(size, 8, 8);

            // Custom shader material for bokeh effect
            const material = new THREE.ShaderMaterial({
                uniforms: {
                    time: { value: 0 },
                    baseOpacity: { value: 0.03 + Math.random() * 0.02 }
                },
                vertexShader: `
          varying vec2 vUv;
          varying vec3 vNormal;
          
          void main() {
            vUv = uv;
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
                fragmentShader: `
          uniform float time;
          uniform float baseOpacity;
          varying vec2 vUv;
          varying vec3 vNormal;
          
          void main() {
            // Bokeh circular gradient
            vec2 center = vUv - vec2(0.5);
            float dist = length(center);
            
            // Soft circular falloff
            float alpha = smoothstep(0.5, 0.2, dist) * baseOpacity;
            
            // Pulse with time
            alpha *= (1.0 + sin(time * 0.001) * 0.3);
            
            // Cyan color
            vec3 color = vec3(0.0, 0.85, 1.0);
            
            gl_FragColor = vec4(color, alpha);
          }
        `,
                transparent: true,
                blending: THREE.AdditiveBlending,
                depthWrite: false,
                side: THREE.DoubleSide
            });

            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(x, y, z);

            orbs.push({
                mesh,
                offset: Math.random() * Math.PI * 2,
                basePosition: new THREE.Vector3(x, y, z),
                radius: size
            });

            scene.add(mesh);
        }

        orbsRef.current = orbs;

        return () => {
            orbs.forEach(orb => {
                scene.remove(orb.mesh);
                orb.mesh.geometry.dispose();
                (orb.mesh.material as THREE.Material).dispose();
            });
            orbsRef.current = [];
        };
    }, [scene, isReady]);

    // Intersection Observer
    useEffect(() => {
        if (!canvasRef.current) return;

        const observer = new IntersectionObserver(
            (entries) => {
                setIsVisible(entries[0].isIntersecting);
            },
            { threshold: 0.1 }
        );

        observer.observe(canvasRef.current);

        return () => observer.disconnect();
    }, []);

    // Animation loop
    useAnimationFrame((time) => {
        if (!scene || !camera || !renderer || !isVisible) return;

        orbsRef.current.forEach(orb => {
            // Floating motion
            orb.mesh.position.x = orb.basePosition.x + Math.sin(time * 0.0003 + orb.offset) * 50;
            orb.mesh.position.y = orb.basePosition.y + Math.cos(time * 0.0002 + orb.offset) * 50;
            orb.mesh.position.z = orb.basePosition.z + Math.sin(time * 0.00025 + orb.offset) * 30;

            // Update shader time uniform
            const material = orb.mesh.material as THREE.ShaderMaterial;
            material.uniforms.time.value = time;
        });

        renderer.render(scene, camera);
    }, isVisible);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none"
            style={{ opacity: 0.7 }}
        />
    );
}
