import React from 'react';
import { FaGithub, FaLinkedin, FaFacebook, FaTwitter, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 px-6">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-gray-800 pb-12">
                
                {/* Brand Section */}
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-white">
                        Saleh <span className="text-blue-500">Ahmad</span>
                    </h2>
                    <p className="text-gray-400 max-w-sm">
                        Building modern, scalable, and user-centric web applications with passion and precision. Let's create something amazing together.
                    </p>
                    <div className="flex gap-4 pt-2">
                        <a href="https://github.com/abusaleh233" className="hover:text-blue-500 transition-colors text-xl"><FaGithub /></a>
                        <a href="https://www.linkedin.com/in/saleh-ahmad-8574443a2/" className="hover:text-blue-500 transition-colors text-xl"><FaLinkedin /></a>
                        <a href="https://www.facebook.com/share/17nqkSyQty/" className="hover:text-blue-500 transition-colors text-xl"><FaFacebook /></a>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="md:ml-auto">
                    <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        <li><a href="/" className="hover:text-blue-500 transition-colors">Home</a></li>
                        <li><a href="/about-us" className="hover:text-blue-500 transition-colors">About Me</a></li>
                        <li><a href="/projects" className="hover:text-blue-500 transition-colors">Projects</a></li>
                        <li><a href="/contacts" className="hover:text-blue-500 transition-colors">Contact</a></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div className="md:ml-auto">
                    <h3 className="text-lg font-semibold text-white mb-4">Contact Info</h3>
                    <ul className="space-y-3">
                        <li className="flex items-center gap-3">
                            <FaEnvelope className="text-blue-500" />
                            <span>abusaleh233@gmail.com</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <FaPhoneAlt className="text-blue-500" />
                            <span>+880 1940189750</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <FaMapMarkerAlt className="text-blue-500" />
                            <span>Dhaka, Bangladesh</span>
                        </li>
                    </ul>
                </div>

            </div>

            {/* Copyright Section */}
            <div className="text-center pt-8 text-sm text-gray-500">
                <p>&copy; {currentYear} Saleh Ahmad. All rights reserved.</p>
                <p className="mt-2">Built with ❤️ using React & Tailwind</p>
            </div>
        </footer>
    );
};

export default Footer;