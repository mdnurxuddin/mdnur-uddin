import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

const EarthModal = ({ isOpen, onClose }) => {
    // Esc key support
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[10000] flex items-end md:items-center justify-center pb-10 md:pb-0">
                    {/* Backdrop Blur & Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-all duration-500"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0, y: 50 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="relative w-full max-w-3xl mx-4 mt-16 md:mt-0 overflow-hidden rounded-2xl border border-cyan-500/10 bg-navy-900/90 backdrop-blur-xl shadow-[0_0_50px_rgba(6,182,212,0.1)] z-50 text-left"
                    >
                        {/* Decorative Gradient Lines */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50" />
                        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50" />

                        {/* Header */}
                        <div className="relative px-4 py-3 md:px-6 md:py-4 border-b border-white/10 flex justify-between items-start bg-navy-900/50">
                            <div>
                                <h2 className="text-xl md:text-3xl font-bold text-white mb-2 tracking-tight uppercase">
                                    I am from <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Bangladesh</span>
                                </h2>
                            </div>
                            <button
                                onClick={onClose}
                                className="group relative px-3 py-1.5 md:px-4 md:py-2 overflow-hidden rounded border border-white/10 hover:border-cyan-500/50 transition-colors bg-navy-800/50"
                            >
                                <span className="text-white/70 group-hover:text-cyan-400 text-xs md:text-sm uppercase tracking-wider transition-colors">Close</span>
                            </button>
                        </div>

                        {/* Body */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 p-4 md:p-6 max-h-[65vh] md:max-h-[70vh] overflow-y-auto custom-scrollbar bg-navy-900/30">
                            {/* Visual/Stats Column */}
                            <div className="space-y-1 md:space-y-2">
                                {/* Futuristic Map Image */}
                                <div className="relative rounded-xl overflow-hidden border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.2)] group">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                                    <img
                                        src="/bangladesh_neon_map.png"
                                        alt="Futuristic Bangladesh Map"
                                        className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute bottom-4 left-4 z-20">
                                        <div className="text-[10px] md:text-xs text-cyan-400 font-mono tracking-widest uppercase">Target Locked</div>
                                        <div className="text-lg md:text-xl font-bold text-white tracking-wider">BANGLADESH HUB</div>
                                    </div>
                                </div>

                                <div className="p-2 md:p-3 rounded-xl bg-white/5 border border-white/5 hover:border-cyan-500/20 transition-all group">
                                    <h3 className="text-lg md:text-xl font-bold text-white mb-0.5 group-hover:text-cyan-400 transition-colors">Geography & Riverine Land</h3>
                                    <p className="text-gray-400 leading-relaxed text-xs md:text-sm">
                                        Located in the delta of the Padma, Meghna, and Jamuna rivers, Bangladesh is a riverine country known for its lush greenery and fertile lands. It is home to the <span className="text-cyan-400">Sundarbans</span>, the world's largest mangrove forest.
                                    </p>
                                </div>
                                <div className="grid grid-cols-2 gap-1 md:gap-2">
                                    <div className="p-2 md:p-3 rounded-lg bg-cyan-900/20 border border-cyan-500/20 text-center">
                                        <div className="text-xl md:text-2xl font-bold text-cyan-400">1971</div>
                                        <div className="text-[10px] md:text-xs text-cyan-200/50 uppercase tracking-wider mt-1">Language Movement & Independence</div>
                                    </div>
                                    <div className="p-2 md:p-3 rounded-lg bg-purple-900/20 border border-purple-500/20 text-center">
                                        <div className="text-xl md:text-2xl font-bold text-purple-400">Dhaka</div>
                                        <div className="text-[10px] md:text-xs text-purple-200/50 uppercase tracking-wider mt-1">Capital & Culture Hub</div>
                                    </div>
                                </div>
                            </div>

                            {/* Culture/Info Column */}
                            <div className="space-y-4 md:space-y-6">
                                <div className="p-3 md:p-4 rounded-xl bg-white/5 border border-white/10">
                                    <h3 className="text-xs md:text-sm font-bold text-white mb-2">Economic Rise</h3>
                                    <p className="text-[10px] md:text-xs text-gray-400">
                                        Known as the "Start-up Capital" of South Asia, aiming for a "Smart Bangladesh" by 2041 with rapid technological advancement and infrastructure growth like the Padma Bridge.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-base md:text-lg font-semibold text-white/90 mb-2 md:mb-3 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></span>
                                        Cultural Heritage & Festivals
                                    </h3>
                                    <p className="text-gray-400 text-xs md:text-sm leading-relaxed border-l-2 border-cyan-500/20 pl-4">
                                        A land of music, poetry, and festivals. "Pahela Baishakh" (Bengali New Year) is celebrated with colorful processions called "Mangal Shobhajatra". The country boasts a rich literary history with icons like Rabindranath Tagore and Kazi Nazrul Islam.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-base md:text-lg font-semibold text-white/90 mb-2 md:mb-3 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_10px_#c084fc]"></span>
                                        Natural Beauty & Tourism
                                    </h3>
                                    <p className="text-gray-400 text-xs md:text-sm leading-relaxed border-l-2 border-purple-500/20 pl-4">
                                        From the endless sandy beach of Cox's Bazar (the longest in the world) to the stone-filled rivers of Sylhet and the coral island of Saint Martin's, Bangladesh offers diverse natural beauty.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-base md:text-lg font-semibold text-white/90 mb-2 md:mb-3 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]"></span>
                                        Hospitality
                                    </h3>
                                    <p className="text-gray-400 text-xs md:text-sm leading-relaxed border-l-2 border-emerald-500/20 pl-4">
                                        Bangladeshi people are known worldwide for their warmth and hospitality. Guests are treated with utmost respect and served traditional delicacies like Biryani, Pitha, and Hilsha fish curry.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Footer decorative */}
                        <div className="p-4 border-t border-white/5 bg-navy-900/50 flex justify-between items-center text-[10px] text-white/30 uppercase tracking-widest relative z-20">
                            <span>Coords: 23.68° N, 90.35° E</span>
                            <span>System Status: Online</span>
                        </div>

                        {/* Scroll Indicator Overlay - Visible on Mobile especially */}
                        <div className="absolute bottom-[50px] left-0 w-full h-12 bg-gradient-to-t from-navy-900/90 to-transparent pointer-events-none md:hidden flex justify-center items-end pb-2 z-10">
                            <motion.div
                                animate={{ y: [0, 5, 0], opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="flex flex-col items-center gap-1"
                            >
                                <span className="text-[10px] text-cyan-400/70 uppercase tracking-widest font-mono">Scroll</span>
                                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="text-cyan-400/70">
                                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        document.body
    );
};

export default EarthModal;
