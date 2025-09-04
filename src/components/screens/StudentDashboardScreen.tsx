import React from 'react';
import { BookOpen, Clock, Trophy, Play, Download, ChevronRight, Target, Calendar, Award, LogOut, Settings, Bell } from 'lucide-react';
import { mockCourses, mockBadges } from '../../data/mockData';
import logo from '../../assets/KALAN.png';

interface StudentDashboardScreenProps {
  onBack: () => void;
  onScreenChange: (screen: string) => void;
}

const StudentDashboardScreen: React.FC<StudentDashboardScreenProps> = ({ onBack, onScreenChange }) => {
  const user = {
    name: 'Aminata Diallo',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    level: 'Niveau Intermédiaire',
    totalCourses: 8,
    completedCourses: 3,
    totalTime: '24h 30min',
    currentStreak: 7,
    weeklyGoal: 10, // heures par semaine
    weeklyProgress: 6.5
  };

  const recentCourses = [
    {
      ...mockCourses[0],
      progress: 75,
      lastAccessed: '2025-01-15',
      nextLesson: 'L\'époque coloniale'
    },
    {
      ...mockCourses[1],
      progress: 45,
      lastAccessed: '2025-01-14',
      nextLesson: 'Équations du second degré'
    },
    {
      ...mockCourses[2],
      progress: 90,
      lastAccessed: '2025-01-13',
      nextLesson: 'Expression écrite'
    }
  ];

  const upcomingClasses = [
    {
      id: '1',
      subject: 'Mathématiques',
      teacher: 'Prof. Mamadou Keita',
      date: '2025-01-20',
      time: '14:00',
      duration: '1h',
      type: 'Cours particulier'
    },
    {
      id: '2',
      subject: 'Histoire',
      teacher: 'Dr. Aminata Traoré',
      date: '2025-01-22',
      time: '10:00',
      duration: '1h 30min',
      type: 'Révision'
    }
  ];

  const achievements = [
    { title: 'Série de 7 jours', description: 'Apprentissage quotidien', icon: '🔥', color: 'text-orange-500' },
    { title: 'Premier cours terminé', description: 'Histoire du Mali', icon: '🎓', color: 'text-blue-500' },
    { title: 'Note parfaite', description: 'Quiz de français', icon: '⭐', color: 'text-yellow-500' }
  ];

  const progressPercentage = (user.completedCourses / user.totalCourses) * 100;
  const weeklyProgressPercentage = (user.weeklyProgress / user.weeklyGoal) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header du tableau de bord */}
      <div className="bg-gradient-to-r from-primary-500 via-primary-600 to-primary-700 p-4 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <img src={logo} className="w-12 h-12" alt="KALAN" />
            </div>
            <div>
              <span className="text-white font-bold text-lg">KALAN</span>
              <p className="text-white/80 text-xs">Tableau de bord</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
              <Bell size={20} />
            </button>
            <button className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
              <Settings size={20} />
            </button>
            <button 
              onClick={onBack}
              className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              title="Se déconnecter"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>

        {/* Salutation personnalisée */}
        <div className="mb-6">
          <div className="flex items-center space-x-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-12 h-12 rounded-full border-2 border-white/30 shadow-lg"
            />
            <div>
              <h1 className="text-lg font-bold">Bonjour, {user.name.split(' ')[0]} 👋</h1>
              <p className="text-white/80 text-xs">{user.level}</p>
            </div>
          </div>
        </div>

        {/* Statistiques en cards */}
        <div className="grid grid-cols-4 gap-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <BookOpen size={24} className="mx-auto mb-1" />
            <div className="text-sm font-bold">{user.completedCourses}/{user.totalCourses}</div>
            <div className="text-white/80 text-xs">Cours</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <Clock size={24} className="mx-auto mb-1" />
            <div className="text-sm font-bold">{user.totalTime}</div>
            <div className="text-white/80 text-xs">Temps</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <Trophy size={24} className="mx-auto mb-1" />
            <div className="text-sm font-bold">{mockBadges.filter(b => b.earned).length}</div>
            <div className="text-white/80 text-xs">Badges</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <div className="text-2xl mb-1">🔥</div>
            <div className="text-sm font-bold">{user.currentStreak}</div>
            <div className="text-white/80 text-xs">Jours</div>
          </div>
        </div>
      </div>

      <div className="p-4 pb-20 mt-4">
        {/* Message de motivation */}
        <div className="bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-xl p-4 mb-6 text-white shadow-lg">
          <div className="flex items-center space-x-3">
            <div className="text-3xl">🎯</div>
            <div>
              <h3 className="font-bold text-lg">Continuez sur votre lancée !</h3>
              <p className="text-white/90 text-sm">
                Vous êtes à {100 - Math.round(progressPercentage)}% de terminer vos cours en cours
              </p>
            </div>
          </div>
        </div>

        {/* Progression globale */}
        <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">📊 Ma progression</h2>
            <span className="text-sm text-gray-600">{Math.round(progressPercentage)}% complété</span>
          </div>
          
          <div className="relative mb-4">
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-1000"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          {/* Objectif hebdomadaire */}
          <div className="bg-primary-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Target className="text-primary-600" size={18} />
                <span className="font-medium text-primary-800">Objectif hebdomadaire</span>
              </div>
              <span className="text-sm text-primary-600">{user.weeklyProgress}h / {user.weeklyGoal}h</span>
            </div>
            <div className="w-full bg-primary-200 rounded-full h-2">
              <div 
                className="bg-primary-600 h-2 rounded-full transition-all duration-1000"
                style={{ width: `${Math.min(weeklyProgressPercentage, 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Cours en cours */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">Continuer l'apprentissage</h2>
            <button 
              onClick={() => onScreenChange('catalog')}
              className="text-primary-500 text-sm font-medium hover:text-primary-600"
            >
              Voir tout
            </button>
          </div>
          
          <div className="space-y-3">
            {recentCourses.map((course) => (
              <div key={course.id} className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-center space-x-3">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-1">{course.title}</h3>
                    <p className="text-gray-600 text-sm mb-2">Prochain: {course.nextLesson}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-1.5">
                          <div 
                            className="bg-success h-1.5 rounded-full transition-all duration-500"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-500">{course.progress}%</span>
                      </div>
                      {course.isOfflineAvailable && (
                        <Download className="text-green-500" size={16} />
                      )}
                    </div>
                  </div>
                  <button className="p-2 bg-primary-500 text-white rounded-full hover:bg-primary-600 transition-colors">
                    <Play size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Prochains cours particuliers */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">Prochains rendez-vous</h2>
            <button 
              onClick={() => onScreenChange('booking')}
              className="text-primary-500 text-sm font-medium hover:text-primary-600"
            >
              Réserver
            </button>
          </div>
          
          {upcomingClasses.length > 0 ? (
            <div className="space-y-3">
              {upcomingClasses.map((classItem) => (
                <div key={classItem.id} className="bg-gradient-to-r from-success/10 to-success/20 border border-success/30 rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center">
                        <Calendar className="text-white" size={20} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">{classItem.subject}</h3>
                        <p className="text-gray-600 text-sm">avec {classItem.teacher}</p>
                        <div className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
                          <span>{new Date(classItem.date).toLocaleDateString('fr-FR')}</span>
                          <span>•</span>
                          <span>{classItem.time}</span>
                          <span>•</span>
                          <span>{classItem.duration}</span>
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="text-gray-400" size={20} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-gray-500">
              <Calendar className="mx-auto mb-2" size={32} />
              <p className="text-sm">Aucun cours programmé</p>
              <button 
                onClick={() => onScreenChange('booking')}
                className="mt-2 text-primary-500 text-sm font-medium hover:text-primary-600"
              >
                Réserver un cours
              </button>
            </div>
          )}
        </div>

        {/* Réalisations récentes */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">🏆 Réalisations récentes</h2>
          
          <div className="space-y-3">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-background-secondary rounded-lg">
                <div className="text-2xl">{achievement.icon}</div>
                <div className="flex-1">
                  <h3 className="font-medium text-text-primary">{achievement.title}</h3>
                  <p className="text-text-secondary text-sm">{achievement.description}</p>
                </div>
                <Award className={achievement.color} size={20} />
              </div>
            ))}
          </div>
        </div>

        {/* Actions rapides */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">⚡ Actions rapides</h2>
          
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => onScreenChange('catalog')}
              className="flex flex-col items-center space-y-2 p-4 bg-primary-50 rounded-xl hover:bg-primary-100 transition-all hover:scale-105"
            >
              <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center">
                <BookOpen className="text-white" size={24} />
              </div>
              <span className="font-medium text-primary-800">Explorer les cours</span>
            </button>
            
            <button 
              onClick={() => onScreenChange('booking')}
              className="flex flex-col items-center space-y-2 p-4 bg-success/10 rounded-xl hover:bg-success/20 transition-all hover:scale-105"
            >
              <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center">
                <Calendar className="text-white" size={24} />
              </div>
              <span className="font-medium text-success">Réserver un cours</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboardScreen;