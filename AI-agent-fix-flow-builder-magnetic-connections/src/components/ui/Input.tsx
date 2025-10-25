import React from 'react';
import { SearchIcon } from 'lucide-react';
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  variant?: 'default' | 'search';
}
export function Input({
  label,
  helperText,
  error,
  fullWidth = false,
  leftIcon,
  rightIcon,
  variant = 'default',
  className = '',
  ...props
}: InputProps) {
  const baseInputStyles = 'block border border-gray-300 rounded-md text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500';
  const paddingStyles = leftIcon ? 'pl-10' : 'pl-3';
  const rightPaddingStyles = rightIcon ? 'pr-10' : 'pr-3';
  const widthStyles = fullWidth ? 'w-full' : '';
  const errorStyles = error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : '';
  const inputClasses = [baseInputStyles, paddingStyles, rightPaddingStyles, 'py-2', widthStyles, errorStyles, className].join(' ');
  if (variant === 'search') {
    return <div className={`relative ${fullWidth ? 'w-full' : 'max-w-md'}`}>
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <SearchIcon size={18} className="text-gray-400" />
        </div>
        <input type="search" className={inputClasses} {...props} />
      </div>;
  }
  return <div className={fullWidth ? 'w-full' : ''}>
      {label && <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>}
      <div className="relative">
        {leftIcon && <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            {leftIcon}
          </div>}
        <input className={inputClasses} {...props} />
        {rightIcon && <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            {rightIcon}
          </div>}
      </div>
      {(helperText || error) && <p className={`mt-1 text-xs ${error ? 'text-red-600' : 'text-gray-500'}`}>
          {error || helperText}
        </p>}
    </div>;
}