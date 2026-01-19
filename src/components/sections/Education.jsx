import { motion } from 'framer-motion';

const TimelineItem = ({ year, title, institution, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className={`relative flex items-center justify-between md:justify-normal w-full mb-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
        >
            {/* Center Line Dot */}
            <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-sapphire border-[3px] border-navy-900 transform -translate-x-1/2 z-10 shadow-[0_0_10px_#0F52BA]"></div>

            {/* Content */}
            <div className="w-full md:w-5/12 ml-12 md:ml-0 md:px-8">
                <div className={`p-6 bg-white/5 backdrop-blur border border-white/10 rounded-xl hover:bg-white/10 transition-colors ${index % 2 === 0 ? 'md:text-right' : 'text-left'}`}>
                    <span className="text-sapphire font-mono text-sm tracking-wider">{year}</span>
                    <h3 className="text-xl font-bold text-white mt-1">{title}</h3>
                    <p className="text-gray-400 mt-2 text-sm">{institution}</p>
                </div>
            </div>

            <div className="hidden md:block w-5/12" /> {/* Spacer */}
        </motion.div>
    );
}

const Education = () => {
    const educationData = [
        {
            year: '2024 – Present',
            title: 'B.Sc. in Computer Science',
            institution: 'Bangladesh University of Business & Technology'
        },
        {
            year: '2022 – 2023',
            title: 'Higher Secondary Certificate (HSC)',
            institution: 'Dhaka Commerce College'
        },
        {
            year: '2011 – 2021',
            title: 'Secondary School Certificate (SSC)',
            institution: 'Mirpur Bangla High School & College'
        }
    ];

    return (
        <section className="py-24 px-6 md:px-12 relative" id="education">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-sm font-bold text-sapphire mb-2 tracking-[0.2em] uppercase">My Journey</h2>
                    <h3 className="text-4xl md:text-5xl font-bold text-white">Education Timeline</h3>
                </motion.div>

                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-sapphire via-purple-500 to-transparent transform -translate-x-1/2 opacity-30"></div>

                    {educationData.map((edu, index) => (
                        <TimelineItem key={index} {...edu} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
