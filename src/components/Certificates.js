import React from 'react';

const certificates = [
    {
        title: 'Microsoft Office Specialist',
        issuer: 'Microsoft',
        date: 'May 25, 2023',
        image: 'https://i.imgur.com/gukYtlO.png',
        link: '#'
    },
    {
        title: 'UI/UX Design Masterclass',
        issuer: 'Institution Name',
        date: 'Date',
        image: 'https://placehold.co/400x250/E0E0E0/1A1A1A?text=Certificate+2',
        link: '#'
    },
    {
        title: 'JavaScript Algorithms and Data Structures',
        issuer: 'Institution Name',
        date: 'Date',
        image: 'https://placehold.co/400x250/E0E0E0/1A1A1A?text=Certificate+3',
        link: '#'
    }
];

const Certificates = () => {
    return (
        <section id="certificates" className="py-16 px-6 md:px-12 bg-gray-50 rounded-xl shadow-md mx-4 md:mx-auto mt-8 max-w-4xl">
            <div className="container mx-auto">
                <h2 className="text-4xl text-center mb-10 text-black">Certificates</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {certificates.map((cert) => (
                        <div key={cert.title} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300 text-center transform hover:scale-105">
                            <img src={cert.image} alt={cert.title} className="w-full h-48 object-cover mb-4" />
                            <h3 className="text-xl font-semibold text-black mb-2">{cert.title}</h3>
                            <p className="text-gray-700 text-sm text-justify-custom">Issued by {cert.issuer} on {cert.date}</p>
                            <a href={cert.link} className="text-black hover:text-gray-700 font-semibold inline-flex items-center mt-4">
                                View Credential
                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certificates;