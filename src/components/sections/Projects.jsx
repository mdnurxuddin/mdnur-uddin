import { motion } from 'framer-motion';
import RevealOnScroll from '../ui/RevealOnScroll';

// Import Project Images
import stratixImg from '../../assets/project1-stratix.png';
import innovateImg from '../../assets/project2-innovate.png';
import extremeImg from '../../assets/project3-extreme.png';
import safelineImg from '../../assets/project4-safeline.png';
import lightImg from '../../assets/project5-light.png';
import seoImg from '../../assets/project6-seo.png';

const ProjectCard = ({ title, description, tags, img, index }) => {
    return (
        <RevealOnScroll delay={index * 0.1}>
            <div className="group relative h-[350px] w-full perspective-1000 overflow-hidden rounded-2xl border border-white/10 hover:border-sapphire/50 transition-all duration-500">

                {/* Image Background */}
                <div className="absolute inset-0">
                    <img
                        src={img}
                        alt={title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
                </div>

                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    {/* Hover Glow */}
                    <div className="absolute inset-0 bg-sapphire/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Content */}
                    <div className="relative z-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-sapphire transition-colors drop-shadow-lg">{title}</h3>
                        <p className="text-gray-300 mb-4 line-clamp-3 group-hover:text-white transition-colors">
                            {description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-6">
                            {tags.map((tag) => (
                                <span key={tag} className="text-xs px-2 py-1 bg-sapphire/20 rounded border border-sapphire/30 text-cyan-200 backdrop-blur-sm">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Arrow Icon */}
                    <div className="absolute top-8 right-8 text-white/50 group-hover:text-sapphire transition-colors duration-300 transform group-hover:rotate-45 p-2 bg-black/50 rounded-full backdrop-blur-sm border border-white/10 group-hover:border-sapphire/50">
                        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </div>
                </div>
            </div>
        </RevealOnScroll>
    );
};

const Projects = () => {
    const projects = [
        {
            title: "Stratix - Digital Transformation",
            description: "A premium digital agency website featuring dark mode aesthetics, smooth animations, and a high-performance React front-end.",
            tags: ["React", "GSAP", "Tailwind"],
            img: stratixImg
        },
        {
            title: "Innovate Consulting",
            description: "Corporate consulting platform with a clean, modern interface, appointment scheduling, and client management system.",
            tags: ["Next.js", "PostgreSQL", "Framer Motion"],
            img: innovateImg
        },
        {
            title: "Extreme Sports Hub",
            description: "Dynamic landing page for adventure sports with immersive video backgrounds and interactive parallax scrolling.",
            tags: ["Vue.js", "Three.js", "WebGL"],
            img: extremeImg
        },
        {
            title: "SafeLine - Crime Reporting",
            description: "Secure anonymous crime reporting platform tailored for Bangladesh, featuring real-time tracking and encryption.",
            tags: ["MERN Stack", "Socket.io", "AES-256"],
            img: safelineImg
        },
        {
            title: "Light - Personal Portfolio",
            description: "Minimalist creative portfolio template featuring clean typography, responsive design, and elegant whitespace usage.",
            tags: ["React", "MinimalUI", "CSS"],
            img: lightImg
        },
        {
            title: "Innovate - SEO & Marketing",
            description: "A comprehensive digital marketing platform focused on SEO optimization and guaranteed sales growth.",
            tags: ["React", "Next.js", "Chart.js"],
            img: seoImg
        }
    ];

    return (
        <section className="py-24 px-6 md:px-12" id="works">
            <div className="max-w-7xl mx-auto">
                <RevealOnScroll>
                    <div
                        className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
                    >
                        <div>
                            <h2 className="text-sm font-bold text-sapphire mb-2 tracking-[0.2em] uppercase">Selected Works</h2>
                            <h3 className="text-4xl md:text-5xl font-bold text-white">Featured Projects</h3>
                        </div>
                        <button className="text-sm text-white border-b border-sapphire pb-1 hover:text-sapphire transition-colors">
                            View All Projects -&gt;
                        </button>
                    </div>
                </RevealOnScroll>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} {...project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
