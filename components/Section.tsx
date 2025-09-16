
import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ id, title, children, className = '' }) => {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        <span className="text-cyan-400">&lt;</span>
        {title}
        <span className="text-cyan-400"> /&gt;</span>
      </h2>
      {children}
    </section>
  );
};

export default Section;
