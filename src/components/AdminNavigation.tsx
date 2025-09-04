import React from 'react';
import { BarChart3, Users, Shield, DollarSign, MessageSquare, Bell } from 'lucide-react';

interface AdminNavigationProps {
  currentScreen: string;
  onScreenChange: (screen: string) => void;
}

const AdminNavigation: React.FC<AdminNavigationProps> = ({ currentScreen, onScreenChange }) => {
  const navItems = [
    { id: 'admin-dashboard', icon: BarChart3, label: 'Dashboard' },
    { id: 'user-management', icon: Users, label: 'Utilisateurs' },
    { id: 'content-moderation', icon: Shield, label: 'Modération' },
    { id: 'financial-management', icon: DollarSign, label: 'Finances' },
    { id: 'support-tickets', icon: MessageSquare, label: 'Support' },
    { id: 'global-notifications', icon: Bell, label: 'Notifications' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-text-primary border-t border-gray-700 px-4 py-2 z-50">
      <div className="flex justify-around items-center max-w-6xl mx-auto">
        {navItems.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => onScreenChange(id)}
            className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
              currentScreen === id
                ? 'text-primary-400 bg-gray-800'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            <Icon size={20} />
            <span className="text-xs font-medium">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default AdminNavigation;