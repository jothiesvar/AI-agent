import React from 'react';
import { ChevronDownIcon } from 'lucide-react';
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helperText?: string;
  error?: string;
  fullWidth?: boolean;
  options: Array<{
    value: string;
    label: string;
  }>;
}
export function Select({
  label,
  helperText,
  error,
  fullWidth = false,
  options,
  className = '',
  ...props
}: SelectProps) {
  const baseSelectStyles = 'block border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500';
  const widthStyles = fullWidth ? 'w-full' : '';
  const errorStyles = error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : '';
  // Add extra right padding for icon
  const selectClasses = [baseSelectStyles, 'py-2 pl-3 pr-10', widthStyles, errorStyles, className].join(' ');
  return <div className={fullWidth ? 'w-full' : ''}>
      {label && <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>}
      <div className="relative">
        <select className={selectClasses} style={{ appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none' }} {...props}>
          {options.map(option => <option key={option.value} value={option.value}>
              {option.label}
            </option>)}
        </select>
        <div className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 flex items-center h-5">
          <ChevronDownIcon size={18} className="text-gray-400" />
        </div>
      </div>
      {(helperText || error) && <p className={`mt-1 text-xs ${error ? 'text-red-600' : 'text-gray-500'}`}>
          {error || helperText}
        </p>}
    </div>;
}