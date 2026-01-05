import React from 'react';
import { FaGithub, FaLinkedin, FaFacebook, FaTwitter } from 'react-icons/fa'; // react-icons ব্যবহার করলে ভালো
import heroimage from '../assets/salehahmadweb.png';

const Hero = () => {
    return (
        <section className="min-h-[90vh] flex items-center bg-base-100 px-6 md:px-10 lg:px-16 py-10">
            <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-10">
                
                {/* Left Side: Text Content */}
                <div className="w-full lg:w-1/2 text-center lg:text-left space-y-6">
                    <div className="space-y-2">
                        <h3 className="text-xl md:text-2xl font-medium text-blue-600">Hello,</h3>
                        <h1 className="text-4xl md:text-6xl font-black text-gray-800 leading-tight">
                            I'm <span className="text-blue-600">Saleh Ahmad</span>
                        </h1>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-600">
                             Web Developer
                        </h2>
                    </div>

                    <p className="text-gray-500 text-lg max-w-lg mx-auto lg:mx-0">
                        I build high-quality, responsive, and user-friendly web applications. 
                        Let's turn your vision into reality with modern technologies.
                    </p>

                    {/* Resume Download Button */}
                    <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                        <a 
                            href="/saleh-resume.pdf" // আপনার আসল সিভির লিঙ্ক এখানে দিন
                            download 
                            className="btn btn-primary btn-lg rounded-full px-8 text-white shadow-lg hover:shadow-blue-200 border-none bg-blue-600"
                        >
                            Download Resume
                        </a>
                        <button className="btn btn-outline btn-lg rounded-full px-8 border-blue-600 text-blue-600 hover:bg-blue-600 hover:border-blue-600">
                            View Work
                        </button>
                    </div>

                    {/* Social Links Section */}
                    <div className="flex justify-center lg:justify-start gap-5 pt-6">
                        <a href="https://github.com/abusaleh233" target="_blank" className="text-2xl text-gray-600 hover:text-blue-600 transition-transform hover:-translate-y-1"><FaGithub /></a>
                        <a href="https://www.linkedin.com/in/saleh-ahmad-8574443a2/" target="_blank" className="text-2xl text-gray-600 hover:text-blue-600 transition-transform hover:-translate-y-1"><FaLinkedin /></a>
                        <a href="https://www.facebook.com/share/17nqkSyQty/" target="_blank" className="text-2xl text-gray-600 hover:text-blue-600 transition-transform hover:-translate-y-1"><FaFacebook /></a>
                    </div>
                </div>

                {/* Right Side: Image with Decoration */}
                <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                    <div className="relative">
                        {/* Background Decorative Circle */}
                        <div className="absolute -top-4 -left-4 w-64 h-64 md:w-80 md:h-80 bg-blue-100 rounded-full filter blur-3xl opacity-70 animate-pulse"></div>
                        
                        {/* Image Container */}
                        <div className="relative z-10 overflow-hidden rounded-2xl border-b-8 border-blue-300 shadow-2xl transition-transform hover:scale-[1.02] duration-500">
                            <img 
                                src={heroimage} 
                                alt="Saleh Ahmad" 
                                className="w-full max-w-[350px] md:max-w-[450px] h-80 md:h-[500px] object-cover bg-gray-50"
                            />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
