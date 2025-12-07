import React from 'react';

const projects = [
    {
        title: 'My Hotel System',
        description: 'My Hotel System. This is my first ever system, made in NetBeans.',
        image: 'https://i.imgur.com/lbCjIow.png',
        tags: ['Netbeans', 'Java'],
        link: '#'
    },
    {
        title: 'Bulacan Website',
        description: 'This website is intended for tourists who want to visit Bulacan.',
        image: 'https://i.imgur.com/QZ3NSie.png',
        tags: ['Visual Code', 'HTML, CSS'],
        link: '#'
    },
    {
        title: 'Godot Game Project',
        description: 'A simple and unique Godot Game.',
        image: 'https://godotengine.org/assets/share-image.webp',
        tags: ['Godot', 'Python'],
        link: '#'
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-16 px-6 md:px-12 bg-white rounded-xl shadow-md mx-4 md:mx-auto mt-8 max-w-4xl">
            <div className="container mx-auto">
                <h2 className="text-4xl text-center mb-10 text-black">My Projects</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <div key={project.title} className="bg-gray-50 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition duration-300 transform hover:scale-105">
                            <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-2 text-black">{project.title}</h3>
                                <p className="text-gray-700 text-sm mb-4 text-justify-custom">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="bg-black text-white text-xs font-semibold px-2.5 py-0.5 rounded-full">{tag}</span>
                                    ))}
                                </div>
                                <a href={project.link} className="text-black hover:text-gray-700 font-semibold inline-flex items-center">
                                    View Project
                                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;