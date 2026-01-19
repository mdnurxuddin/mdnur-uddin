import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Html, useTexture } from '@react-three/drei';
import * as THREE from 'three';

const EarthGlobe = () => {
    const earthRef = useRef();
    const cloudsRef = useRef();
    const [hovered, setHovered] = useState(false);

    // Load Textures
    const [colorMap, normalMap, specularMap, cloudsMap] = useTexture([
        'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg',
        'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_normal_2048.jpg',
        'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg',
        'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png'
    ]);

    useFrame(({ clock }) => {
        const t = clock.getElapsedTime();
        if (earthRef.current) {
            earthRef.current.rotation.y = t * 0.05;
        }
        if (cloudsRef.current) {
            cloudsRef.current.rotation.y = t * 0.07;
        }
    });

    // Bangladesh Marker Position Calculation
    const lat = 23.68;
    const lon = 90.35;
    const radius = 2; // Matches sphere radius

    // Three.js Sphere UV mapping usually aligns such that:
    // Phi (polar angle from +Y) = 90 - lat
    // Theta (azimuthal angle from +Z? or +X?)
    // This specific mapping aligns with standard earth textures
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180); // Adjusting angular offset which is common for these textures

    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const y = radius * Math.cos(phi);
    const z = radius * Math.sin(phi) * Math.sin(theta);

    const handleBangladeshClick = (e) => {
        e.stopPropagation(); // Prevent click-through
        document.body.classList.add('global-glow-active'); // Trigger CSS animation

        // Remove class after animation completes
        setTimeout(() => {
            document.body.classList.remove('global-glow-active');
        }, 1500);
    };

    return (
        <group scale={1.2}>
            {/* Earth Sphere */}
            <Sphere ref={earthRef} args={[2, 64, 64]}>
                <meshPhongMaterial
                    map={colorMap}
                    normalMap={normalMap}
                    specularMap={specularMap}
                    shininess={5}
                />

                {/* Clickable Bangladesh Marker attached to the rotating sphere */}
                <group position={[x, y, z]}>
                    <mesh
                        onClick={handleBangladeshClick}
                        onPointerOver={() => { document.body.style.cursor = 'pointer'; setHovered(true); }}
                        onPointerOut={() => { document.body.style.cursor = 'auto'; setHovered(false); }}
                    >
                        {/* Visible Glowing Dot */}
                        <sphereGeometry args={[0.035, 16, 16]} />
                        <meshBasicMaterial color={hovered ? "#ff00ff" : "#00ffcc"} toneMapped={false} />

                        {/* Hit Box (Invisible but larger for easier clicking) */}
                        <mesh visible={false}>
                            <sphereGeometry args={[0.3, 16, 16]} />
                        </mesh>

                        {/* Label */}
                        <Html distanceFactor={10}>
                            <div
                                className="pointer-events-none select-none transform -translate-y-8 translate-x-3"
                                style={{ opacity: hovered ? 1 : 0.7, transition: 'opacity 0.2s' }}
                            >
                                <div className="bg-black/60 text-cyan-400 text-[5px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded border border-cyan-400/30 backdrop-blur-md shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                                    Bangladesh
                                </div>
                                <div className="w-[1px] h-4 bg-cyan-400/50 absolute bottom-[-16px] left-0" />
                            </div>
                        </Html>
                    </mesh>

                    {/* Pulse Effect Ring */}
                    <mesh rotation={[Math.PI / 2, 0, 0]}>
                        <ringGeometry args={[0.06, 0.09, 32]} />
                        <meshBasicMaterial color="#00ffcc" side={THREE.DoubleSide} transparent opacity={0.5} />
                    </mesh>
                </group>

                {/* Independent Clouds Sphere moved INSIDE the Earth Group but outside Earth Sphere for independent rotation? 
                    Wait, if I want it to be part of the `group` but rotate independently, I need to ref it.
                    If I put it as a sibling of Sphere(ref=earthRef), it works.
                */}
            </Sphere>

            {/* Independent Clouds Sphere - Sibling of Earth */}
            <mesh ref={cloudsRef}>
                <sphereGeometry args={[2.02, 64, 64]} />
                <meshPhongMaterial
                    map={cloudsMap}
                    transparent
                    opacity={0.8}
                    blending={THREE.AdditiveBlending}
                    side={THREE.DoubleSide}
                    depthWrite={false}
                />
            </mesh>

            {/* Atmosphere Glow */}
            <Sphere args={[2.2, 64, 64]}>
                <meshBasicMaterial
                    color="#4b6cb7" // Slightly lighter blue
                    transparent
                    opacity={0.15}
                    side={THREE.BackSide}
                    blending={THREE.AdditiveBlending}
                />
            </Sphere>

            {/* Particles Ring */}
            <points rotation={[0, 0, Math.PI / 6]}>
                <sphereGeometry args={[3, 64, 64]} />
                <pointsMaterial color="#A7C7E7" size={0.015} transparent opacity={0.2} />
            </points>

        </group>
    );
};

export default EarthGlobe;
