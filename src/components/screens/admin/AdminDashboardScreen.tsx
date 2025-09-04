import React, { useState } from 'react';
import { ArrowLeft, Users, BookOpen, DollarSign, TrendingUp, AlertTriangle, Eye, BarChart3, PieChart, Activity, Shield } from 'lucide-react';

interface AdminDashboardScreenProps {
  onBack: () => void;
  onScreenChange: (screen: string) => void;
}

const AdminDashboardScreen: React.FC<AdminDashboardScreenProps> = ({ onBack, onScreenChange }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');

  const stats = {
    totalUsers: 2847,
    activeUsers: 1923,
    totalTeachers: 156,
    totalCourses: 342,
    pendingCourses: 23,
    totalRevenue: 45780000,
    monthlyRevenue: 8950000,
    supportTickets: 12,
    urgentTickets: 3
  };

  const revenueData = [
    { month: 'Jan', revenue: 6200000, users: 1200 },
    { month: 'Fév', revenue: 7100000, users: 1450 },
    { month: 'Mar', revenue: 7800000, users: 1680 },
    { month: 'Avr', revenue: 8200000, users: 1820 },
    { month: 'Mai', revenue: 8600000, users: 1950 },
    { month: 'Jun', revenue: 8950000, users: 2100 }
  ];

  const recentActivities = [
    { id: 1, type: 'user', message: 'Nouvel utilisateur inscrit', time: '5 min', icon: Users },
    { id: 2, type: 'course', message: 'Cours soumis pour modération', time: '12 min', icon: BookOpen },
    { id: 3, type: 'payment', message: 'Paiement reçu: 25,000 FCFA', time: '25 min', icon: DollarSign },
    { id: 4, type: 'support', message: 'Nouveau ticket de support', time: '1h', icon: AlertTriangle }
  ];

  const quickActions = [
    { id: 'user-management', title: 'Gestion Utilisateurs', icon: Users, color: 'bg-primary-500', count: stats.totalUsers },
    { id: 'content-moderation', title: 'Modération Contenus', icon: Shield, color: 'bg-secondary-500', count: stats.pendingCourses },
    { id: 'financial-management', title: 'Gestion Financière', icon: DollarSign, color: 'bg-success', count: null },
    { id: 'support-tickets', title: 'Support Tickets', icon: AlertTriangle, color: 'bg-error', count: stats.urgentTickets }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-background-primary shadow-sm border-b border-gray-200 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft size={24} />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-text-primary">Dashboard Administrateur</h1>
                <p className="text-text-secondary">Vue d'ensemble de la plateforme KALAN</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="7d">7 derniers jours</option>
                <option value="30d">30 derniers jours</option>
                <option value="90d">90 derniers jours</option>
                <option value="1y">1 an</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 pb-20">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-background-primary rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Utilisateurs Actifs</p>
                <p className="text-3xl font-bold text-text-primary">{stats.activeUsers.toLocaleString()}</p>
                <p className="text-sm text-success">+12% ce mois</p>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <Users className="text-primary-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-background-primary rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Revenus Mensuels</p>
                <p className="text-3xl font-bold text-text-primary">{(stats.monthlyRevenue / 1000000).toFixed(1)}M FCFA</p>
                <p className="text-sm text-success">+8% ce mois</p>
              </div>
              <div className="w-12 h-12 bg-success/20 rounded-lg flex items-center justify-center">
                <DollarSign className="text-success" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-background-primary rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Cours Totaux</p>
                <p className="text-3xl font-bold text-text-primary">{stats.totalCourses}</p>
                <p className="text-sm text-secondary-600">{stats.pendingCourses} en attente</p>
              </div>
              <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
                <BookOpen className="text-secondary-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-background-primary rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Tickets Support</p>
                <p className="text-3xl font-bold text-text-primary">{stats.supportTickets}</p>
                <p className="text-sm text-error">{stats.urgentTickets} urgents</p>
              </div>
              <div className="w-12 h-12 bg-error/20 rounded-lg flex items-center justify-center">
                <AlertTriangle className="text-error" size={24} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Chart */}
          <div className="bg-background-primary rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-text-primary">Évolution des Revenus</h2>
              <BarChart3 className="text-gray-400" size={24} />
            </div>
            
            <div className="space-y-4">
              {revenueData.map((data, index) => (
                <div key={data.month} className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-text-secondary w-8">{data.month}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-1000"
                      style={{ width: `${(data.revenue / 10000000) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-text-primary w-24 text-right">
                    {(data.revenue / 1000000).toFixed(1)}M
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* User Distribution */}
          <div className="bg-background-primary rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-text-primary">Répartition Utilisateurs</h2>
              <PieChart className="text-gray-400" size={24} />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-primary-500 rounded-full"></div>
                  <span className="text-text-primary">Étudiants</span>
                </div>
                <span className="font-bold text-text-primary">{(stats.totalUsers - stats.totalTeachers).toLocaleString()}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-success rounded-full"></div>
                  <span className="text-text-primary">Enseignants</span>
                </div>
                <span className="font-bold text-text-primary">{stats.totalTeachers}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-secondary-500 rounded-full"></div>
                  <span className="text-text-primary">Taux d'activité</span>
                </div>
                <span className="font-bold text-text-primary">{Math.round((stats.activeUsers / stats.totalUsers) * 100)}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-background-primary rounded-xl p-6 shadow-sm mb-8 border border-gray-100">
          <h2 className="text-xl font-bold text-text-primary mb-6">Actions Rapides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map(action => (
              <button
                key={action.id}
                onClick={() => onScreenChange(action.id)}
                className="flex items-center space-x-4 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all hover:shadow-md text-left"
              >
                <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center`}>
                  <action.icon className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">{action.title}</h3>
                  {action.count && (
                    <p className="text-sm text-text-secondary">{action.count.toLocaleString()}</p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-background-primary rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-text-primary">Activités Récentes</h2>
            <button className="text-primary-600 text-sm font-medium hover:text-primary-700">
              Voir tout
            </button>
          </div>
          
          <div className="space-y-4">
            {recentActivities.map(activity => (
              <div key={activity.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  activity.type === 'user' ? 'bg-primary-100' :
                  activity.type === 'course' ? 'bg-secondary-100' :
                  activity.type === 'payment' ? 'bg-success/20' : 'bg-error/20'
                }`}>
                  <activity.icon className={`${
                    activity.type === 'user' ? 'text-primary-600' :
                    activity.type === 'course' ? 'text-secondary-600' :
                    activity.type === 'payment' ? 'text-success' : 'text-error'
                  }`} size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-text-primary font-medium">{activity.message}</p>
                  <p className="text-text-secondary text-sm">Il y a {activity.time}</p>
                </div>
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg">
                  <Eye size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardScreen;