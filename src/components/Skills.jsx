import React from 'react';

const skills = [
    { name: 'HTML', level: 'Advanced' },
    { name: 'CSS', level: 'Advanced' },
    { name: 'Tailwind CSS', level: 'Advanced' },
    { name: 'JavaScript', level: 'Advanced' },
    { name: 'React', level: 'Advanced' },
    { name: 'Node.js', level: 'Intermediate' },
    { name: 'Express.js', level: 'Intermediate' },
    { name: 'MongoDB', level: 'Intermediate' },
    { name: 'Firebase', level: 'Intermediate' },
];

const Skills = () => {
    return (
        <section className="w-full min-h-screen bg-slate-900 text-white py-20">
            <div className="max-w-6xl mx-auto px-6">

                {/* Section Title */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold">My Skills</h2>
                    <p className="text-slate-400 mt-4">
                        Technologies I work with to build modern web applications
                    </p>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
                    {skills.map((skill, index) => (
                        <div
                            key={index}
                            className="bg-slate-800 rounded-xl p-6 text-center
              hover:bg-slate-700 transition duration-300"
                        >
                            <h3 className="text-lg font-semibold">{skill.name}</h3>
                            <p className="text-sm text-slate-400 mt-2">{skill.level}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
