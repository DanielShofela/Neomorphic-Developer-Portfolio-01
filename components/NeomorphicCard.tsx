
import React from 'react';

interface NeomorphicCardProps {
  children: React.ReactNode;
  className?: string;
  padding?: string;
  type?: 'raised' | 'pressed';
}

const NeomorphicCard: React.FC<NeomorphicCardProps> = ({ 
  children, 
  className = '', 
  padding = 'p-6', 
  type = 'raised' 
}) => {
  const baseClasses = 'rounded-2xl transition-all duration-300';
  const raisedClasses = 'bg-slate-900 shadow-[6px_6px_12px_#0b111e,-6px_-6px_12px_#131d36]';
  const pressedClasses = 'bg-slate-900 shadow-[inset_6px_6px_12px_#0b111e,inset_-6px_-6px_12px_#131d36]';

  const typeClasses = type === 'raised' ? raisedClasses : pressedClasses;

  return (
    <div className={`${baseClasses} ${typeClasses} ${padding} ${className}`}>
      {children}
    </div>
  );
};

export default NeomorphicCard;
