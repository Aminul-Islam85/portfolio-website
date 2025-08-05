import React from 'react';

const projects = [
    {
        title: 'Micro-task freelancing app',
        imageUrl: '/pic 1.png',
        link: 'https://miro-task.web.app',
    },
    {
        title: 'Car-Rental Application',
        imageUrl: 'pic 2.png',
        link: 'https://car-rental-2182a.web.app',
    },
    {
        title: 'Crowdcube Fund-Raising App',
        imageUrl: '/pic 3.png',
        link: 'https://crowdcube-f70c8.web.app',
    },
    {
        title: 'Donation Application',
        imageUrl: '/pic 4.png',
        link: 'https://donation-app-581b0.web.app',
    },
];

export default function Projects() {
    return (
        <section className="bg-[#1a0933] text-white py-16 px-6" id="projects">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">My Completed Projects</h2>
                <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {projects.map((project, index) => (
                        <div key={index} className="bg-[#1e103b] p-4 rounded-xl shadow-lg text-center hover:shadow-xl transition">
                            <img
                                src={project.imageUrl}
                                alt={project.title}
                                className="rounded mb-4 h-48 w-full object-cover hover:scale-105 transition duration-300"
                            />
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-lg font-semibold hover:underline text-purple-400 block"
                            >
                                {project.title}
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
