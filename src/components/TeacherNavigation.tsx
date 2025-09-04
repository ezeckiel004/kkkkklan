import React from 'react';
import { BarChart3, BookOpen, Calendar, MessageCircle, Settings } from 'lucide-react';

interface TeacherNavigationProps {
  currentScreen: string;
  onScreenChange: (screen: string) => void;
}

const TeacherNavigation: React.FC<TeacherNavigationProps> = ({ currentScreen, onScreenChange }) => {
  const navItems = [
    { id: 'teacher-dashboard', icon: BarChart3, label: 'Tableau de bord' },
    { id: 'create-course', icon: BookOpen, label: 'Cours' },
    { id: 'schedule', icon: Calendar, label: 'Planning' },
    { id: 'corrections', icon: Settings, label: 'Corrections' },
    { id: 'messaging', icon: MessageCircle, label: 'Messages' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {navItems.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => onScreenChange(id)}
            className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
              currentScreen === id
                ? 'text-primary-500 bg-primary-50'
                : 'text-gray-500 hover:text-primary-500'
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

export default TeacherNavigation