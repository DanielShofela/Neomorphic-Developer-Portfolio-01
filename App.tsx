import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Terminal from './components/Terminal';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="bg-slate-900 text-slate-300 font-mono min-h-screen overflow-x-hidden">
      <Header />
      <main className="container mx-auto px-4 md:px-8 lg:px-16 xl:px-24">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Terminal />
        <Contact />
      </main>
      <footer className="text-center py-8 text-slate-500">
        <p>&copy; {new Date().getFullYear()} - Créé avec React & Tailwind CSS</p>
      </footer>
    </div>
  );
};

export default App;