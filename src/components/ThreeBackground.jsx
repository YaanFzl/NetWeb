import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useLocation } from 'react-router-dom';

const ThreeBackground = () => {
    const mountRef = useRef(null);
    const location = useLocation();

    // Configuration for each page (Corporate Elegant Palette)
    const pageConfigs = {
        '/': { color: 0x000000, speedY: 0, connectionOpacity: 0 }, // Home: Disabled
        '/products': { color: 0xC0A062, speedY: 0.03, connectionOpacity: 0.15 }, // Products: Gold
        '/solutions': { color: 0x94A3B8, speedY: 0.02, connectionOpacity: 0.1 }, // Solutions: Silver
        '/contact': { color: 0xC0A062, speedY: 0.03, connectionOpacity: 0.15 }, // Contact: Gold
        '/teams': { color: 0x94A3B8, speedY: 0.02, connectionOpacity: 0.1 }, // Teams: Silver
        '/about': { color: 0xC0A062, speedY: 0.015, connectionOpacity: 0.12 }, // About: Gold
        '/partners': { color: 0x94A3B8, speedY: 0.02, connectionOpacity: 0.1 }, // Partners: Silver
        '/customers': { color: 0xC0A062, speedY: 0.02, connectionOpacity: 0.12 }, // Customers: Gold
    };

    useEffect(() => {
        // If on Home page, don't render the background scene to save performance and avoid clash
        if (location.pathname === '/') return;

        const mount = mountRef.current;

        // Scene Setup
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 30;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        mount.appendChild(renderer.domElement);

        // Particles / Nodes
        const particleCount = 100;
        const particles = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const velocities = [];

        for (let i = 0; i < particleCount; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 60; // x
            positions[i * 3 + 1] = (Math.random() - 0.5) * 60; // y
            positions[i * 3 + 2] = (Math.random() - 0.5) * 30; // z

            velocities.push({
                x: (Math.random() - 0.5) * 0.05,
                y: Math.random() * 0.05 + 0.02, // Initial Updraft
                z: (Math.random() - 0.5) * 0.05
            });
        }

        particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        // Node Material (Dots) - Corporate Elegant Gold
        const particleMaterial = new THREE.PointsMaterial({
            color: 0xC0A062, // Gold
            size: 0.3,
            transparent: true,
            opacity: 0.6,
        });

        const particleSystem = new THREE.Points(particles, particleMaterial);
        scene.add(particleSystem);

        // Lines (Connections)
        const lineMaterial = new THREE.LineBasicMaterial({
            color: 0xC0A062, // Gold
            transparent: true,
            opacity: 0.15
        });

        const linesGeometry = new THREE.BufferGeometry();
        const lines = new THREE.LineSegments(linesGeometry, lineMaterial);
        scene.add(lines);

        // Mouse Interaction
        let mouseX = 0;
        let mouseY = 0;

        const handleMouseMove = (event) => {
            mouseX = (event.clientX - window.innerWidth / 2) * 0.05;
            mouseY = (event.clientY - window.innerHeight / 2) * 0.05;
        };

        document.addEventListener('mousemove', handleMouseMove);

        // Animation State
        let currentConfig = pageConfigs[location.pathname] || pageConfigs['/products'];
        const colorTarget = new THREE.Color(currentConfig.color);
        let speedYTarget = currentConfig.speedY;
        let opacityTarget = currentConfig.connectionOpacity;

        // Animation Loop
        let animationId;
        const animate = () => {
            animationId = requestAnimationFrame(animate);

            // Smoothly interpolate values
            particleMaterial.color.lerp(colorTarget, 0.05);
            lineMaterial.color.lerp(colorTarget, 0.05);
            lineMaterial.opacity += (opacityTarget - lineMaterial.opacity) * 0.05;

            particleSystem.rotation.y += 0.001;
            particleSystem.rotation.x += 0.0005;

            // Update positions (Updraft + Reset)
            const positions = particleSystem.geometry.attributes.position.array;

            for (let i = 0; i < particleCount; i++) {
                // Interpolate velocity.y towards target speed
                velocities[i].y += (speedYTarget - velocities[i].y) * 0.02;

                positions[i * 3] += velocities[i].x;
                positions[i * 3 + 1] += velocities[i].y;
                positions[i * 3 + 2] += velocities[i].z;

                // Reset if out of bounds
                if (positions[i * 3 + 1] > 30) {
                    positions[i * 3 + 1] = -30;
                    positions[i * 3] = (Math.random() - 0.5) * 60;
                    positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
                }
            }
            particleSystem.geometry.attributes.position.needsUpdate = true;

            // Update Lines (Connect close particles)
            const connectDistance = 10;
            const linePositions = [];

            for (let i = 0; i < particleCount; i++) {
                for (let j = i + 1; j < particleCount; j++) {
                    const dx = positions[i * 3] - positions[j * 3];
                    const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
                    const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
                    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                    if (dist < connectDistance) {
                        linePositions.push(
                            positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
                            positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
                        );
                    }
                }
            }

            lines.geometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));

            // Smooth Camera Movement
            camera.position.x += (mouseX - camera.position.x) * 0.05;
            camera.position.y += (-mouseY - camera.position.y) * 0.05;
            camera.lookAt(scene.position);

            renderer.render(scene, camera);
        };

        animate();

        // Expose update function to the effect hook below
        mount.updateConfig = (path) => {
            const config = pageConfigs[path];
            if (config) {
                colorTarget.setHex(config.color);
                speedYTarget = config.speedY;
                opacityTarget = config.connectionOpacity;
            }
        };

        // Resize Handler
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            document.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animationId);
            if (mount && renderer.domElement) {
                mount.removeChild(renderer.domElement);
            }
            particles.dispose();
            particleMaterial.dispose();
            linesGeometry.dispose();
            lineMaterial.dispose();
            renderer.dispose();
        };
    }, [location.pathname]);

    // If on Home, render nothing (or just the container but empty)
    if (location.pathname === '/') return null;

    return <div ref={mountRef} className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none" />;
};

export default ThreeBackground;
