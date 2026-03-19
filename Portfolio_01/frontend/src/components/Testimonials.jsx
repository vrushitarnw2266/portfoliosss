import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Testimonials = ({ darkMode }) => {
    const testimonials = [
        {
            name: 'Alex Johnson',
            role: 'CEO, TechFlow',
            content: 'Vrushita is an exceptional developer. She handled our complex project with ease and delivered a high-quality product ahead of schedule.',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80'
        },
        {
            name: 'Sarah Smith',
            role: 'Project Manager, CreativeDev',
            content: 'I was impressed by her attention to detail and her ability to translate our design ideas into a functional, beautiful website.',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80'
        },
        {
            name: 'Michael Chen',
            role: 'Lead Developer, InnovateHub',
            content: 'A pleasure to work with. Her skills in React and Node.js are top-notch. She really knows how to build scalable applications.',
            image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80'
        }
    ];

    return (
        <section id="testimonials" className={`py-24 transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className={`text-3xl font-extrabold sm:text-4xl ${darkMode ? 'text-white' : 'text-gray-900'}`}
                    >
                        What People Say
                    </motion.h2>
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "80px" }}
                        viewport={{ once: true }}
                        className="h-1 bg-indigo-600 mx-auto mt-4 rounded-full"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`p-8 rounded-3xl border relative group transition-all ${darkMode ? 'bg-gray-900 border-gray-700 hover:border-indigo-500/50' : 'bg-gray-50 border-gray-100 hover:shadow-xl'}`}
                        >
                            <div className="absolute -top-4 -left-4 p-3 bg-indigo-600 rounded-2xl text-white shadow-lg z-10">
                                <Quote size={20} />
                            </div>

                            <p className={`italic mb-8 relative z-0 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                "{testimonial.content}"
                            </p>

                            <div className="flex items-center">
                                <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full border-2 border-indigo-500 mr-4" />
                                <div>
                                    <h4 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{testimonial.name}</h4>
                                    <p className="text-sm text-indigo-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
