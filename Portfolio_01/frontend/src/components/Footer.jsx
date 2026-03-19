import React from 'react';
import { Github, Linkedin, Twitter, Heart } from 'lucide-react';

const Footer = ({ darkMode }) => {
    return (
        <footer className={`transition-colors duration-300 border-t py-12 ${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="text-center md:text-left mb-6 md:mb-0">
                        <a href="#home" className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            VP.
                        </a>
                        <p className={`mt-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            Full Stack Web Developer crafting high-quality web solutions.
                        </p>
                    </div>

                    <div className="flex space-x-6">
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={`transition-colors ${darkMode ? 'text-gray-500 hover:text-white' : 'text-gray-400 hover:text-gray-900'}`}>
                            <Github size={24} />
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={`transition-colors ${darkMode ? 'text-gray-500 hover:text-white' : 'text-gray-400 hover:text-gray-900'}`}>
                            <Linkedin size={24} />
                        </a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={`transition-colors ${darkMode ? 'text-gray-500 hover:text-white' : 'text-gray-400 hover:text-gray-900'}`}>
                            <Twitter size={24} />
                        </a>
                    </div>
                </div>

                <div className={`mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center text-sm ${darkMode ? 'border-gray-800 text-gray-500' : 'border-gray-100 text-gray-500'}`}>
                    <p>© {new Date().getFullYear()} Vrushita Panchal. All rights reserved.</p>
                    <p className="mt-4 md:mt-0 flex items-center">
                        Made with <Heart size={16} className="mx-1 text-red-500 fill-red-500" /> by Vrushita
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
