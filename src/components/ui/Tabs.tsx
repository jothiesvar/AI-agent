import React from 'react';
interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
}
interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (tabId: string) => void;
  variant?: 'default' | 'pills' | 'underline';
  className?: string;
}
export function Tabs({
  tabs,
  activeTab,
  onChange,
  variant = 'default',
  className = ''
}: TabsProps) {
  const getTabStyles = (tabId: string, variant: string) => {
    const isActive = activeTab === tabId;
    if (variant === 'pills') {
      return isActive ? 'bg-indigo-50 text-indigo-700 rounded-md' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-md';
    }
    if (variant === 'underline') {
      return isActive ? 'border-b-2 border-indigo-500 text-indigo-600' : 'border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300';
    }
    // default
    return isActive ? 'bg-white text-indigo-600 border-indigo-500' : 'text-gray-500 hover:text-gray-700 border-transparent hover:border-gray-300';
  };
  return <div className={className}>
      <nav className={variant === 'underline' ? 'flex -mb-px' : 'flex'}>
        {tabs.map(tab => <button key={tab.id} className={`py-2 px-4 text-sm font-medium transition-colors ${getTabStyles(tab.id, variant)}`} onClick={() => onChange(tab.id)}>
            {tab.icon && <span className="mr-2">{tab.icon}</span>}
            {tab.label}
          </button>)}
      </nav>
    </div>;
}