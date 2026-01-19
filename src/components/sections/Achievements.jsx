import { motion } from 'framer-motion';

import courseraPython from '../../assets/certificates/coursera_python.png';
import basisCert from '../../assets/certificates/basis_certificate.png';
import cert1 from '../../assets/certificates/cert1.jpg';
import cert2 from '../../assets/certificates/cert2.png';

const certificates = [
    {
        title: "Python for Everybody",
        issuer: "University of Michigan",
        year: "2023",
        image: courseraPython
    },
    {
        title: "Photography on Leader Of The Year",
        issuer: "BASIS Students' Forum",
        year: "2024",
        image: basisCert
    },
    {
        title: "Frontend Development with React",
        issuer: "Creative IT Institute",
        year: "2024",
        image: cert1
    },
    {
        title: "Personal Development Skills",
        issuer: "WSDA New Zealand",
        year: "2023",
        image: cert2
    }
];

const AchievementCard = ({ title, issuer, year, image }) => {
    return (
        <div className="flex-shrink-0 w-[400px] md:w-[450px] p-2 mx-4">
            <div className="relative group rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-sapphire/50 transition-all duration-300">

                {/* Image Container */}
                <div className="relative h-[250px] md:h-[300px] w-full overflow-hidden">
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-navy-900/20 group-hover:bg-transparent transition-colors duration-300" />
                </div>

                {/* Content Overlay available on Hover or always visible at bottom */}
                <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-navy-900 via-navy-900/90 to-transparent">
                    <h4 className="text-lg md:text-xl font-bold text-white mb-1 group-hover:text-sapphire transition-colors line-clamp-1">
                        {title}
                    </h4>
                    <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">{issuer}</span>
                        <span className="text-[10px] text-cyan-400 bg-cyan-900/30 px-2 py-0.5 rounded border border-cyan-500/30 font-mono">
                            {year}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Achievements = () => {
    return (
        <section className="py-24 overflow-hidden" id="achievements">
            <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-sm font-bold text-sapphire mb-2 tracking-[0.2em] uppercase">Honors & Awards</h2>
                    <h3 className="text-4xl md:text-5xl font-bold text-white">Achievements & Certifications</h3>
                </motion.div>
            </div>

            {/* Marquee Container */}
            <div className="relative flex w-full overflow-hidden mask-linear-gradient">
                {/* Left Fade Gradient */}
                <div className="absolute top-0 left-0 w-20 md:w-40 h-full bg-gradient-to-r from-navy-900 to-transparent z-10" />
                {/* Right Fade Gradient */}
                <div className="absolute top-0 right-0 w-20 md:w-40 h-full bg-gradient-to-l from-navy-900 to-transparent z-10" />

                <motion.div
                    className="flex py-4"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 40
                    }}
                >
                    {/* Render list twice for infinite loop */}
                    {[...certificates, ...certificates].map((cert, index) => (
                        <AchievementCard key={index} {...cert} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Achievements;
