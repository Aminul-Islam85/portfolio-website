import React from 'react';
import { FaLaptopCode, FaCloud, FaDatabase } from 'react-icons/fa';

const skills = [
    {
        icon: <FaLaptopCode size={40} />, // 💻 Full-Stack
        title: 'Full-Stack Development',
        items: [
            'JavaScript (ES6+)',
            'React.js (SPA, Hooks, JSX)',
            'Node.js & Express',
            'React Native (Mobile App)',
            'REST APIs & Axios',
            'Firebase Auth & Hosting',
            'Tailwind CSS & DaisyUI',
            'JWT & Role-Based Access',
            'Git & GitHub'
        ],
    },
    {
        icon: <FaCloud size={40} />,
        title: 'DevOps & Cloud',
        items: [
            'Docker & Docker Compose',
            'Azure Container Apps',
            'Azure Container Registry',
            'Azure User Access Management',
            'Azure Tenant Configuration',
            'Firebase Realtime Database',
            'GitHub Actions (CI/CD)',
            'AWS Cloud (Courses done in University)',
            'Vercel Deployment'
        ],
    },
    {
        icon: <FaDatabase size={40} />,
        title: 'Database & System Design',
        items: [
            'MongoDB',
            'PostgreSQL',
            'Mongoose ODM',
            'Schema Design (Multi-role)',
            'Prisma (lightly covered)',
            'Database Normalization',
            'Query Optimization',
            'Data Modeling',
            'Relational & NoSQL Patterns'
        ],
    },
];


export default function Skills() {
    return (
        <section className="py-10 bg-[#1a0933] text-base-content" id="skills">
            <div className="max-w-6xl mx-auto px-6">
                <h2 className="text-3xl font-bold mb-12 text-center">My Skills</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {skills.map((skill, index) => (
                        <div
                            key={index}
                            className="bg-base-100 p-6 rounded-lg shadow hover:shadow-xl transition text-base-content"
                        >
                            <div className="mb-4 text-primary">{skill.icon}</div>
                            <h3 className="text-xl font-semibold mb-4">{skill.title}</h3>
                            <ul className="space-y-2">
                                {skill.items.map((item, i) => (
                                    <li
                                        key={i}
                                        className="text-sm hover:text-primary transition"
                                    >
                                        » {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
