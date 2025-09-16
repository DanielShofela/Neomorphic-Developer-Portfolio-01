import React from 'react';
import NeomorphicCard from './NeomorphicCard';
import CodeAnimation from './CodeAnimation';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center py-20">
      <div className="grid md:grid-cols-2 gap-16 items-center w-full">
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-100 leading-tight">
            Bonjour, je suis Alex.
            <br />
            Un <span className="text-cyan-400">Développeur Full-Stack</span>
          </h1>
          <p className="mt-6 text-lg text-slate-400">
            Je construis des applications web robustes, évolutives et esthétiques, de la conception au déploiement.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-block text-emerald-400 border-2 border-emerald-400 rounded-lg px-8 py-3 font-semibold
            shadow-[3px_3px_6px_#0b111e,-3px_-3px_6px_#131d36]
            hover:shadow-[inset_3px_3px_6px_#0b111e,inset_-3px_-3px_6px_#131d36]
            hover:text-emerald-300 transition-all duration-300"
          >
            Contactez-moi
          </a>
        </div>
        <div className="w-full">
          <NeomorphicCard>
            <CodeAnimation />
          </NeomorphicCard>
        </div>
      </div>
    </section>
  );
};

export default Hero;