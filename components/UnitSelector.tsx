
import React from 'react';
import { Unit, UnitOption } from '../types';

interface UnitSelectorProps {
  id: string;
  label: string;
  value: Unit;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: UnitOption[];
}

const ChevronDownIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-slate-400">
        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
    </svg>
);


const UnitSelector: React.FC<UnitSelectorProps> = ({ id, label, value, onChange, options }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-slate-300 mb-2">
      {label}
    </label>
    <div className="relative">
        <select
          id={id}
          value={value}
          onChange={onChange}
          className="w-full bg-slate-700 border border-slate-600 rounded-md py-2.5 pl-4 pr-10 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition appearance-none"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3">
            <ChevronDownIcon />
        </div>
    </div>
  </div>
);

export default UnitSelector;
