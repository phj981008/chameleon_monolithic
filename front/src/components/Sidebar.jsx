import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();
  
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: '📊' },
    { name: 'Production', path: '/production', icon: '🏭' },
    { name: 'Quality Control', path: '/quality', icon: '✅' },
    { name: 'Inventory', path: '/inventory', icon: '📦' },
    { name: 'Reports', path: '/reports', icon: '📈' },
    { name: 'Settings', path: '/settings', icon: '⚙️' },
  ];

  return (
    <>
      {/* Mobile overlay */}
      <div 
        className={`fixed inset-0 bg-gray-600 bg-opacity-75 z-20 transition-opacity lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={toggleSidebar}
      ></div>

      {/* Sidebar component */}
      <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-mes-blue-900 text-white transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-auto ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-center h-16 bg-mes-blue-800 shadow-md">
          <h1 className="text-xl font-bold tracking-wider">MES SYSTEM</h1>
        </div>
        
        <nav className="mt-5 px-2">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`group flex items-center px-2 py-3 text-base font-medium rounded-md mb-1 transition-colors ${
                location.pathname === item.path
                  ? 'bg-mes-blue-700 text-white'
                  : 'text-mes-blue-100 hover:bg-mes-blue-800 hover:text-white'
              }`}
            >
              <span className="mr-4 text-xl">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>
        
        <div className="absolute bottom-0 w-full p-4 bg-mes-blue-800">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="inline-block h-8 w-8 rounded-full bg-gray-400"></span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-white">System Operator</p>
              <p className="text-xs font-medium text-mes-blue-200">Online</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
