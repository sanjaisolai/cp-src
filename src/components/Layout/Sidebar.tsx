import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { BarChart3, FileText, MessageCircle } from 'lucide-react';
import IconWrapper from '../UI/IconWrapper';
import CenturyPropertiesLogo from '../CenturyPropertiesLogo';

const Sidebar: React.FC = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: BarChart3 },
    // { path: '/process', label: 'Process Documents', icon: FileText },
    { path: '/records', label: 'Records', icon: FileText },
  ];

  const isActive = (path: string) => {
    if (path === '/records') {
      // Records tab should be active for /records, /process, and any path containing /processed
      return location.pathname === '/records' || location.pathname === '/process' || location.pathname.includes('/processed');
    }
    return location.pathname === path;
  };

  return (
    <aside className="w-64 bg-white shadow-lg h-screen sticky top-0">
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-8">
          <CenturyPropertiesLogo  className="mr-2" />
      
        </div>
        
        <nav className="space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive: navLinkActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive(item.path)
                    ? 'bg-blue-50 text-green-800 border-r-4 border-green-800'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;