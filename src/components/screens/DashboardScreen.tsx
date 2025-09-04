import React from 'react';
import { ArrowLeft, User, Star, Trophy, Clock, BookOpen, Download, Settings, LogOut, Edit3, Shield, HelpCircle, ChevronRight } from 'lucide-react';
import { mockBadges, mockCourses } from '../../data/mockData';

interface DashboardScreenProps {
  onBack: () => void;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ onBack }) => {
  const user = {
    name: 'Aminata Diallo',
    email: 'aminata.diallo@email.com',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    joinDate: 'Janvier 2025',
    totalCourses: 8,
    completedCourses: 3,
    totalTime: '24h 30min',
    currentStreak: 7
  };

  const recentCourses = mockCourses.slice(0, 3);
  const earnedBadges = mockBadges.filter(badge => badge.earned);
  const nextBadges = mockBadges.filter(badge => !badge.earned).slice(0, 2);

  const progressPercentage = (user.completedCourses / user.totalCourses) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header du profil */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-4 text-white">
        <div className="flex items-center justify-between mb-6">
          <button onClick={onBack} className="p-2">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold">Mon Profil</h1>
          <div className="w-10"></div>
        </div>

        {/* User Profile */}
        <div className="flex items-center space-x-4 mb-6">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-16 h-16 rounded-full border-2 border-white/30"
          />
          <div>
            <h1 className="text-2xl font-bold">{user.name}</h1>
            <p className="text-white/80">{user.email}</p>
            <p className="text-white/60 text-sm">Membre depuis {user.joinDate}</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <BookOpen size={20} />
              <span className="font-semibold">Cours</span>
            </div>
            <div className="text-2xl font-bold">{user.completedCourses}/{user.totalCourses}</div>
            <div className="text-white/80 text-sm">Complétés</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Clock size={20} />
              <span className="font-semibold">Temps</span>
            </div>
            <div className="text-2xl font-bold">{user.totalTime}</div>
            <div className="text-white/80 text-sm">Total</div>
          </div>
        </div>
      </div>

      <div className="p-4 pb-20 -mt-4">
        {/* Progress Circle */}
        <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Ma progression</h2>
          <div className="flex items-center justify-center">
            <div className="relative">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#f3f4f6"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#f97316"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${progressPercentage * 2.51} 251`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-gray-800">{Math.round(progressPercentage)}%</span>
                <span className="text-sm text-gray-600">Complété</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500">{user.currentStreak}</div>
              <div className="text-sm text-gray-600">Jours consécutifs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-500">4.8</div>
              <div className="text-sm text-gray-600">Note moyenne</div>
            </div>
          </div>
        </div>

        {/* Recent Courses */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">Cours récents</h2>
            <button className="text-orange-500 text-sm font-medium">Voir tout</button>
          </div>
          
          <div className="space-y-3">
            {recentCourses.map((course, index) => (
              <div key={course.id} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800">{course.title}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className="w-20 bg-gray-200 rounded-full h-1.5">
                      <div 
                        className="bg-orange-500 h-1.5 rounded-full"
                        style={{ width: `${(index + 1) * 30}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-500">{(index + 1) * 30}%</span>
                  </div>
                </div>
                {course.isOfflineAvailable && (
                  <Download className="text-green-500" size={16} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Badges */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Mes badges</h2>
          
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Obtenus</h3>
            <div className="flex flex-wrap gap-2">
              {earnedBadges.map(badge => (
                <div key={badge.id} className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-center min-w-20">
                  <div className="text-2xl mb-1">{badge.icon}</div>
                  <div className="text-xs font-medium text-yellow-800">{badge.name}</div>
                  <div className="text-xs text-yellow-600">{badge.earnedDate}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-600 mb-2">À débloquer</h3>
            <div className="flex flex-wrap gap-2">
              {nextBadges.map(badge => (
                <div key={badge.id} className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center min-w-20 opacity-60">
                  <div className="text-2xl mb-1 grayscale">{badge.icon}</div>
                  <div className="text-xs font-medium text-gray-600">{badge.name}</div>
                  <div className="text-xs text-gray-500">Bientôt</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Stats */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">📈 Statistiques</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Star className="text-blue-600" size={16} />
                </div>
                <span className="text-gray-700">Score moyen</span>
              </div>
              <span className="font-bold text-blue-600">87%</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <Trophy className="text-green-600" size={16} />
                </div>
                <span className="text-gray-700">Rang</span>
              </div>
              <span className="font-bold text-green-600">#12/234</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                  <Clock className="text-orange-600" size={16} />
                </div>
                <span className="text-gray-700">Temps d'étude moyen</span>
              </div>
              <span className="font-bold text-orange-600">1h 30min/jour</span>
            </div>
          </div>
        </div>

        {/* Paramètres du compte */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">⚙️ Paramètres du compte</h2>
          
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex items-center space-x-3">
                <Edit3 className="text-gray-600" size={20} />
                <span className="text-gray-700">Modifier le profil</span>
              </div>
              <ChevronRight className="text-gray-400" size={16} />
            </button>
            
            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex items-center space-x-3">
                <Shield className="text-gray-600" size={20} />
                <span className="text-gray-700">Sécurité et confidentialité</span>
              </div>
              <ChevronRight className="text-gray-400" size={16} />
            </button>
            
            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex items-center space-x-3">
                <HelpCircle className="text-gray-600" size={20} />
                <span className="text-gray-700">Aide et support</span>
              </div>
              <ChevronRight className="text-gray-400" size={16} />
            </button>
          </div>
        </div>

        {/* Bouton de déconnexion */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <button 
            onClick={onBack}
            className="w-full flex items-center justify-center space-x-3 p-4 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Se déconnecter</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardScreen;