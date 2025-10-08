import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboardIcon, BotIcon, NetworkIcon, PuzzleIcon, ListIcon, SettingsIcon, ChevronLeftIcon, ChevronRightIcon, PhoneIcon, PhoneForwardedIcon, HashIcon } from 'lucide-react';
interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}
export function Sidebar({
  collapsed,
  setCollapsed
}: SidebarProps) {
  // (Removed duplicate navItems declaration. Only the updated navItems below is used.)
  const navItems = [
    {
      path: '/',
      label: 'Dashboard',
      icon: <LayoutDashboardIcon size={20} />
    },
    {
      path: '/agents',
      label: 'Agents',
      icon: <BotIcon size={20} />
    },
    {
      path: '/workflow',
      label: 'Workflow',
      icon: <NetworkIcon size={20} />
    },
    {
      path: '/flow-builder',
      label: 'Flow Builder',
      icon: <NetworkIcon size={20} />
    },
    {
      path: '/telephony',
      label: 'Number Center',
      icon: <HashIcon size={20} />
    },
    {
      path: '/call-control',
      label: 'Call Control',
      icon: <PhoneForwardedIcon size={20} />
    },
    {
      path: '/integrations',
      label: 'Integrations',
      icon: <PuzzleIcon size={20} />
    },
    {
      path: '/logs',
      label: 'Logs',
      icon: <ListIcon size={20} />
    },
    {
      path: '/settings',
      label: 'Settings',
      icon: <SettingsIcon size={20} />
    }
  ];
  // (Removed misplaced import. All imports are now at the top of the file.)
  return <div className={`bg-white border-r border-gray-200 transition-all duration-300 flex flex-col ${collapsed ? 'w-16' : 'w-64'}`}>
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
        {!collapsed && <h1 className="text-xl font-bold text-indigo-600">AgentFlow</h1>}
        {collapsed && <div className="w-full flex justify-center">
            <span className="text-xl font-bold text-indigo-600">AF</span>
          </div>}
        <button onClick={() => setCollapsed(!collapsed)} className="p-1 rounded-md text-gray-500 hover:bg-gray-100">
          {collapsed ? <ChevronRightIcon size={20} /> : <ChevronLeftIcon size={20} />}
        </button>
      </div>
      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1 px-2">
          {navItems.map(item => <li key={item.path}>
              <NavLink to={item.path} className={({
            isActive
          }) => `flex items-center px-3 py-2 rounded-md transition-colors ${isActive ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-gray-100'}`}>
                <span className="flex-shrink-0">{item.icon}</span>
                {!collapsed && <span className="ml-3">{item.label}</span>}
              </NavLink>
            </li>)}
        </ul>
      </nav>
      <div className="p-4 border-t border-gray-200">
        <div className={`flex items-center ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-medium">
            JD
          </div>
          {!collapsed && <div className="ml-3">
              <p className="text-sm font-medium text-gray-700">John Doe</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>}
        </div>
      </div>
    </div>;
}