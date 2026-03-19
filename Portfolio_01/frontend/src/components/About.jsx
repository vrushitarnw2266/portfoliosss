import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Layout, Database } from 'lucide-react';

const About = ({ darkMode }) => {
    const experiences = [
        {
            icon: <Layout className="text-indigo-500" size={24} />,
            title: "Frontend Development",
            description: "Crafting beautiful, responsive, and user-friendly interfaces with React and Tailwind CSS."
        },
        {
            icon: <Server className="text-purple-500" size={24} />,
            title: "Backend Development",
            description: "Building scalable server-side applications and APIs using Node.js and Express."
        },
        {
            icon: <Database className="text-blue-500" size={24} />,
            title: "Database Management",
            description: "Designing and managing efficient data structures with MongoDB and other databases."
        },
        {
            icon: <Code2 className="text-pink-500" size={24} />,
            title: "Full Stack Solutions",
            description: "Integrating frontend and backend to deliver complete, high-quality web products."
        }
    ];

    return (
        <section id="about" className={`py-24 transition-colors duration-300 overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className={`text-3xl font-extrabold sm:text-4xl ${darkMode ? 'text-white' : 'text-gray-900'}`}
                    >
                        About Me
                    </motion.h2>
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "80px" }}
                        viewport={{ once: true }}
                        className="h-1 bg-indigo-600 mx-auto mt-4 rounded-full"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            I am a passionate Full Stack Developer based in India.
                        </h3>
                        <p className={`text-lg leading-relaxed mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            My journey in web development started with a curiosity for how things work on the internet.
                            Now, I specialize in building robust applications that solve real-world problems.
                            I love learning new technologies and constantly improving my skills to stay ahead in this fast-paced industry.
                        </p>
                        <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            When I'm not coding, you can find me exploring new design trends, contributing to open-source projects,
                            or learning about the latest advancements in technology.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`p-6 rounded-2xl hover:shadow-xl transition-all border group ${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-indigo-50 border-indigo-100'}`}
                            >
                                <div className={`mb-4 w-12 h-12 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                                    {exp.icon}
                                </div>
                                <h4 className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{exp.title}</h4>
                                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm`}>{exp.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
