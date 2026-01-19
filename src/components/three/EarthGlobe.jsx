import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Html, useTexture } from '@react-three/drei';
import * as THREE from 'three';



const EarthGlobe = ({ onBangladeshClick }) => {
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

    const ring1Ref = useRef();
    const ring2Ref = useRef();
    const ring3Ref = useRef();
    const groupRef = useRef(); // Ref for the marker group

    // Orient the marker group to align with the surface normal
    useFrame(() => {
        if (groupRef.current) {
            groupRef.current.lookAt(0, 0, 0);
        }
    });

    useFrame(({ clock }) => {
        const t = clock.getElapsedTime();
        if (earthRef.current) {
            earthRef.current.rotation.y = t * 0.05;
        }
        if (cloudsRef.current) {
            cloudsRef.current.rotation.y = t * 0.07;
        }

        // Animate Pulse Rings
        if (ring1Ref.current) {
            ring1Ref.current.scale.setScalar(1 + Math.sin(t * 3) * 0.2);
            ring1Ref.current.material.opacity = 0.8 - Math.sin(t * 3) * 0.2;
        }
        if (ring2Ref.current) {
            ring2Ref.current.scale.setScalar(1.5 + Math.sin(t * 3 - 0.5) * 0.2);
            ring2Ref.current.material.opacity = 0.6 - Math.sin(t * 3 - 0.5) * 0.2;
        }
        if (ring3Ref.current) {
            ring3Ref.current.scale.setScalar(2 + Math.sin(t * 3 - 1) * 0.2);
            ring3Ref.current.material.opacity = 0.4 - Math.sin(t * 3 - 1) * 0.2;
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

        if (onBangladeshClick) onBangladeshClick();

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
                <group ref={groupRef} position={[x, y, z]}>
                    <mesh
                        onClick={handleBangladeshClick}
                        onPointerOver={() => { document.body.style.cursor = 'pointer'; setHovered(true); }}
                        onPointerOut={() => { document.body.style.cursor = 'auto'; setHovered(false); }}
                    >
                        {/* Visible Glowing Dot */}
                        <sphereGeometry args={[0.035, 16, 16]} />
                        <meshBasicMaterial color={hovered ? "#ff00ff" : "#00ffcc"} toneMapped={false} />

                        {/* Futuristic Light Beam */}


                        {/* Hit Box (Invisible but larger for easier clicking) */}
                        <mesh
                            visible={true}
                            onClick={handleBangladeshClick}
                            onPointerOver={() => { document.body.style.cursor = 'pointer'; setHovered(true); }}
                            onPointerOut={() => { document.body.style.cursor = 'auto'; setHovered(false); }}
                        >
                            <sphereGeometry args={[0.5, 16, 16]} />
                            <meshBasicMaterial transparent opacity={0.0} />
                        </mesh>

                        {/* Label */}
                        <Html distanceFactor={10} style={{ pointerEvents: 'none', zIndex: 40 }}>
                            <div
                                className="pointer-events-none select-none transform -translate-x-1/2 -translate-y-8"
                                style={{ opacity: hovered ? 1 : 0.7, transition: 'opacity 0.2s' }}
                            >
                                <div
                                    className="flex flex-col items-center group cursor-pointer pointer-events-auto"
                                    onClick={handleBangladeshClick}
                                    onPointerDown={(e) => { e.stopPropagation(); handleBangladeshClick(e); }} // Redundant safety
                                >
                                    <div className="mb-0.5 px-1.5 py-0.5 bg-black/40 backdrop-blur-sm rounded-full animate-pulse">
                                        <div className="text-[3px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300 tracking-widest uppercase">
                                            Click Here
                                        </div>
                                    </div>
                                    <div className="bg-black/80 text-cyan-400 text-[5px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded border border-cyan-400/50 backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.8)] group-hover:shadow-[0_0_35px_rgba(6,182,212,1)] transition-all duration-300">
                                        Bangladesh
                                    </div>
                                </div>
                            </div>
                        </Html>
                    </mesh>

                    {/* Pulse Effect Rings - Inner */}
                    <mesh ref={ring1Ref} rotation={[Math.PI / 2, 0, 0]}>
                        <ringGeometry args={[0.04, 0.05, 32]} />
                        <meshBasicMaterial color="#00ffcc" side={THREE.DoubleSide} transparent opacity={0.8} blending={THREE.AdditiveBlending} />
                    </mesh>

                    {/* Pulse Effect Rings - Middle (Animate this via ref in a real scenario, but static glow is okay for now or use CSS) */}
                    <mesh ref={ring2Ref} rotation={[Math.PI / 2, 0, 0]} scale={[1.5, 1.5, 1.5]}>
                        <ringGeometry args={[0.05, 0.055, 32]} />
                        <meshBasicMaterial color="#00ffcc" side={THREE.DoubleSide} transparent opacity={0.4} blending={THREE.AdditiveBlending} />
                    </mesh>

                    {/* Pulse Effect Rings - Outer */}
                    <mesh ref={ring3Ref} rotation={[Math.PI / 2, 0, 0]} scale={[2, 2, 2]}>
                        <ringGeometry args={[0.06, 0.065, 32]} />
                        <meshBasicMaterial color="#00ffcc" side={THREE.DoubleSide} transparent opacity={0.2} blending={THREE.AdditiveBlending} />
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
