import React from 'react';
import aboutimage from '../assets/aboutimage.png'
const About = () => {
    return (
        <section className="py-16 px-6 bg-gray-50 dark:bg-gray-900" id="about">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
                
                {/* Image Section */}
                <div className="w-full md:w-1/2 flex justify-center">
                    <div className="relative w-64 h-64 lg:w-80 lg:h-80">
                        <img 
                            src={aboutimage} 
                            alt="Profile" 
                            className="rounded-2xl shadow-2xl object-cover w-full h-full border-4 border-white dark:border-gray-800"
                        />
                        <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white p-4 rounded-lg hidden lg:block">
                            <p className="text-2xl font-bold">1+</p>
                            <p className="text-sm">Years Experience</p>
                        </div>
                    </div>
                </div>

                {/* Text Content */}
                <div className="w-full md:w-1/2">
                    <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
                        About <span className="text-blue-600">Me</span>
                    </h2>
                    <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-300 mb-4">
                        Professional MERN Stack Developer
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                        Hello! I'm a passionate developer who loves turning complex problems into simple, beautiful, and intuitive designs. 
                        My goal is to build applications that are functional and user-friendly. I'm always curious to learn new technologies 
                        and keep up with the latest industry trends.
                    </p>

                    {/* Personal Info Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                        <div>
                            <p className="text-gray-500"><span className="font-bold text-gray-800 dark:text-white">Name:</span> Saleh Ahmad</p>
                            <p className="text-gray-500"><span className="font-bold text-gray-800 dark:text-white">Email:</span> abusaleh233@gmail.com</p>
                        </div>
                        <div>
                            <p className="text-gray-500"><span className="font-bold text-gray-800 dark:text-white">Location:</span> Dhaka, Bangladesh</p>
                            <p className="text-gray-500"><span className="font-bold text-gray-800 dark:text-white">Availability:</span> Full-time</p>
                        </div>
                    </div>

                    
                </div>
            </div>
        </section>
    );
};

export default About;