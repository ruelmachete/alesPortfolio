import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-black text-white py-8 px-6 text-center rounded-t-xl">
            <div className="container mx-auto">
                <p>&copy; 2025 Alessandra Nicole C. Santiago. All rights reserved.</p>
                <div className="flex justify-center space-x-6 mt-4">
                    {/* Social Icons */}
                    {/* GitHub */}
                    <a href="#" className="text-gray-400 hover:text-white transition duration-300">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.83 9.504.471.085.68-.217.68-.485 0-.236-.011-1.036-.017-2.03-.278.049-.608.094-.961.094-.664 0-1.558-.288-2.09-1.05-.205-.37-.507-.95-.01-1.077.458-.112.753.117 1.057.426.471.777 1.157 1.029 2.148 1.029.096-.002.195-.003.294-.006.04-.158.125-.33.284-.523-1.06-.114-2.18-.518-2.18-2.31 0-.51.18-1.096.484-1.488-.048-.112-.204-.516.046-1.474 0 0 .394-.128 1.291.48C10.74 13.626 11.54 13.5 12 13.5s1.26.126 1.838.358c.897-.608 1.291-.48 1.291-.48.252.958.096 1.362.046 1.474.304.392.484.978.484 1.488 0 1.796-1.12 2.194-2.185 2.306.129.112.247.284.247.574 0 .416-.011.944-.017 1.954 0 .268.209.57.68.485C19.135 20.203 22 16.448 22 12.017 22 6.484 17.523 2 12 2Z" clipRule="evenodd" /></svg>
                    </a>
                    {/* Facebook */}
                    <a href="#" className="text-gray-400 hover:text-white transition duration-300">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.505 1.492-3.89 3.776-3.89 1.094 0 2.24.195 2.24.195v2.46h-1.26c-1.247 0-1.637.77-1.637 1.562V12h2.773l-.443 2.89h-2.33V22C18.343 21.128 22 16.991 22 12z" /></svg>
                    </a>
                    {/* LinkedIn */}
                    <a href="#" className="text-gray-400 hover:text-white transition duration-300">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 2h-17A.5.5 0 003 2.5v17A.5.5 0 003.5 20h17a.5.5 0 00.5-.5v-17A.5.5 0 0020.5 2zM8 19H5v-9h3v9zM6.5 8.25A1.75 1.75 0 118.25 6.5 1.75 1.75 0 016.5 8.25zM19 19h-3v-4.72c0-1.18-.44-1.92-1.54-1.92-1.24 0-1.94.84-1.94 1.92V19h-3v-9h3v1.36a3.52 3.52 0 013.2-1.88c2.14 0 2.8 1.33 2.8 3.96V19z" /></svg>
                    </a>
                    {/* X (Twitter) */}
                    <a href="#" className="text-gray-400 hover:text-white transition duration-300">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.711 11.24H14.53l-6.573-8.48-.328-.42V2.25zM4.324 21.75H.916l7.227-8.26L.426 2.25H8.03l5.503 7.09L19.504 21.75H18.244z" /></svg>
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;