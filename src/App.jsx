import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Credentials } from './components/Credentials';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { ScrollToTop } from './components/ScrollToTop';
import { ParticleBackground } from './components/ParticleBackground';

export const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-dark-bg dark:text-slate-100 transition-colors duration-300 relative">
      {/* Loading Animation Intro */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader onFinish={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Interactive Antigravity Particle Canvas */}
      <ParticleBackground />
      
      <Navbar />
      <main className="flex-grow relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Credentials />
        <Services />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
      <ThemeSwitcher />
    </div>
  );
};

export default App;

