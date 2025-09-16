import React from 'react';
import NeomorphicCard from './NeomorphicCard';
import Section from './Section';

const About: React.FC = () => {
  return (
    <Section id="about" title="À Propos de Moi">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/3">
          <NeomorphicCard className="aspect-square flex items-center justify-center">
            <img 
              src="https://picsum.photos/seed/profile/400/400" 
              alt="Alexandre Dubois" 
              className="w-full h-full object-cover rounded-2xl"
            />
          </NeomorphicCard>
        </div>
        <div className="w-full md:w-2/3">
          <NeomorphicCard padding="p-8">
            <p className="text-lg leading-relaxed mb-4">
              Bonjour ! Je suis un Développeur Full-Stack passionné, j'aime créer des applications web intuitives, dynamiques et performantes. Mon parcours dans la tech a commencé par une curiosité pour le fonctionnement des choses, et a évolué vers une carrière où je peux les construire.
            </p>
            <p className="text-lg leading-relaxed">
              Je me spécialise dans l'écosystème JavaScript, en particulier la stack MERN, mais je suis toujours désireux d'apprendre de nouvelles technologies et frameworks. De l'architecture d'une base de données à la conception d'une interface utilisateur parfaite au pixel près, j'apprécie chaque aspect du processus de développement.
            </p>
          </NeomorphicCard>
        </div>
      </div>
    </Section>
  );
};

export default About;