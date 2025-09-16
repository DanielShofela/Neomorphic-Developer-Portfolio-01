import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const navLinks = [
    { id: 'about', label: 'à propos' },
    { id: 'skills', label: 'compétences' },
    { id: 'projects', label: 'projets' },
    { id: 'terminal', label: 'terminal' },
    { id: 'contact', label: 'contact' }
  ];

  const NavLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} className="block md:inline-block px-4 py-2 text-slate-300 hover:text-cyan-400 transition-colors duration-300">
      {children}
    </a>
  );

  return (
    <header className="sticky top-0 z-50 py-4 px-4 md:px-8 bg-slate-900/80 backdrop-blur-sm">
      <div className="container mx-auto flex justify-between items-center">
        <a href="#" className="text-2xl font-bold">
          <span className="text-cyan-400">A</span>
          <span className="text-slate-100">D</span>
          <span className="text-emerald-400">.</span>
        </a>
        <nav className="hidden md:flex items-center space-x-2">
          {navLinks.map(link => (
            <NavLink key={link.id} href={`#${link.id}`}>{`// ${link.label}`}</NavLink>
          ))}
        </nav>
        <div className="md:hidden">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-md text-slate-300 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-cyan-400"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
                </svg>
            </button>
        </div>
      </div>
       {isOpen && (
        <div className="md:hidden mt-4">
          <nav className="flex flex-col items-center space-y-2">
            {navLinks.map(link => (
              <NavLink key={link.id} href={`#${link.id}`}>{`// ${link.label}`}</NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;