import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const Hero = ({ darkMode }) => {
    return (
        <section id="home" className={`min-h-screen flex items-center justify-center pt-16 transition-colors duration-300 ${darkMode ? 'bg-gray-900 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-gray-800 to-gray-900' : 'bg-gradient-to-b from-indigo-50 to-white'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">

                {/* Text Content */}
                <div className="md:w-1/2 space-y-6 text-center md:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-indigo-500 font-semibold tracking-wide uppercase">Full Stack Web Developer</h2>
                        <h1 className="mt-2 text-4xl font-extrabold sm:text-6xl">
                            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Vrushita Panchal</span>
                        </h1>
                        <p className={`mt-4 text-xl max-w-lg mx-auto md:mx-0 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            I build clean, professional, and high-performance web applications using modern technologies like React, Node.js, and Tailwind CSS.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
                    >
                        <a
                            href="#projects"
                            className="inline-flex items-center px-8 py-4 border border-transparent text-base font-bold rounded-full shadow-lg text-white bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-500/20 transition-all active:scale-95"
                        >
                            View My Work
                            <ArrowRight className="ml-2" size={20} />
                        </a>
                        <a
                            href="/resume.pdf"
                            className={`inline-flex items-center px-8 py-4 border text-base font-bold rounded-full transition-all active:scale-95 shadow-sm ${darkMode ? 'border-gray-700 bg-gray-800 text-gray-300 hover:bg-gray-700' : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'}`}
                            target="_blank"
                            download
                        >
                            Download Resume
                            <Download className="ml-2" size={20} />
                        </a>
                    </motion.div>
                </div>

                {/* Visual Element / Animated Shape */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="md:w-1/2 mt-12 md:mt-0 flex justify-center relative"
                >
                    <div className="relative w-64 h-64 sm:w-80 sm:h-80">
                        {/* Background animated circles */}
                        <motion.div
                            animate={{
                                rotate: 360,
                                scale: [1, 1.1, 1],
                            }}
                            transition={{
                                rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                                scale: { duration: 5, repeat: Infinity, ease: "easeInOut" }
                            }}
                            className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full blur-3xl opacity-20"
                        />

                        {/* Main content box */}
                        <div className={`relative z-10 w-full h-full rounded-3xl shadow-2xl flex items-center justify-center border transition-colors ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-indigo-100'} overflow-hidden`}>
                            <div className="text-center p-8">
                                <motion.div
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="text-8xl"
                                >
                                    👩‍💻
                                </motion.div>
                                <p className="mt-4 text-indigo-500 font-mono font-semibold uppercase tracking-widest text-xs">Innovation & Code</p>
                            </div>
                        </div>

                        {/* Floating Tech Emis */}
                        {['⚛️', '🚀', '🔥', '✨'].map((emoji, idx) => (
                            <motion.div
                                key={idx}
                                animate={{
                                    y: [0, idx % 2 === 0 ? -20 : 20, 0],
                                    x: [0, idx < 2 ? 10 : -10, 0]
                                }}
                                transition={{
                                    duration: 4 + idx,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                className={`absolute p-4 rounded-2xl shadow-lg border z-20 text-2xl ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} ${idx === 0 ? '-top-4 -right-4' : idx === 1 ? '-bottom-4 -left-4' : idx === 2 ? 'top-1/2 -left-8' : 'bottom-1/2 -right-8'}`}
                            >
                                {emoji}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
