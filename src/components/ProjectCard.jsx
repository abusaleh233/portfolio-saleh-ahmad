import React from 'react';

const projects = [
    {
        title: 'City-Service',
        description:
            'Community Cleanliness & Issue Reporting Portal.',
        tech: ['React', 'Tailwind', 'Node.js', 'MongoDB','Firebase'],
        live: 'https://6915c5f58277a212ef132be4--golden-pastelito-dc832e.netlify.app/',
        github: 'https://github.com/abusaleh233/city-service-client-side',
    },
    {
        title: 'City-Club Website',
        description:
            'PMembership & event management web application for local clubs.',
        tech: ['React', 'Tailwind', 'Node.js', 'MongoDB','Firebase'],
        live: 'https://zap-shifte.web.app/',
        github: 'https://github.com/abusaleh233/assignment-11',
    },
    {
        title: 'Game Platform',
        description:
            'A platform where users can join game download.',
        tech: ['React',"Tailwind", 'Firebase'],
        live: 'https://prismatic-madeleine-aba6bd.netlify.app/',
        github: 'https://github.com/programming-hero-web-course2/b12-a9-firesheild-abusaleh233',
    },
];

const ProjectCard = () => {
    return (
        <section className="w-full min-h-screen bg-slate-900 text-white py-20">
            <div className="max-w-6xl mx-auto px-6">

                {/* Section Title */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold">Projects</h2>
                    <p className="text-slate-400 mt-4">
                        Some of my recent work
                    </p>
                </div>

                {/* Project Grid */}
                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="bg-slate-800 rounded-xl p-6 flex flex-col
              hover:bg-slate-700 transition duration-300"
                        >
                            <h3 className="text-xl font-semibold mb-3">
                                {project.title}
                            </h3>

                            <p className="text-slate-400 text-sm mb-6">
                                {project.description}
                            </p>

                            {/* Tech Stack */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tech.map((item, i) => (
                                    <span
                                        key={i}
                                        className="text-xs px-3 py-1 rounded-full
                    bg-slate-700 text-slate-300"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>

                            {/* Buttons */}
                            <div className="mt-auto flex gap-4">
                                <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex-1 text-center py-2 rounded-lg
                  bg-blue-600 hover:bg-blue-700 transition"
                                >
                                    Live
                                </a>

                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex-1 text-center py-2 rounded-lg
                  border border-slate-600 hover:bg-slate-700 transition"
                                >
                                    Code
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectCard;
