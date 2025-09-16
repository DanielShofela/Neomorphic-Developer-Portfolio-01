import React, { useState } from 'react';
import NeomorphicCard from './NeomorphicCard';
import Section from './Section';

const GithubIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M12,2A10,10,0,0,0,2,12C2,16.42,4.87,20.17,8.84,21.5C9.34,21.58,9.5,21.27,9.5,21C9.5,20.77,9.5,20.14,9.5,19.31C6.73,19.91,6.14,17.97,6.14,17.97C5.68,16.81,5.03,16.5,5.03,16.5C4.12,15.88,5.1,15.9,5.1,15.9C6.1,15.97,6.63,16.93,6.63,16.93C7.5,18.45,8.97,18,9.54,17.76C9.63,17.11,9.89,16.67,10.17,16.42C7.95,16.17,5.62,15.31,5.62,11.5C5.62,10.39,6,9.5,6.65,8.79C6.55,8.54,6.2,7.5,6.75,6.15C6.75,6.15,7.59,5.88,9.5,7.17C10.29,6.95,11.15,6.84,12,6.84C12.85,6.84,13.71,6.95,14.5,7.17C16.41,5.88,17.25,6.15,17.25,6.15C17.8,7.5,17.45,8.54,17.35,8.79C18,9.5,18.38,10.39,18.38,11.5C18.38,15.32,16.04,16.16,13.81,16.41C14.17,16.72,14.5,17.33,14.5,18.26C14.5,19.6,14.5,20.68,14.5,21C14.5,21.27,14.66,21.59,15.17,21.5C19.14,20.16,22,16.42,22,12A10,10,0,0,0,12,2Z" /></svg>
);

const LinkedinIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3H19M18.5,18.5V13.2A3.26,3.26 0 0,0 15.24,9.94C14.39,9.94 13.4,10.43 13,11.11V10.28H10V18.5H13V13.09C13,12.31 13.3,11.6 14.1,11.6A1.4,1.4 0 0,1 15.5,13V18.5H18.5M6.5,8.31C5.5,8.31 4.69,7.5 4.69,6.5A1.81,1.81 0 0,1 6.5,4.69C7.5,4.69 8.31,5.5 8.31,6.5A1.81,1.81 0 0,1 6.5,8.31M8,18.5H5V10H8V18.5Z" /></svg>
);


const NeomorphicInput: React.FC<React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> & { as?: 'input' | 'textarea' }> = ({ as = 'input', ...props }) => {
    const commonClasses = "w-full bg-slate-900 text-slate-300 placeholder-slate-500 p-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-shadow duration-300 shadow-[inset_4px_4px_8px_#0b111e,inset_-4px_-4px_8px_#131d36]";
    if (as === 'textarea') {
        return <textarea {...props} className={`${commonClasses} min-h-[150px]`} />;
    }
    return <input {...props} className={commonClasses} />;
};

const Contact: React.FC = () => {
    const [status, setStatus] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('Merci pour votre message !');
        // In a real app, you would handle form submission here
    };

    return (
        <Section id="contact" title="Contactez-moi">
            <NeomorphicCard className="max-w-3xl mx-auto" padding="p-8">
                <p className="text-center mb-8">
                    Vous avez un projet en tête ou vous voulez simplement dire bonjour ? N'hésitez pas à m'envoyer un message.
                </p>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <NeomorphicInput type="text" placeholder="Votre Nom" required />
                    <NeomorphicInput type="email" placeholder="Votre Email" required />
                    <NeomorphicInput as="textarea" placeholder="Votre Message" required />
                    <button type="submit" className="w-full text-emerald-400 border-2 border-emerald-400 rounded-lg px-8 py-4 font-semibold
                        shadow-[3px_3px_6px_#0b111e,-3px_-3px_6px_#131d36]
                        hover:shadow-[inset_3px_3px_6px_#0b111e,inset_-3px_-3px_6px_#131d36]
                        active:shadow-[inset_3px_3px_6px_#0b111e,inset_-3px_-3px_6px_#131d36]
                        hover:text-emerald-300 transition-all duration-300 text-lg">
                        Envoyer le Message
                    </button>
                </form>
                {status && <p className="text-center mt-6 text-emerald-400">{status}</p>}
                <div className="flex justify-center space-x-6 mt-10">
                    <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors duration-300"><GithubIcon className="w-8 h-8"/></a>
                    <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors duration-300"><LinkedinIcon className="w-8 h-8"/></a>
                </div>
            </NeomorphicCard>
        </Section>
    );
};

export default Contact;