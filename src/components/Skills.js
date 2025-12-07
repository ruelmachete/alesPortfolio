import React from 'react';

const skills = [
    { name: 'NetBeans', logo: 'https://www.logo.wine/a/logo/NetBeans/NetBeans-Logo.wine.svg' },
    { name: 'Visual Studio Code', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Visual_Studio_Code_1.35_icon.svg/1200px-Visual_Studio_Code_1.35_icon.svg.png' },
    { name: 'Canva', logo: 'https://oit.caes.uga.edu/files/2023/03/avnac.jpg' },
    { name: 'Figma', logo: 'https://cdn.sanity.io/images/599r6htc/regionalized/5094051dac77593d0f0978bdcbabaf79e5bb855c-1080x1080.png?w=540&h=540&q=75&fit=max&auto=format' },
    { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Microsoft_Office_Excel_%282019%E2%80%93present%29.svg/1200px-Microsoft_Office_Excel_%282019%E2%80%93present%29.svg.png' },
    { name: 'Flutter', logo: 'https://docs.flutterflow.io/logos/logoMark_outlinePrimary_transparent.svg' }
];

const Skills = () => {
    return (
        <section id="skills" className="py-16 px-6 md:px-12 bg-gray-50 rounded-xl shadow-md mx-4 md:mx-auto mt-8 max-w-4xl">
            <div className="container mx-auto">
                <h2 className="text-4xl text-center mb-10 text-black">Tools and Systems</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {skills.map((skill) => (
                        <div key={skill.name} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300 text-center transform hover:scale-105">
                            <img src={skill.logo} alt={`${skill.name} Logo`} className="mx-auto mb-4 h-16 object-contain" />
                            <h3 className="text-xl font-medium text-black">{skill.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;