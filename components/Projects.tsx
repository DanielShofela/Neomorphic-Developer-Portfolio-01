import React from 'react';
import { PROJECTS } from '../constants';
import ProjectCard from './ProjectCard';
import Section from './Section';

const Projects: React.FC = () => {
  return (
    <Section id="projects" title="Projets">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
};

export default Projects;