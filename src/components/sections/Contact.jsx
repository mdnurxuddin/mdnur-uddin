import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section className="py-32 px-6 md:px-12 relative overflow-hidden" id="contact">
            {/* Ambient Light */}
            <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-sapphire/10 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 -left-20 w-96 h-96 bg-sapphire/20 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-4xl mx-auto relative z-10 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight"
                >
                    Let’s build something <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sapphire">creative & impactful</span> together.
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto"
                >
                    I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="w-full max-w-[600px] mx-auto bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 text-center backdrop-blur-sm hover:border-sapphire/50 transition-all duration-500"
                >
                    <h3 className="text-2xl font-bold text-white mb-6">Connect on LinkedIn</h3>
                    <p className="text-gray-400 mb-8">
                        The best way to reach me is through LinkedIn. Let's connect and discuss how we can work together.
                    </p>
                    <a
                        href="https://www.linkedin.com/in/mdnuruddin04/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-10 py-4 bg-sapphire text-white font-bold tracking-widest uppercase rounded-lg hover:bg-sapphire/90 hover:shadow-[0_0_20px_rgba(15,82,186,0.5)] hover:-translate-y-1 transition-all duration-300"
                    >
                        Send Message
                    </a>
                </motion.div>

                <div className="mt-16 flex justify-center gap-8">
                    <a
                        href="https://github.com/mdnurxuddin"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-white transition-colors text-sm uppercase tracking-wider"
                    >
                        GitHub
                    </a>
                    <a
                        href="https://www.linkedin.com/in/mdnuruddin04/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-white transition-colors text-sm uppercase tracking-wider"
                    >
                        LinkedIn
                    </a>
                    <a
                        href="https://www.facebook.com/mdnurxuddin"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-white transition-colors text-sm uppercase tracking-wider"
                    >
                        Facebook
                    </a>
                </div>

                <p className="mt-12 text-gray-600 text-sm">
                    © 2024 Md Nur Uddin. All rights reserved.
                </p>
            </div>
        </section>
    );
};

export default Contact;
