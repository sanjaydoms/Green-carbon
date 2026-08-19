import React from 'react';

interface ShellProps {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'header' | 'footer' | 'main';
}

export function Shell({ children, className = '', as = 'div' }: ShellProps) {
  const Tag = as;
  return (
    <Tag className={`mx-auto w-full max-w-shell px-6 md:px-10 lg:px-16 ${className}`}>
      {children}
    </Tag>);

}