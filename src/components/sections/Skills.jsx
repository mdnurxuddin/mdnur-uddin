import RevealOnScroll from '../ui/RevealOnScroll';
import { motion } from 'framer-motion';

const skills = [
    { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "JavaScript", "Framer Motion"] },
    { category: "Backend", items: ["Node.js", "Express", "Python", "MySQL", "MongoDB"] },
    { category: "Graphics Design", items: ["Adobe Photoshop", "Adobe Illustrator", "Figma", "UI/UX Design"] },
    { category: "Business", items: ["Project Management", "Digital Marketing", "SEO", "Client Communication"] }
];

const Skills = () => {
    return (
        <section className="py-24 px-6 md:px-12 relative overflow-hidden" id="skills">

            <div className="max-w-7xl mx-auto relative z-10">
                <RevealOnScroll>
                    <div className="text-center mb-16">
                        <h2 className="text-sm font-bold text-sapphire mb-2 tracking-[0.2em] uppercase">My Technical Level</h2>
                        <h3 className="text-4xl md:text-5xl font-bold text-white">Skills & Expertise</h3>
                    </div>
                </RevealOnScroll>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skills.map((skillGroup, index) => (
                        <RevealOnScroll key={index} delay={index * 0.1}>
                            <div
                                className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors duration-300 group hover:-translate-y-2 transform transition-transform"
                            >
                                <h4 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4 group-hover:border-sapphire/50 transition-colors">
                                    {skillGroup.category}
                                </h4>
                                <ul className="space-y-3">
                                    {skillGroup.items.map((item, idx) => (
                                        <li key={idx} className="flex items-center gap-3 text-gray-400 group-hover:text-gray-200 transition-colors">
                                            <span className="w-1.5 h-1.5 bg-sapphire rounded-full shadow-[0_0_10px_#0F52BA] group-hover:bg-cyan-400 transition-colors" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </RevealOnScroll>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
