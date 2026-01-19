import RevealOnScroll from '../ui/RevealOnScroll';
import stratixLogo from '../../assets/stratix-logo-new.png';

const Agency = () => {
    const services = [
        "Web Development",
        "UI/UX Design",
        "Commercial Design",
        "Digital Marketing",
        "Social Media Management"
    ];

    return (
        <section className="py-24 relative overflow-hidden" id="agency">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-navy-900 to-sapphire/10 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">

                    {/* Content Section */}
                    <div
                        className="w-full md:w-1/2"
                    >
                        <RevealOnScroll>
                            <h2 className="text-sm font-bold text-sapphire mb-2 tracking-[0.2em] uppercase">My Agency</h2>
                        </RevealOnScroll>
                        <RevealOnScroll delay={0.1}>
                            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Founder of Stratix</h3>
                        </RevealOnScroll>

                        <RevealOnScroll delay={0.2}>
                            <p className="text-gray-300 text-lg leading-relaxed mb-8">
                                We craft exceptional digital experiences that elevate brands and drive meaningful connections with your audience.
                                At <span className="text-sapphire font-bold">Stratix</span>, we merge creativity with technology to build scalable solutions.
                            </p>
                        </RevealOnScroll>

                        <RevealOnScroll delay={0.3}>
                            <div className="flex flex-wrap gap-3 mb-10">
                                {services.map((service, index) => (
                                    <span key={index} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:border-sapphire/50 transition-colors cursor-default">
                                        {service}
                                    </span>
                                ))}
                            </div>
                        </RevealOnScroll>

                        <RevealOnScroll delay={0.4}>
                            <a
                                href="https://stratix24.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-navy-900 font-bold tracking-widest uppercase rounded hover:bg-gray-200 transition-all duration-300"
                            >
                                Visit Agency
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                                </svg>
                            </a>
                        </RevealOnScroll>
                    </div>

                    {/* Logo/Visual Section */}
                    <div
                        className="w-full md:w-1/2 flex justify-center"
                    >
                        <RevealOnScroll delay={0.5}>
                            <div className="relative w-full max-w-md aspect-square flex items-center justify-center p-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl group hovered:border-sapphire/30 transition-all duration-500">
                                {/* Decorative Glow */}
                                <div className="absolute inset-0 bg-sapphire/20 blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity duration-500" />

                                <img
                                    src={stratixLogo}
                                    alt="Stratix Agency Logo"
                                    className="relative z-10 w-3/4 h-auto object-contain drop-shadow-2xl"
                                />
                            </div>
                        </RevealOnScroll>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Agency;
