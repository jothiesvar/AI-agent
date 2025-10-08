import React, { useEffect, useState, useRef } from 'react';
import { ChevronDownIcon } from 'lucide-react';
interface DropdownProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: 'left' | 'right';
  width?: 'auto' | 'sm' | 'md' | 'lg';
  className?: string;
}
export function Dropdown({
  trigger,
  children,
  align = 'left',
  width = 'auto',
  className = ''
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const widthClasses = {
    auto: '',
    sm: 'w-48',
    md: 'w-56',
    lg: 'w-64'
  };
  const alignmentClasses = {
    left: 'left-0',
    right: 'right-0'
  };
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  return <div className={`relative ${className}`} ref={dropdownRef}>
      <div onClick={() => setIsOpen(!isOpen)}>{trigger}</div>
      {isOpen && <div className={`absolute z-10 mt-2 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 ${alignmentClasses[align]} ${widthClasses[width]}`}>
          <div className="py-1" role="menu" aria-orientation="vertical">
            {children}
          </div>
        </div>}
    </div>;
}
interface DropdownItemProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  icon?: React.ReactNode;
}
export function DropdownItem({
  children,
  onClick,
  className = '',
  icon
}: DropdownItemProps) {
  return <button className={`w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 ${className}`} onClick={onClick} role="menuitem">
      <div className="flex items-center">
        {icon && <span className="mr-2">{icon}</span>}
        {children}
      </div>
    </button>;
}
export function DropdownDivider() {
  return <div className="h-px my-1 bg-gray-200" />;
}