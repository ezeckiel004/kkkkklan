import React, { useState } from 'react';
import { ArrowLeft,  Users, BookOpen, Star, DollarSign, Bell, Eye, ChevronRight, BarChart3 } from 'lucide-react';
import { mockTeacherStats, mockRevenueData } from '../../data/mockData';

interface TeacherDashboardScreenProps {
  onBack: () => void;
  onScreenChange: (screen: string) => void;
}

const TeacherDashboardScreen: React.FC<TeacherDashboardScreenProps> = ({ onBack, onScreenChange }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('6m');
  const stats = mockTeacherStats;

  const notifications = [
    { id: 1, message: 'Nouveau étudiant inscrit à votre cours', time: '5 min', type: 'student' },
    { id: 2, message: 'Exercice soumis en attente de correction', time: '1h', type: 'exercise' },
    { id: 3, message: 'Paiement reçu: 25,000 FCFA', time: '2h', type: 'payment' }
  ];

  const quickActions = [
    { id: 'create-course', title: 'Créer un cours', icon: BookOpen, color: 'bg-primary-500' },
    { id: 'schedule', title: 'Gérer créneaux', icon: BarChart3, color: 'bg-success' },
    { id: 'corrections', title: 'Corrections', icon: Eye, color: 'bg-secondary-500' },
    { id: 'messaging', title: 'Messages', icon: Bell, color: 'bg-primary-600' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 p-4 text-white">
        <div className="flex items-center justify-between mb-6">
          <button onClick={onBack} className="p-2">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold">Tableau de Bord</h1>
          <button className="p-2 relative">
            <Bell size={24} />
            <span className="absolute -top-1 -right-1 bg-error text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <DollarSign size={20} />
              <span className="font-semibold">Revenus</span>
            </div>
            <div className="text-2xl font-bold">{stats.monthlyRevenue.toLocaleString()} FCFA</div>
            <div className="text-white/80 text-sm">Ce mois</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Users size={20} />
              <span className="font-semibold">Étudiants</span>
            </div>
            <div className="text-2xl font-bold">{stats.totalStudents}</div>
            <div className="text-white/80 text-sm">Total actifs</div>
          </div>
        </div>
      </div>

      <div className="p-4 pb-20 -mt-4">
        {/* Revenue Chart */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">Évolution des revenus</h2>
            <div className="flex space-x-2">
              {['3m', '6m', '1a'].map(period => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    selectedPeriod === period
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>

          {/* Simple Bar Chart */}
          <div className="space-y-3">
            {mockRevenueData.map((data, index) => (
              <div key={data.month} className="flex items-center space-x-3">
                <span className="text-sm font-medium text-gray-600 w-8">{data.month}</span>
                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${(data.revenue / 600000) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-gray-800 w-20 text-right">
                  {data.revenue.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Performance</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-500 mb-1">{stats.averageRating}</div>
              <div className="flex items-center justify-center space-x-1 mb-1">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star
                    key={star}
                    size={16}
                    className={star <= stats.averageRating ? 'text-yellow-500 fill-current' : 'text-gray-300'}
                  />
                ))}
              </div>
              <div className="text-sm text-gray-600">Note moyenne</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-500 mb-1">{stats.completionRate}%</div>
              <div className="text-sm text-gray-600">Taux de réussite</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Actions rapides</h2>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map(action => (
              <button
                key={action.id}
                onClick={() => onScreenChange(action.id)}
                className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center`}>
                  <action.icon className="text-white" size={20} />
                </div>
                <span className="font-medium text-gray-800">{action.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Notifications */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">Notifications récentes</h2>
            <button className="text-blue-500 text-sm font-medium">Voir tout</button>
          </div>
          <div className="space-y-3">
            {notifications.map(notification => (
              <div key={notification.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  notification.type === 'payment' ? 'bg-green-500' :
                  notification.type === 'student' ? 'bg-blue-500' : 'bg-orange-500'
                }`} />
                <div className="flex-1">
                  <p className="text-gray-800 text-sm">{notification.message}</p>
                  <p className="text-gray-500 text-xs mt-1">{notification.time}</p>
                </div>
                <ChevronRight className="text-gray-400" size={16} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboardScreen;