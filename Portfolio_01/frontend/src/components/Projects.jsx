import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = ({ darkMode }) => {
    const projects = [
        {
            title: 'E-Commerce Platform',
            description: 'A full-featured online store with cart functionality, user authentication, and payment integration.',
            tech: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
            image: 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
            github: 'https://github.com',
            demo: 'https://example.com'
        },
        {
            title: 'Real-time Chat App',
            description: 'A secure messaging application featuring real-time updates, room creation, and file sharing.',
            tech: ['React', 'Socket.io', 'Node.js', 'Express'],
            image: 'https://images.unsplash.com/photo-1611746435339-decaf429712c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
            github: 'https://github.com',
            demo: 'https://example.com'
        },
        {
            title: 'Portfolio Website',
            description: 'A professional and clean portfolio website built with React and Framer Motion for rich animations.',
            tech: ['React', 'Framer Motion', 'Tailwind CSS'],
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
            github: 'https://github.com',
            demo: 'https://example.com'
        }
    ];

    return (
        <section id="projects" className={`py-24 transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className={`text-3xl font-extrabold sm:text-4xl ${darkMode ? 'text-white' : 'text-gray-900'}`}
                    >
                        My Projects
                    </motion.h2>
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "80px" }}
                        viewport={{ once: true }}
                        className="h-1 bg-indigo-600 mx-auto mt-4 rounded-full"
                    />
                    <p className={`mt-4 max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        A selection of my recent work. Each project focuses on clean code and exceptional user experience.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`rounded-2xl overflow-hidden border transition-all group ${darkMode ? 'bg-gray-900 border-gray-700 hover:border-indigo-500/50 hover:shadow-indigo-500/10' : 'bg-gray-50 border-gray-100 hover:shadow-2xl'}`}
                        >
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-indigo-600/20 group-hover:bg-indigo-600/40 transition-colors" />
                            </div>

                            <div className="p-6">
                                <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{project.title}</h3>
                                <p className={`text-sm mb-4 line-clamp-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{project.description}</p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech.map((t, i) => (
                                        <span key={i} className={`px-2 py-1 text-xs font-semibold rounded-md border italic ${darkMode ? 'bg-gray-800 text-indigo-400 border-gray-700' : 'bg-white text-indigo-600 border-indigo-100'}`}>
                                            #{t}
                                        </span>
                                    ))}
                                </div>

                                <div className={`flex justify-between items-center pt-4 border-t ${darkMode ? 'border-gray-800' : 'border-gray-100'}`}>
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className={`flex items-center transition-colors font-medium ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-indigo-600'}`}>
                                        <Github size={18} className="mr-2" />
                                        Code
                                    </a>
                                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center text-indigo-500 hover:text-indigo-400 transition-colors font-bold">
                                        Live Demo
                                        <ExternalLink size={18} className="ml-2" />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
