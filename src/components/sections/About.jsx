import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

import RevealOnScroll from '../ui/RevealOnScroll';
import aboutImg from '../../assets/about.jpg';

const About = () => {
    return (
        <section className="relative py-24 px-6 md:px-12 overflow-hidden" id="about">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-sapphire/5 blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

                {/* Image / Visual Side */}
                <div className="w-full md:w-1/2 relative group flex justify-center">
                    <RevealOnScroll>
                        <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm p-4 max-w-[450px] mx-auto">
                            <div className="absolute inset-0 bg-gradient-to-br from-sapphire/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <img
                                src={aboutImg}
                                alt="Md Nur Uddin"
                                className="rounded-xl w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                            />
                        </div>
                    </RevealOnScroll>

                    {/* Decorative Elements */}
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-sapphire/30 rounded-full blur-[80px]" />
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-cyan-400/20 rounded-full blur-[80px]" />
                </div>

                {/* Text Content Side */}
                <div className="w-full md:w-1/2">
                    <RevealOnScroll delay={0.2}>
                        <h2 className="text-sm font-bold text-sapphire mb-2 tracking-[0.2em] uppercase">Who I Am</h2>
                    </RevealOnScroll>

                    <RevealOnScroll delay={0.4}>
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                            Passionate about <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sapphire">Web Development & Design</span>
                        </h3>
                    </RevealOnScroll>

                    <RevealOnScroll delay={0.6}>
                        <div className="space-y-4 text-gray-400 text-lg leading-relaxed mb-8">
                            <p>
                                I am a dedicated developer focused on building visually stunning and highly functional web applications.
                                My journey is driven by a love for clean code, modern aesthetics, and creating user experiences that leave a lasting impression.
                            </p>
                            <p>
                                Always exploring new technologies and pushing the boundaries of what's possible on the web.
                            </p>
                        </div>
                    </RevealOnScroll>

                    <RevealOnScroll delay={0.8}>
                        {/* Stats / Counters */}
                        <div className="flex gap-6 border-t border-white/10 pt-8">
                            <div>
                                <h4 className="text-3xl font-bold text-white mb-1">11+</h4>
                                <p className="text-xs text-sapphire uppercase tracking-wider">Projects</p>
                            </div>
                            <div>
                                <h4 className="text-3xl font-bold text-white mb-1">3+</h4>
                                <p className="text-xs text-sapphire uppercase tracking-wider">Years Exp.</p>
                            </div>
                        </div>
                    </RevealOnScroll>
                </div>
            </div>
        </section>
    );
};

export default About;
