import React from 'react';

const About = () => {
    return (
        <section id="about" className="py-16 px-6 md:px-12 bg-white rounded-xl shadow-md mx-4 md:mx-auto mt-8 max-w-4xl">
            <div className="container mx-auto">
                <h2 className="text-4xl text-center mb-10 text-black">About Me</h2>
                <div className="prose max-w-none text-gray-700 leading-relaxed text-lg text-justify-custom">
                    <p className="mb-4">
                        Hello! My name is Alessandra Nicole C. Santiago, a 20-year-old aspiring web developer from Bulacan. I am currently a 4th-year student at La Consolacion University Philippines, pursuing my passion for technology and web development. I enjoy creating user-friendly websites, designing engaging digital experiences, and continuously learning new skills to grow in the tech industry.
                    </p>
                    <p className="mb-4">
                        I specialize in UI/UX design and front-end development, focusing on creating clean, engaging, and user-friendly interfaces. I have experience with HTML, CSS, JavaScript, and design tools such as Figma. My goal is to design impactful and visually appealing applications that provide users with a seamless digital experience.
                    </p>
                    <p>
                        Outside of coding, I enjoy watching movies and series, cooking, and reading. I believe that having a balanced life fuels creativity and inspires fresh ideas in my work.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;