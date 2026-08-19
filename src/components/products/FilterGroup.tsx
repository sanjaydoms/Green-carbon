import React from 'react';
import { TechLabel } from '../ui/TechLabel';

interface FilterGroupProps {
  label: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}

export function FilterGroup({ label, options, selected, onToggle }: FilterGroupProps) {
  return (
    <fieldset className="border-t border-ink/10 pt-5">
      <legend className="sr-only">{label}</legend>
      <TechLabel>{label}</TechLabel>
      <ul className="mt-5 space-y-2.5">
        {options.map((option) => {
          const active = selected.includes(option);
          return (
            <li key={option}>
              <button
                type="button"
                onClick={() => onToggle(option)}
                aria-pressed={active}
                className={`flex w-full items-center gap-3 text-left text-[14px] transition-colors duration-200 ease-out ${
                active ? 'text-ink' : 'text-graphite hover:text-ink'}`
                }>
                
                <span
                  className={`block h-[7px] w-[7px] shrink-0 transition-colors duration-200 ease-out ${
                  active ? 'bg-moss' : 'bg-ink/15'}`
                  }
                  aria-hidden="true" />
                
                {option}
              </button>
            </li>);

        })}
      </ul>
    </fieldset>);

}