import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isMuted, setIsMuted] = useState(false); // Default unmuted (Autoplay attempts)
    const audioRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!audioRef.current) return;

        audioRef.current.volume = 0.5; // Slightly louder to ensure it's heard

        if (isMuted) {
            audioRef.current.pause();
        } else {
            const playAudio = async () => {
                try {
                    await audioRef.current.play();
                    console.log("Audio playing successfully");
                } catch (err) {
                    console.log("Autoplay blocked by browser. Waiting for user interaction...");

                    const enableAudio = () => {
                        if (audioRef.current) {
                            audioRef.current.play();
                            audioRef.current.volume = 0.5;
                        }
                        // Clean up listeners
                        document.removeEventListener('click', enableAudio);
                        document.removeEventListener('keydown', enableAudio);
                        document.removeEventListener('touchstart', enableAudio);
                    };

                    // Add listeners for any interaction
                    document.addEventListener('click', enableAudio);
                    document.addEventListener('keydown', enableAudio);
                    document.addEventListener('touchstart', enableAudio);
                }
            };
            playAudio();
        }
    }, [isMuted]);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] }}
            className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-4 md:px-12 transition-all duration-300 ${scrolled ? 'bg-navy-900/80 backdrop-blur-md border-b border-sapphire/20' : 'bg-transparent'
                }`}
        >
            <div className="text-2xl font-bold tracking-tighter text-white">
                NUR <span className="text-sapphire">.DEV</span>
            </div>

            <div className="hidden md:flex space-x-8">
                {[
                    { name: 'About', link: '#about' },
                    { name: 'Skills', link: '#skills' },
                    { name: 'Works', link: '#works' },
                    { name: 'Designs', link: '#designs' },
                    { name: 'Agency', link: '#agency' },
                    { name: 'Contact', link: '#contact' },
                ].map((item) => (
                    <a
                        key={item.name}
                        href={item.link}
                        className="text-sm uppercase tracking-widest text-gray-300 hover:text-white transition-colors relative group"
                    >
                        {item.name}
                        <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-sapphire transition-all duration-300 group-hover:w-full"></span>
                    </a>
                ))}
            </div>

            <div className="flex items-center gap-4">
                <button
                    onClick={() => setIsMuted(!isMuted)}
                    className={`p-2 px-4 rounded-full border transition-all duration-300 flex items-center gap-2 ${isMuted
                        ? "border-white/10 text-gray-400 hover:border-white/30"
                        : "border-sapphire/50 text-sapphire hover:bg-sapphire/10"
                        }`}
                >
                    <div className={`w-2 h-2 rounded-full transition-all duration-300 ${isMuted ? "bg-gray-500" : "bg-sapphire animate-pulse shadow-[0_0_8px_rgba(15,82,186,0.8)]"
                        }`} />
                    <span className="text-xs font-mono font-bold tracking-widest hidden md:block">
                        {isMuted ? "SOUND OFF" : "SOUND ON"}
                    </span>
                </button>

                <a
                    href="https://www.linkedin.com/in/mdnuruddin04/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden md:block px-6 py-2 border border-sapphire/50 text-sapphire hover:bg-sapphire hover:text-white transition-all duration-300 text-xs tracking-widest uppercase"
                >
                    Let's Talk
                </a>
            </div>

            <audio ref={audioRef} loop preload="auto" autoPlay>
                <source src="/ambient-space-cinematic-music-347687.mp3" type="audio/mp3" />
            </audio>

            {/* Mobile Menu Toggle would go here */}
        </motion.nav>
    );
};

export default Navbar;
