import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

function Navbar() {
    return (
        <nav className="bg-[#1a0933] text-white shadow-md px-6 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-2 text-xl font-bold">
                <img
                    src="/profile.jpg"
                    alt="Profile"
                    className="w-8 h-8 rounded-full object-cover"
                />
                <span>Md Aminul</span>
            </div>

            <div className="flex items-center space-x-4">
                <Link to="/" className="hover:underline hover:text-purple-300 transition">Home</Link>
                <Link to="/about" className="hover:underline hover:text-purple-300 transition">About</Link>
                <Link to="/contact" className="hover:underline hover:text-purple-300 transition">Contact</Link>
                <ThemeToggle />
            </div>
        </nav>
    );
}

export default Navbar;
