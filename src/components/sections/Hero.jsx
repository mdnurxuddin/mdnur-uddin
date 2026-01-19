import { Canvas } from '@react-three/fiber';
import { Suspense, useState } from 'react';
import { OrbitControls, Stars } from '@react-three/drei';
import EarthGlobe from '../three/EarthGlobe';
import HeroText from '../ui/HeroText';
import EarthModal from '../ui/EarthModal';
import { motion } from 'framer-motion';

const Hero = () => {
    const [showModal, setShowModal] = useState(false);

    return (
        <section className="relative w-full h-[100dvh] overflow-hidden" id="home">
            {/* 3D Background */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                    <Suspense fallback={null}>
                        <ambientLight intensity={0.5} />
                        <pointLight position={[10, 10, 10]} intensity={1} color="#0F52BA" />
                        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#A7C7E7" />
                        <Stars radius={300} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                        <EarthGlobe onBangladeshClick={() => setShowModal(true)} />
                        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
                    </Suspense>
                </Canvas>
            </div>

            {/* Overlay Gradient for readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 via-navy-900/50 to-transparent pointer-events-none z-0" />

            {/* Content */}
            <HeroText />

            {/* Modal - Rendered directly in DOM, outside Canvas */}
            <EarthModal isOpen={showModal} onClose={() => setShowModal(false)} />

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 1 }}
            >
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">Scroll</span>
                {/* <div className="w-[1px] h-12 bg-gradient-to-b from-sapphire to-transparent" /> */}
            </motion.div>
        </section>
    );
};

export default Hero;
