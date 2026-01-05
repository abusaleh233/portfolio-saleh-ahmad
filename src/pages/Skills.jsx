import React from 'react';

const skills = {
    frontend: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'React'],
    backend: ['Node.js', 'Express.js'],
    database: ['MongoDB', 'Firebase'],
};

const Skills = () => {
    return (
        <section className="w-full min-h-screen bg-slate-900 text-white py-20">
            <div className="max-w-6xl mx-auto px-6">

                {/* Page Title */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold">Skills</h1>
                    <p className="text-slate-400 mt-4">
                        Technologies and tools I use to build modern web applications
                    </p>
                </div>

                {/* Skills Categories */}
                <div className="grid md:grid-cols-3 gap-10">

                    {/* Frontend */}
                    <div className="bg-slate-800 rounded-xl p-8 hover:bg-slate-700 transition">
                        <h2 className="text-2xl font-semibold mb-6 text-blue-400">
                            Frontend
                        </h2>
                        <ul className="space-y-3">
                            {skills.frontend.map((skill, index) => (
                                <li
                                    key={index}
                                    className="bg-slate-700 px-4 py-2 rounded-lg text-sm"
                                >
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Backend */}
                    <div className="bg-slate-800 rounded-xl p-8 hover:bg-slate-700 transition">
                        <h2 className="text-2xl font-semibold mb-6 text-green-400">
                            Backend
                        </h2>
                        <ul className="space-y-3">
                            {skills.backend.map((skill, index) => (
                                <li
                                    key={index}
                                    className="bg-slate-700 px-4 py-2 rounded-lg text-sm"
                                >
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Database */}
                    <div className="bg-slate-800 rounded-xl p-8 hover:bg-slate-700 transition">
                        <h2 className="text-2xl font-semibold mb-6 text-purple-400">
                            Database & Services
                        </h2>
                        <ul className="space-y-3">
                            {skills.database.map((skill, index) => (
                                <li
                                    key={index}
                                    className="bg-slate-700 px-4 py-2 rounded-lg text-sm"
                                >
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Skills;
