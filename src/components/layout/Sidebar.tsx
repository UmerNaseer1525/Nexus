import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaHome, 
  FaCalendarAlt, 
  FaVideo, 
  FaFileContract, 
  FaWallet, 
  FaShieldAlt 
} from 'react-icons/fa';

export const Sidebar: React.FC = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: <FaHome /> },
    { name: 'Schedule', path: '/schedule', icon: <FaCalendarAlt /> },
    { name: 'Video Call', path: '/video-call', icon: <FaVideo /> },
    { name: 'Documents', path: '/documents', icon: <FaFileContract /> },
    { name: 'Wallet', path: '/wallet', icon: <FaWallet /> },
    { name: 'Security', path: '/security', icon: <FaShieldAlt /> },
  ];

  return (
    <aside className="h-screen w-64 bg-white border-r border-gray-200 text-gray-600 flex flex-col p-4 sticky top-0 mt-3">
      {/* Logo */}
      <h1 className="text-2xl font-bold mb-8 text-blue-600 px-4">Nexus</h1>
      
      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium ${
                isActive 
                  ? 'bg-blue-50 text-blue-600' // Active: Light Blue Bg + Blue Text
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900' // Inactive: Gray Text + Light Gray Hover
              }`}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};