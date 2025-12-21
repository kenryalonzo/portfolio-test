'use client';

import { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { useThreeScene } from './hooks/useThreeScene';
import { useAnimationFrame } from './hooks/useAnimationFrame';

export default function ArchitecturalGrid() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { scene, camera, renderer, isReady } = useThreeScene(canvasRef);
    const meshRef = useRef<THREE.LineSegments | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    // Setup grid
    useEffect(() => {
        if (!scene || !isReady) return;

        // Create plane geometry with subdivisions
        const geometry = new THREE.PlaneGeometry(2000, 2000, 20, 20);

        // Convert to wireframe
        const wireframeGeometry = new THREE.WireframeGeometry(geometry);

        // Material
        const material = new THREE.LineBasicMaterial({
            color: 0x3A3A3D, // Zinc-800
            transparent: true,
            opacity: 0.08,
            blending: THREE.AdditiveBlending
        });

        const mesh = new THREE.LineSegments(wireframeGeometry, material);
        mesh.position.z = -500; // Far in background
        mesh.rotation.x = -Math.PI / 6; // Slight tilt for perspective

        meshRef.current = mesh;
        scene.add(mesh);

        return () => {
            if (meshRef.current) {
                scene.remove(meshRef.current);
                meshRef.current.geometry.dispose();
                (meshRef.current.material as THREE.Material).dispose();
                meshRef.current = null;
            }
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
        if (!scene || !camera || !renderer || !meshRef.current || !isVisible) return;

        // Very slow breathing rotation
        meshRef.current.rotation.x = -Math.PI / 6 + Math.sin(time * 0.0001) * 0.05;
        meshRef.current.rotation.y = Math.cos(time * 0.00015) * 0.05;

        // Subtle wave deformation
        const positions = (meshRef.current.geometry as THREE.BufferGeometry).attributes.position;
        if (positions) {
            const posArray = positions.array as Float32Array;
            for (let i = 0; i < posArray.length; i += 3) {
                const x = posArray[i];
                const y = posArray[i + 1];

                // Wave effect based on position
                posArray[i + 2] = Math.sin(time * 0.0002 + x * 0.01) * 5 +
                    Math.cos(time * 0.00015 + y * 0.01) * 5;
            }
            positions.needsUpdate = true;
        }

        renderer.render(scene, camera);
    }, isVisible);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none"
            style={{ opacity: 0.6 }}
        />
    );
}
