import React from 'react';

const Hero = ({ handleDownloadCV, portfolioShown }) => {
    return (
        <section id="hero" className="relative bg-gradient-to-br from-gray-900 to-black text-white py-20 px-6 md:px-12 rounded-b-xl shadow-lg flex items-center justify-center min-h-[calc(100vh-6rem)]">
            <div className="container mx-auto flex flex-col md:flex-row items-center justify-center space-y-12 md:space-y-0 md:space-x-20">
                <div className="flex-shrink-0 relative">
                    <img src="https://scontent.fmnl40-1.fna.fbcdn.net/v/t39.30808-6/486648409_9580214708710814_4965301623287601543_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=101&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeFXFJXEGeNqvlhcjn5M7KKx3717ryGXQqPfvXuvIZdCozCEir4sFyWpwLrtku02Iig8YSOPRV5kuwSifvwRO1Fq&_nc_ohc=Zp_AR8EFljIQ7kNvwFTNwoo&_nc_oc=AdnKXneD-tnx8j3T2Du03pEZ70ezLXIhoFI8QZlfyQAUGD-KUwes7Y7qR271wjtWKJ4&_nc_zt=23&_nc_ht=scontent.fmnl40-1.fna&_nc_gid=FB0JtMrmldul0YdkFbZjkg&oh=00_AfVZIyrsDIVGliHD6QXI_uU9trTOwByCgE_UlsL3lRjqEw&oe=68A79DE9" alt="Alessandra's Photo" className="w-64 h-64 object-cover rounded-full border-4 border-gray-400 shadow-xl" />
                </div>
                <div className="text-center md:text-left max-w-xl">
                    <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-2">Hey, I'm <span className="font-dancing-script">Alessandra</span></h1>
                    <p className="text-gray-300 text-2xl md:text-2xl font-semibold mb-6">An Aspiring Developer<span className="animate-pulse">|</span></p>
                    <p className="text-lg md:text-xl text-gray-400 mb-8 text-justify-custom">
                        Hi, I’m Alessandra, an aspiring web developer with a strong passion for technology and creativity. I enjoy learning new tools and exploring ways to design and build user-friendly websites. As I continue to grow my skills, I aim to create projects that combine functionality with clean, simple design.
                    </p>
                    <div className="flex justify-center md:justify-start space-x-6 mb-8">
                        {/* Social Media SVGs */}
                        {/* GitHub */}
                        <a href="#" className="text-white hover:text-gray-300 transition duration-300">
                            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.83 9.504.471.085.68-.217.68-.485 0-.236-.011-1.036-.017-2.03-.278.049-.608.094-.961.094-.664 0-1.558-.288-2.09-1.05-.205-.37-.507-.95-.01-1.077.458-.112.753.117 1.057.426.471.777 1.157 1.029 2.148 1.029.096-.002.195-.003.294-.006.04-.158.125-.33.284-.523-1.06-.114-2.18-.518-2.18-2.31 0-.51.18-1.096.484-1.488-.048-.112-.204-.516.046-1.474 0 0 .394-.128 1.291.48C10.74 13.626 11.54 13.5 12 13.5s1.26.126 1.838.358c.897-.608 1.291-.48 1.291-.48.252.958.096 1.362.046 1.474.304.392.484.978.484 1.488 0 1.796-1.12 2.194-2.185 2.306.129.112.247.284.247.574 0 .416-.011.944-.017 1.954 0 .268.209.57.68.485C19.135 20.203 22 16.448 22 12.017 22 6.484 17.523 2 12 2Z" clipRule="evenodd" /></svg>
                        </a>
                        {/* Facebook */}
                        <a href="#" className="text-white hover:text-gray-300 transition duration-300">
                            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.505 1.492-3.89 3.776-3.89 1.094 0 2.24.195 2.24.195v2.46h-1.26c-1.247 0-1.637.77-1.637 1.562V12h2.773l-.443 2.89h-2.33V22C18.343 21.128 22 16.991 22 12z" /></svg>
                        </a>
                        {/* LinkedIn */}
                        <a href="#" className="text-white hover:text-gray-300 transition duration-300">
                            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 2h-17A.5.5 0 003 2.5v17A.5.5 0 003.5 20h17a.5.5 0 00.5-.5v-17A.5.5 0 0020.5 2zM8 19H5v-9h3v9zM6.5 8.25A1.75 1.75 0 118.25 6.5 1.75 1.75 0 016.5 8.25zM19 19h-3v-4.72c0-1.18-.44-1.92-1.54-1.92-1.24 0-1.94.84-1.94 1.92V19h-3v-9h3v1.36a3.52 3.52 0 013.2-1.88c2.14 0 2.8 1.33 2.8 3.96V19z" /></svg>
                        </a>
                        {/* X (Twitter) */}
                        <a href="#" className="text-white hover:text-gray-300 transition duration-300">
                            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.711 11.24H14.53l-6.573-8.48-.328-.42V2.25zM4.324 21.75H.916l7.227-8.26L.426 2.25H8.03l5.503 7.09L19.504 21.75H18.244z" /></svg>
                        </a>
                    </div>
                    <button onClick={handleDownloadCV} className="inline-block bg-white text-black font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-200 transition duration-300 transform hover:scale-105">
                        {portfolioShown ? 'Hide Portfolio' : 'Download CV'}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;