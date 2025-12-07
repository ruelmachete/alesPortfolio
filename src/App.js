import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './index.css';

const App = () => {
    const [portfolioShown, setPortfolioShown] = useState(false);

    const handleDownloadCV = () => {
        setPortfolioShown(prev => !prev);
        setTimeout(() => {
            const targetId = portfolioShown ? 'hero' : 'about';
            const element = document.getElementById(targetId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    };

    return (
        <div className="antialiased font-lato text-[#1A1A1A]">
            <Header />
            <main className="pt-24">
                <Hero handleDownloadCV={handleDownloadCV} portfolioShown={portfolioShown} />
                <div id="portfolioContent" className={portfolioShown ? '' : 'hidden'}>
                    <About />
                    <Skills />
                    <Projects />
                    <Certificates />
                    <Contact />
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default App;