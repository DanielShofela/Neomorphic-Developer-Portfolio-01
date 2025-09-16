import React, { useState, useRef, useEffect } from 'react';
import NeomorphicCard from './NeomorphicCard';
import Section from './Section';
import { PROJECTS } from '../constants';
import { TerminalLine } from '../types';

const Terminal: React.FC = () => {
    const [lines, setLines] = useState<TerminalLine[]>([
        { type: 'output', content: 'Terminal Néomorphique v1.0' },
        { type: 'output', content: "Tapez `aide` pour voir les commandes disponibles." },
    ]);
    const [input, setInput] = useState('');
    const endOfTerminalRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        endOfTerminalRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [lines]);

    const handleCommand = (command: string) => {
        const newLines: TerminalLine[] = [...lines, { type: 'input', content: command }];
        const cmd = command.toLowerCase().trim();
        let output: string;

        switch (cmd) {
            case 'aide':
                output = 'Commandes disponibles:\n`aide` - Affiche ce message d\'aide.\n`projets` - Liste tous les projets.\n`a_propos` - Affiche une courte biographie.\n`contact` - Affiche les informations de contact.\n`clear` - Efface l\'écran du terminal.';
                break;
            case 'projets':
                output = 'Récupération des projets...\n' + PROJECTS.map(p => `- ${p.title}: ${p.description}`).join('\n');
                break;
            case 'a_propos':
                output = 'Je suis un Développeur Full-Stack passionné par la création de solutions élégantes et efficaces à des problèmes complexes.';
                break;
            case 'contact':
                output = 'Vous pouvez me joindre via le formulaire de contact ci-dessous ou sur les réseaux sociaux.';
                break;
            case 'clear':
                setLines([]);
                return;
            default:
                output = `Commande non trouvée : ${command}. Tapez 'aide' pour la liste des commandes.`;
        }

        setLines([...newLines, { type: 'output', content: output }]);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (input.trim()) {
                handleCommand(input);
            } else {
                 setLines([...lines, { type: 'input', content: '' }]);
            }
            setInput('');
        }
    };

    return (
        <Section id="terminal" title="Terminal Interactif">
            <NeomorphicCard type="pressed" padding="p-0" className="overflow-hidden">
                <div className="bg-slate-950/70 p-4 font-mono text-sm h-96 overflow-y-auto">
                    {lines.map((line, index) => (
                        <div key={index} className="whitespace-pre-wrap">
                            {line.type === 'input' && (
                                <div>
                                    <span className="text-cyan-400">utilisateur@portfolio</span>
                                    <span className="text-slate-100">:</span>
                                    <span className="text-emerald-400">~</span>
                                    <span className="text-slate-100">$ </span>
                                    {line.content}
                                </div>
                            )}
                            {line.type === 'output' && <div className="text-slate-300">{line.content}</div>}
                        </div>
                    ))}
                    <div ref={endOfTerminalRef} />
                </div>
                <div className="p-2 bg-slate-900 flex items-center">
                    <span className="text-cyan-400">utilisateur@portfolio</span>
                    <span className="text-slate-100">:</span>
                    <span className="text-emerald-400">~</span>
                    <span className="text-slate-100">$ </span>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="bg-transparent border-none text-slate-100 w-full focus:outline-none ml-2"
                        autoFocus
                    />
                </div>
            </NeomorphicCard>
        </Section>
    );
};

export default Terminal;