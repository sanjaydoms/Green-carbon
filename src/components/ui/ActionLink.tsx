import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';

interface ActionLinkProps {
  to: string;
  children: React.ReactNode;
  tone?: 'dark' | 'light';
  variant?: 'text' | 'solid' | 'outline';
  className?: string;
}

export function ActionLink({
  to,
  children,
  tone = 'dark',
  variant = 'text',
  className = ''
}: ActionLinkProps) {
  const base =
  'group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-label transition-colors duration-200 ease-out';

  const styles: Record<string, string> = {
    text:
    tone === 'dark' ?
    'text-ink hover:text-moss' :
    'text-bone hover:text-moss-light',
    solid:
    tone === 'dark' ?
    'bg-ink text-bone px-6 py-4 hover:bg-moss' :
    'bg-bone text-ink px-6 py-4 hover:bg-moss-light',
    outline:
    tone === 'dark' ?
    'border border-ink/25 text-ink px-6 py-4 hover:border-moss hover:text-moss' :
    'border border-bone/30 text-bone px-6 py-4 hover:border-moss-light hover:text-moss-light'
  };

  return (
    <Link to={to} className={`${base} ${styles[variant]} ${className}`}>
      <span>{children}</span>
      <ArrowRightIcon
        className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1"
        strokeWidth={1.5}
        aria-hidden="true" />
      
    </Link>);

}