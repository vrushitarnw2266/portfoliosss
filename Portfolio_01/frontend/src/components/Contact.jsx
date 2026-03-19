import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone, CheckCircle2, AlertCircle } from 'lucide-react';

const Contact = ({ darkMode }) => {
    const formRef = useRef();
    const [status, setStatus] = useState(null); // 'sending', 'success', 'error'

    const sendEmail = async (e) => {
        e.preventDefault();
        setStatus('sending');

        const formData = {
            user_name: e.target.user_name.value,
            user_email: e.target.user_email.value,
            message: e.target.message.value
        };

        try {
            const response = await fetch('http://localhost:5000/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setStatus('success');
                e.target.reset();
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error('Error:', error);
            setStatus('error');
        }
    };

    return (
        <section id="contact" className={`py-24 transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className={`text-3xl font-extrabold sm:text-4xl ${darkMode ? 'text-white' : 'text-gray-900'}`}
                    >
                        Get In Touch
                    </motion.h2>
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "80px" }}
                        viewport={{ once: true }}
                        className="h-1 bg-indigo-600 mx-auto mt-4 rounded-full"
                    />
                    <p className={`mt-4 max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Have a project in mind or want to collaborate? Feel free to reach out. I'm always open to discussing new opportunities.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="flex items-start">
                            <div className={`flex-shrink-0 p-4 rounded-2xl text-indigo-500 ${darkMode ? 'bg-indigo-500/10' : 'bg-indigo-100'}`}>
                                <Mail size={24} />
                            </div>
                            <div className="ml-6">
                                <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Email</h3>
                                <p className={`mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>vrushita2366@gmail.com</p>
                                <p className="text-sm text-indigo-500 font-medium">Send me a message anytime!</p>
                            </div>
                        </div>

                        <div className="flex items-start">
                            <div className={`flex-shrink-0 p-4 rounded-2xl text-purple-500 ${darkMode ? 'bg-purple-500/10' : 'bg-purple-100'}`}>
                                <Phone size={24} />
                            </div>
                            <div className="ml-6">
                                <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Phone</h3>
                                <p className={`mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>+91 12345 67890</p>
                                <p className="text-sm text-purple-500 font-medium">Available Mon-Fri, 9am-6pm</p>
                            </div>
                        </div>

                        <div className="flex items-start">
                            <div className={`flex-shrink-0 p-4 rounded-2xl text-blue-500 ${darkMode ? 'bg-blue-500/10' : 'bg-blue-100'}`}>
                                <MapPin size={24} />
                            </div>
                            <div className="ml-6">
                                <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Location</h3>
                                <p className={`mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Ahmedabad, Gujarat, India</p>
                                <p className="text-sm text-blue-500 font-medium">Open to remote work worldwide</p>
                            </div>
                        </div>

                        {/* Visual Decoration */}
                        <div className="p-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl text-white shadow-xl">
                            <h4 className="text-xl font-bold mb-2 text-white">Let's create something amazing!</h4>
                            <p className="opacity-90">I'm excited to hear about your ideas and how I can help bring them to life.</p>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className={`p-8 rounded-3xl shadow-xl border transition-colors ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`}
                    >
                        <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
                            <div>
                                <label htmlFor="user_name" className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Full Name</label>
                                <input
                                    type="text"
                                    name="user_name"
                                    id="user_name"
                                    className={`block w-full px-4 py-3 rounded-xl border outline-none transition-all ${darkMode ? 'bg-gray-900 border-gray-700 text-white focus:border-indigo-500' : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-indigo-500'}`}
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="user_email" className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Email Address</label>
                                <input
                                    type="email"
                                    name="user_email"
                                    id="user_email"
                                    className={`block w-full px-4 py-3 rounded-xl border outline-none transition-all ${darkMode ? 'bg-gray-900 border-gray-700 text-white focus:border-indigo-500' : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-indigo-500'}`}
                                    placeholder="john@example.com"
                                    required
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Message</label>
                                <textarea
                                    name="message"
                                    id="message"
                                    rows="4"
                                    className={`block w-full px-4 py-3 rounded-xl border outline-none transition-all ${darkMode ? 'bg-gray-900 border-gray-700 text-white focus:border-indigo-500' : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-indigo-500'}`}
                                    placeholder="Tell me about your project..."
                                    required
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className={`w-full flex justify-center items-center px-6 py-4 border border-transparent text-base font-bold rounded-xl text-white transition-all shadow-lg ${status === 'sending' ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98]'}`}
                            >
                                {status === 'sending' ? 'Sending...' : (
                                    <>
                                        Send Message
                                        <Send className="ml-2" size={20} />
                                    </>
                                )}
                            </button>

                            {/* Status Messages */}
                            {status === 'success' && (
                                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex items-center p-4 rounded-xl border ${darkMode ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-green-50 text-green-600 border-green-100'}`}>
                                    <CheckCircle2 size={20} className="mr-2" />
                                    <span>Message sent successfully! I'll get back to you soon.</span>
                                </motion.div>
                            )}
                            {status === 'error' && (
                                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex items-center p-4 rounded-xl border ${darkMode ? 'bg-red-500/10 text-red-400 border-red-500/20' : 'bg-red-50 text-red-600 border-red-100'}`}>
                                    <AlertCircle size={20} className="mr-2" />
                                    <span>Oops! Something went wrong. Please try again or email me directly.</span>
                                </motion.div>
                            )}
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
