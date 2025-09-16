import React from 'react';
import { Project, Skill } from './types';

// FIX: Replaced JSX with React.createElement to be valid in a .ts file.
const JSIcon: React.FC = () => React.createElement('svg', {
    xmlns: "http://www.w3.org/2000/svg",
    className: "h-10 w-10 text-yellow-400",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  },
  React.createElement('path', {
    d: "M0 0h24v24H0V0z",
    fill: "none"
  }),
  React.createElement('path', {
    d: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-1-5h-2v-2h2v2zm-2-4h2V7h-2v4zm4 4h2v-2h-2v2zm2-4h-2V7h2v4z"
  })
); // Placeholder

// FIX: Replaced JSX component usage with React.createElement to be valid in a .ts file.
const jsIconElement = React.createElement(JSIcon);

export const SKILLS: Skill[] = [
  { name: 'React', icon: jsIconElement },
  { name: 'TypeScript', icon: jsIconElement },
  { name: 'Node.js', icon: jsIconElement },
  { name: 'Python', icon: jsIconElement },
  { name: 'Docker', icon: jsIconElement },
  { name: 'AWS', icon: jsIconElement },
  { name: 'PostgreSQL', icon: jsIconElement },
  { name: 'Tailwind CSS', icon: jsIconElement },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Projet Alpha',
    description: 'Un tableau de bord de visualisation de données de pointe créé avec React, D3 et un backend Node.js.',
    tags: ['React', 'Node.js', 'D3.js', 'PostgreSQL'],
    imageUrl: 'https://picsum.photos/seed/alpha/600/400',
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 2,
    title: 'Projet Beta',
    description: 'Une plateforme e-commerce avec un moteur de recommandation personnalisé basé sur Python et le machine learning.',
    tags: ['Python', 'Flask', 'React', 'Stripe API'],
    imageUrl: 'https://picsum.photos/seed/beta/600/400',
    repoUrl: '#',
  },
  {
    id: 3,
    title: 'Projet Gamma',
    description: 'Une application de microservices sans serveur déployée sur AWS Lambda pour le traitement des données en temps réel.',
    tags: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'Serverless'],
    imageUrl: 'https://picsum.photos/seed/gamma/600/400',
    liveUrl: '#',
    repoUrl: '#',
  },
];

export const CODE_TO_TYPE = [
    "const developpeur = {",
    "  nom: 'Alexandre Dubois',",
    "  poste: 'Développeur Full-Stack',",
    "  competences: ['React', 'Node.js', 'Python', 'Cloud'],",
    "  contact: {",
    "    email: 'alex.dubois@email.com',",
    "    siteWeb: 'alexd.dev'",
    "  }",
    "};",
    "",
    "console.log(`Chargement du portfolio pour ${developpeur.nom}...`);"
];