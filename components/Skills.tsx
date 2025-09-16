import React from 'react';
import { SKILLS } from '../constants';
import NeomorphicCard from './NeomorphicCard';
import Section from './Section';

const Skills: React.FC = () => {
  return (
    <Section id="skills" title="Ma Stack Technique">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 md:gap-8">
        {SKILLS.map((skill, index) => (
          <NeomorphicCard 
            key={index} 
            className="flex flex-col items-center justify-center aspect-square group hover:-translate-y-2"
            padding="p-4"
          >
            <div className="w-12 h-12 mb-3 text-cyan-400 group-hover:text-emerald-400 transition-colors duration-300">
              {skill.icon}
            </div>
            <p className="font-semibold text-center text-slate-300 group-hover:text-white transition-colors duration-300">
              {skill.name}
            </p>
          </NeomorphicCard>
        ))}
      </div>
    </Section>
  );
};

export default Skills;