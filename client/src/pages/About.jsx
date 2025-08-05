import React from 'react';
import SkillBadge from '../components/SkillBadge';

function About() {
    return (
        <div className="min-h-screen bg-base-100 px-6 py-12">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold mb-6 text-center">About Me</h2>
                <p className="text-lg mb-4">
                    I'm Aminul Islam, a full-stack developer with experience in building modern web applications using React, Node.js, and MongoDB. I love DevOps and cloud integration.
                </p>
                <h3 className="text-xl font-semibold mt-8 mb-4">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                    <SkillBadge label="React" />
                    <SkillBadge label="Node.js" />
                    <SkillBadge label="MongoDB" />
                    <SkillBadge label="Express" />
                    <SkillBadge label="Tailwind CSS" />
                    <SkillBadge label="DaisyUI" />
                    <SkillBadge label="Vercel" />
                    <SkillBadge label="Firebase" />
                </div>
            </div>
        </div>
    );
}

export default About;
