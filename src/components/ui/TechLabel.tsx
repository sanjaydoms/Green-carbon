import React from 'react';

interface TechLabelProps {
  children: React.ReactNode;
  index?: string;
  tone?: 'dark' | 'light';
  className?: string;
}

export function TechLabel({ children, index, tone = 'dark', className = '' }: TechLabelProps) {
  const color = tone === 'dark' ? 'text-graphite' : 'text-bone/55';
  return (
    <p className={`font-mono text-[10px] uppercase tracking-label ${color} ${className}`}>
      {index && <span className="text-moss mr-3 tabular">{index}</span>}
      {children}
    </p>);

}