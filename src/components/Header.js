import React, { useState } from 'react';

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="bg-white shadow-md py-4 px-6 md:px-12 fixed w-full z-10 top-0 rounded-b-lg">
            <nav className="container mx-auto flex justify-between items-center">
                <a href="#" className="font-dancing-script text-3xl font-bold text-black rounded-md p-2 hover:bg-gray-100 transition duration-300">Alessandra</a>
                <ul className="hidden md:flex space-x-8">
                    <li><a href="#about" className="text-gray-700 hover:text-black font-medium transition duration-300 rounded-md p-2 hover:bg-gray-100">About</a></li>
                    <li><a href="#skills" className="text-gray-700 hover:text-black font-medium transition duration-300 rounded-md p-2 hover:bg-gray-100">Skills</a></li>
                    <li><a href="#projects" className="text-gray-700 hover:text-black font-medium transition duration-300 rounded-md p-2 hover:bg-gray-100">Projects</a></li>
                    <li><a href="#certificates" className="text-gray-700 hover:text-black font-medium transition duration-300 rounded-md p-2 hover:bg-gray-100">Certificates</a></li>
                    <li><a href="#contact" className="text-gray-700 hover:text-black font-medium transition duration-300 rounded-md p-2 hover:bg-gray-100">Contact</a></li>
                </ul>
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-gray-700 hover:text-black focus:outline-none">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                </button>
            </nav>
            <div className={`md:hidden mt-4 ${isMobileMenuOpen ? '' : 'hidden'}`}>
                <ul className="flex flex-col space-y-2">
                    <li><a onClick={() => setIsMobileMenuOpen(false)} href="#about" className="block py-2 px-4 text-gray-700 hover:bg-gray-100 rounded-md">About</a></li>
                    <li><a onClick={() => setIsMobileMenuOpen(false)} href="#skills" className="block py-2 px-4 text-gray-700 hover:bg-gray-100 rounded-md">Skills</a></li>
                    <li><a onClick={() => setIsMobileMenuOpen(false)} href="#projects" className="block py-2 px-4 text-gray-700 hover:bg-gray-100 rounded-md">Projects</a></li>
                    <li><a onClick={() => setIsMobileMenuOpen(false)} href="#certificates" className="block py-2 px-4 text-gray-700 hover:bg-gray-100 rounded-md">Certificates</a></li>
                    <li><a onClick={() => setIsMobileMenuOpen(false)} href="#contact" className="block py-2 px-4 text-gray-700 hover:bg-gray-100 rounded-md">Contact</a></li>
                </ul>
            </div>
        </header>
    );
};

export default Header;