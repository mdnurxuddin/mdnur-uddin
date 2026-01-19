import { motion } from 'framer-motion';
import RevealOnScroll from '../ui/RevealOnScroll';
import design1 from '../../assets/design1.jpg';
import design2 from '../../assets/design2.jpg';
import design3 from '../../assets/design3.jpg';
import design4 from '../../assets/design4.jpg';
import design5 from '../../assets/design5.jpg';

const designs = [design1, design2, design3, design4, design5];

const SocialMediaDesigns = () => {
    return (
        <section className="py-24 px-6 md:px-12 relative overflow-hidden" id="designs">
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row items-center gap-16">

                    {/* Left Side: Text Content */}
                    <div className="w-full md:w-1/2">
                        <RevealOnScroll>
                            <h2 className="text-sm font-bold text-sapphire mb-3 tracking-[0.2em] uppercase">
                                Visual Storytelling
                            </h2>
                            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                                Graphics & <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sapphire to-cyan-400">
                                    Brand Identity
                                </span>
                            </h3>
                            <p className="text-gray-400 text-lg leading-relaxed mb-6">
                                With over 2 years of experience in graphic design, I help brands communicate their message effectively.
                                My focus is on creating clean, modern, and high-converting visuals for social media campaigns,
                                brand guidelines, and digital marketing materials.
                            </p>
                            <ul className="space-y-3 mb-8 text-gray-300">
                                <li className="flex items-center gap-2">
                                    <span className="text-sapphire">✓</span> Social Media Creatives
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-sapphire">✓</span> Product Advertisement
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-sapphire">✓</span> UI/UX Concepts
                                </li>
                            </ul>

                            <a
                                href="https://www.behance.net/nuruddin26"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-8 py-3 bg-sapphire text-white font-bold tracking-widest uppercase rounded hover:bg-sapphire/80 transition-all duration-300 shadow-[0_0_20px_rgba(15,82,186,0.5)]"
                            >
                                Visit My Behance
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                            </a>
                        </RevealOnScroll>
                    </div>

                    {/* Right Side: Compact Image Grid with Staggered Animation */}
                    <div className="w-full md:w-1/2">
                        <motion.div
                            className="grid grid-cols-3 gap-3"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            variants={{
                                hidden: { opacity: 0 },
                                visible: {
                                    opacity: 1,
                                    transition: {
                                        staggerChildren: 0.15
                                    }
                                }
                            }}
                        >
                            {designs.map((img, index) => (
                                <motion.div
                                    key={index}
                                    variants={{
                                        hidden: { opacity: 0, y: 20, scale: 0.8 },
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            scale: 1,
                                            transition: { type: "spring", stiffness: 100, damping: 20 }
                                        }
                                    }}
                                    className="rounded-lg overflow-hidden border border-white/10 group hover:border-sapphire/50 transition-all duration-300 relative aspect-square"
                                >
                                    <img
                                        src={img}
                                        alt={`Design ${index + 1}`}
                                        className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-sapphire/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </motion.div>
                            ))}
                            {/* Link Block (Filler) */}
                            <motion.a
                                href="https://www.behance.net/nuruddin26"
                                target="_blank"
                                rel="noopener noreferrer"
                                variants={{
                                    hidden: { opacity: 0, y: 20, scale: 0.8 },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        scale: 1,
                                        transition: { type: "spring", stiffness: 100, damping: 20 }
                                    }
                                }}
                                className="aspect-square rounded-lg border border-dashed border-white/20 flex flex-col items-center justify-center text-gray-500 hover:text-sapphire hover:border-sapphire/50 transition-all cursor-pointer group"
                            >
                                <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">+</span>
                                <span className="text-xs font-medium">View More</span>
                            </motion.a>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default SocialMediaDesigns;
