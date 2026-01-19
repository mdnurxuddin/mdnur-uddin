import { motion } from 'framer-motion';
import profileImg from '../../assets/nur-profile-new.jpg';

const HeroText = () => {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.5,
            },
        },
    };

    const item = {
        hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
        show: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: {
                duration: 1,
                ease: "easeOut"
            }
        },
    };

    return (
        <div className="absolute top-0 left-0 w-full h-full z-10 pointer-events-none flex flex-col md:flex-row items-center justify-center gap-12 md:gap-32 px-4 md:px-12">
            {/* Text Section (Left) */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="max-w-2xl text-center md:text-left mt-20 md:mt-0"
            >
                <motion.div variants={item} className="mb-4 flex justify-center md:justify-start gap-3">
                    <span className="inline-block px-3 py-1 bg-sapphire/20 border border-sapphire/50 rounded-full text-sapphire text-sm tracking-wider uppercase backdrop-blur-sm">
                        Web Developer
                    </span>
                    <span className="inline-block px-3 py-1 bg-sapphire/20 border border-sapphire/50 rounded-full text-sapphire text-sm tracking-wider uppercase backdrop-blur-sm">
                        Creative Designer
                    </span>
                </motion.div>

                <motion.h1 variants={item} className="text-5xl md:text-7xl font-bold leading-tight mb-2 text-white">
                    Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sapphire">Md Nur Uddin</span>
                </motion.h1>

                <motion.p variants={item} className="text-xl md:text-2xl text-gray-400 font-light mb-8">
                    Architect of the Virtual World
                </motion.p>

                <motion.div variants={item} className="flex items-center justify-center md:justify-start gap-2 mb-8">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]" />
                    <span className="text-sm text-gray-300 font-mono tracking-widest uppercase">Available for Project</span>
                </motion.div>

                <motion.div variants={item} className="flex gap-4 justify-center md:justify-start pointer-events-auto">
                    <a
                        href="https://www.linkedin.com/in/mdnuruddin04/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-3 bg-sapphire text-white text-sm tracking-widest uppercase hover:bg-sapphire/80 transition-all duration-300 shadow-[0_0_20px_rgba(15,82,186,0.5)]"
                    >
                        Contact Me
                    </a>
                    <a
                        href="#works"
                        className="px-8 py-3 bg-transparent border border-white/20 text-white text-sm tracking-widest uppercase hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                    >
                        View Work
                    </a>
                </motion.div>
            </motion.div>

            {/* Image Section (Right) */}
            <motion.div
                initial={{ opacity: 0, x: 50, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.5, type: "spring" }}
                className="relative hidden md:block" // Hidden on mobile for now to save space, or can be visible
            >
                <div className="relative w-[280px] h-[375px] group">
                    {/* Glowing Background/Border */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-sapphire to-cyan-400 rounded-2xl blur opacity-30 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />

                    {/* Glassmorphism Card Container */}
                    <div className="relative w-full h-full rounded-2xl bg-black/50 backdrop-blur-sm border border-white/10 overflow-hidden flex items-center justify-center p-2">
                        <div className="w-full h-full relative rounded-xl overflow-hidden">
                            <img
                                src={profileImg}
                                alt="Md Nur Uddin"
                                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                            />
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent opacity-60" />
                        </div>
                    </div>

                    {/* Floating Decorative Elements */}
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -right-8 top-10 w-16 h-16 bg-sapphire/20 backdrop-blur-md rounded-lg border border-sapphire/30 flex items-center justify-center"
                    >
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute -left-8 bottom-20 w-24 h-12 bg-navy-900/80 backdrop-blur-md rounded-lg border border-white/10 flex items-center justify-center px-3"
                    >
                        <span className="text-xs text-cyan-400 font-mono">CODER</span>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
};

export default HeroText;
