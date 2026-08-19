import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  tone?: 'dark' | 'light';
}

export function Logo({ tone = 'dark' }: LogoProps) {
  return (
    <Link
      to="/"
      className="group flex items-baseline gap-3"
      aria-label="FINSTER — home">
      
      <span
        className={`text-[19px] font-semibold uppercase leading-none tracking-[0.02em] transition-colors duration-200 ease-out ${
        tone === 'dark' ? 'text-ink' : 'text-bone'}`
        }>
        
        Finster
      </span>
      <span className="mb-[3px] block h-[6px] w-[6px] bg-moss transition-transform duration-200 ease-out group-hover:translate-y-[-2px]" />
    </Link>);

}