import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';

const Home = () => {
    return (
        <div>
            <Hero />
            <About />
            <Skills />
            <ProjectCard />
            <Contact />
            
        </div>
    );
};

export default Home;