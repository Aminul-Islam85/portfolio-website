import React from 'react';
import { Link } from 'react-router-dom';
import Skills from '../components/Skills';
import Projects from '../pages/Projects';

function Home() {
    return (
        <>
            {/* Hero Section */}
            <section className="bg-gradient-to-b from-[#1a0933] to-[#0e071a] text-white py-20 px-6 text-center">
                <div className="max-w-3xl mx-auto space-y-4">
                    <h1 className="text-5xl font-bold">Md Aminul Islam</h1>
                    <p className="text-lg text-gray-300">
                        Web Developer <span className="text-purple-400">|</span> DevOps Engineer <span className="text-purple-400">|</span> Cloud Enthusiast
                    </p>
                    <p className="text-lg text-gray-400">
                        <a
                            href="https://github.com/Aminul-Islam85"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline text-purple-400"
                        >
                            GitHub Profile
                        </a>{' '}
                        |{' '}
                        <a
                            href="https://www.linkedin.com/in/md-aminul-islam-26817794"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline text-purple-400"
                        >
                            LinkedIn
                        </a>
                    </p>
                    <div className="space-x-4 pt-2">
                        <Link to="/projects" className="bg-[#7b3fe4] hover:bg-[#925eff] text-white py-3 px-6 rounded-md font-semibold">
                            View Projects
                        </Link>
                        <a
                            href="/CV_Islam_Md Aminul.pdf"
                            className="border border-white text-white py-3 px-6 rounded-md font-semibold hover:bg-white hover:text-[#1a0933]"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Download CV
                        </a>
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <Skills />

            {/* Projects Section */}
            <Projects />
        </>
    );
}

export default Home;
