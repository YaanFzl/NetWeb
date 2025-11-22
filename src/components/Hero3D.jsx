import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Float, Stars, Sparkles, Torus, Environment } from '@react-three/drei';

const AnimatedGlobe = () => {
    const groupRef = useRef();
    const ringRef = useRef();

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        // Rotate the entire group slowly
        if (groupRef.current) {
            groupRef.current.rotation.y = time * 0.05;
        }
        // Rotate the ring independently
        if (ringRef.current) {
            ringRef.current.rotation.x = Math.PI / 2 + Math.sin(time * 0.2) * 0.1;
            ringRef.current.rotation.y = time * 0.1;
        }
    });

    return (
        <group position={[3.5, 0, 0]} ref={groupRef}> {/* Moved to Right Side */}
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>

                {/* 1. Digital Core (Point Cloud) - Elegant & Airy */}
                <Sphere args={[1.8, 64, 64]}>
                    <pointsMaterial
                        color="#C0A062" // Gold Points
                        size={0.02}
                        transparent
                        opacity={0.8}
                        sizeAttenuation={true}
                        depthWrite={false}
                    />
                </Sphere>

                {/* 2. Subtle Network Layer (Very Thin Wireframe) */}
                <Sphere args={[1.85, 32, 32]}>
                    <meshBasicMaterial
                        color="#94A3B8" // Silver
                        wireframe
                        transparent
                        opacity={0.05} // Barely visible, just adds texture
                    />
                </Sphere>

                {/* 3. Orbital Ring (Corporate Stability) */}
                <Torus args={[3.2, 0.02, 16, 100]} rotation={[Math.PI / 2.5, 0, 0]} ref={ringRef}>
                    <meshStandardMaterial
                        color="#F59E0B"
                        emissive="#F59E0B"
                        emissiveIntensity={0.8}
                        roughness={0}
                        metalness={1}
                    />
                </Torus>

                {/* 4. Inner Glow (Atmosphere) */}
                <Sphere args={[1.4, 32, 32]}>
                    <meshBasicMaterial color="#0f172a" transparent opacity={0.9} />
                </Sphere>

            </Float>
        </group>
    );
};

const Hero3D = () => {
    return (
        <div className="absolute inset-0 z-0 pointer-events-auto">
            <Canvas camera={{ position: [0, 0, 8], fov: 45 }}> {/* Pulled camera back slightly */}
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#C0A062" />

                <Environment preset="city" />

                <AnimatedGlobe />

                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={0.5} />
                <Sparkles count={40} scale={12} size={2} speed={0.2} opacity={0.4} color="#C0A062" />

                {/* Controls - limited interaction to keep it stable */}
                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    minPolarAngle={Math.PI / 2 - 0.5}
                    maxPolarAngle={Math.PI / 2 + 0.5}
                    autoRotate
                    autoRotateSpeed={0.5}
                />
            </Canvas>
        </div>
    );
};

export default Hero3D;
