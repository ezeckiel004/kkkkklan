import React, { useState } from 'react';
import { ArrowLeft, Bell, Send, Calendar, Users, Eye, Clock, CheckCircle, AlertTriangle } from 'lucide-react';

interface GlobalNotificationsScreenProps {
  onBack: () => void;
}

const GlobalNotificationsScreen: React.FC<GlobalNotificationsScreenProps> = ({ onBack }) => {
  const [selectedTab, setSelectedTab] = useState('send');
  const [notificationData, setNotificationData] = useState({
    title: '',
    message: '',
    targetAudience: 'all',
    priority: 'normal',
    scheduleDate: '',
    scheduleTime: ''
  });
  const [maintenanceData, setMaintenanceData] = useState({
    title: '',
    description: '',
    startDate: '',
    startTime: '',
    endDate: '',
    endTime: '',
    affectedServices: []
  });

  const recentNotifications = [
    {
      id: '1',
      title: 'Nouvelle fonctionnalité disponible',
      message: 'Découvrez le mode hors ligne pour étudier sans connexion internet.',
      sentAt: '2025-01-20T10:00:00Z',
      targetAudience: 'all',
      recipients: 2847,
      openRate: 68
    },
    {
      id: '2',
      title: 'Maintenance programmée',
      message: 'La plateforme sera indisponible demain de 2h à 4h du matin pour maintenance.',
      sentAt: '2025-01-19T16:30:00Z',
      targetAudience: 'all',
      recipients: 2847,
      openRate: 85
    },
    {
      id: '3',
      title: 'Nouveaux cours disponibles',
      message: '15 nouveaux cours ont été ajoutés cette semaine.',
      sentAt: '2025-01-18T09:00:00Z',
      targetAudience: 'students',
      recipients: 2691,
      openRate: 72
    }
  ];

  const scheduledMaintenance = [
    {
      id: '1',
      title: 'Mise à jour serveurs de vidéo',
      description: 'Amélioration de la qualité de streaming',
      startDate: '2025-01-25T02:00:00Z',
      endDate: '2025-01-25T04:00:00Z',
      affectedServices: ['Streaming vidéo', 'Téléchargements'],
      status: 'scheduled'
    }
  ];

  const sendNotification = () => {
    if (notificationData.title && notificationData.message) {
      console.log('Sending notification:', notificationData);
      setNotificationData({
        title: '',
        message: '',
        targetAudience: 'all',
        priority: 'normal',
        scheduleDate: '',
        scheduleTime: ''
      });
    }
  };

  const scheduleMaintenance = () => {
    if (maintenanceData.title && maintenanceData.startDate) {
      console.log('Scheduling maintenance:', maintenanceData);
      setMaintenanceData({
        title: '',
        description: '',
        startDate: '',
        startTime: '',
        endDate: '',
        endTime: '',
        affectedServices: []
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-4 mb-6">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft size={24} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Notifications Globales</h1>
              <p className="text-gray-600">Gérez les communications avec les utilisateurs</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setSelectedTab('send')}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                selectedTab === 'send'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Envoyer Notification
            </button>
            <button
              onClick={() => setSelectedTab('maintenance')}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                selectedTab === 'maintenance'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Maintenance
            </button>
            <button
              onClick={() => setSelectedTab('history')}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                selectedTab === 'history'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Historique
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 pb-20">
        {/* Send Notification Tab */}
        {selectedTab === 'send' && (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Nouvelle Notification</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Titre</label>
                <input
                  type="text"
                  value={notificationData.title}
                  onChange={(e) => setNotificationData({...notificationData, title: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Titre de la notification"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  value={notificationData.message}
                  onChange={(e) => setNotificationData({...notificationData, message: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Contenu de la notification"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Public cible</label>
                  <select
                    value={notificationData.targetAudience}
                    onChange={(e) => setNotificationData({...notificationData, targetAudience: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">Tous les utilisateurs</option>
                    <option value="students">Étudiants uniquement</option>
                    <option value="teachers">Enseignants uniquement</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priorité</label>
                  <select
                    value={notificationData.priority}
                    onChange={(e) => setNotificationData({...notificationData, priority: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="normal">Normal</option>
                    <option value="high">Urgent</option>
                    <option value="low">Faible</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Programmer pour (optionnel)</label>
                  <input
                    type="date"
                    value={notificationData.scheduleDate}
                    onChange={(e) => setNotificationData({...notificationData, scheduleDate: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Heure</label>
                  <input
                    type="time"
                    value={notificationData.scheduleTime}
                    onChange={(e) => setNotificationData({...notificationData, scheduleTime: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Preview */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-800 mb-3">Aperçu</h3>
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="flex items-start space-x-3">
                    <Bell className="text-blue-500 mt-1" size={20} />
                    <div>
                      <h4 className="font-bold text-gray-900">{notificationData.title || 'Titre de la notification'}</h4>
                      <p className="text-gray-600 text-sm mt-1">{notificationData.message || 'Message de la notification'}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={sendNotification}
                  disabled={!notificationData.title || !notificationData.message}
                  className="flex items-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={16} />
                  <span>{notificationData.scheduleDate ? 'Programmer' : 'Envoyer maintenant'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Maintenance Tab */}
        {selectedTab === 'maintenance' && (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Planifier une Maintenance</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Titre de la maintenance</label>
                <input
                  type="text"
                  value={maintenanceData.title}
                  onChange={(e) => setMaintenanceData({...maintenanceData, title: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ex: Mise à jour des serveurs"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={maintenanceData.description}
                  onChange={(e) => setMaintenanceData({...maintenanceData, description: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Décrivez les travaux de maintenance"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date de début</label>
                  <input
                    type="date"
                    value={maintenanceData.startDate}
                    onChange={(e) => setMaintenanceData({...maintenanceData, startDate: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Heure de début</label>
                  <input
                    type="time"
                    value={maintenanceData.startTime}
                    onChange={(e) => setMaintenanceData({...maintenanceData, startTime: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date de fin</label>
                  <input
                    type="date"
                    value={maintenanceData.endDate}
                    onChange={(e) => setMaintenanceData({...maintenanceData, endDate: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Heure de fin</label>
                  <input
                    type="time"
                    value={maintenanceData.endTime}
                    onChange={(e) => setMaintenanceData({...maintenanceData, endTime: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={scheduleMaintenance}
                  disabled={!maintenanceData.title || !maintenanceData.startDate}
                  className="flex items-center space-x-2 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Calendar size={16} />
                  <span>Programmer la maintenance</span>
                </button>
              </div>
            </div>

            {/* Scheduled Maintenance */}
            {scheduledMaintenance.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Maintenances Programmées</h3>
                <div className="space-y-3">
                  {scheduledMaintenance.map(maintenance => (
                    <div key={maintenance.id} className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold text-orange-900">{maintenance.title}</h4>
                          <p className="text-orange-700 text-sm mb-2">{maintenance.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-orange-600">
                            <span>
                              {new Date(maintenance.startDate).toLocaleDateString('fr-FR')} - 
                              {new Date(maintenance.endDate).toLocaleDateString('fr-FR')}
                            </span>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-orange-200 text-orange-800 rounded-full text-sm font-medium">
                          Programmée
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* History Tab */}
        {selectedTab === 'history' && (
          <div className="space-y-4">
            {recentNotifications.map(notification => (
              <div key={notification.id} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{notification.title}</h3>
                    <p className="text-gray-600 mb-3">{notification.message}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Users size={14} />
                        <span>{notification.recipients.toLocaleString()} destinataires</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye size={14} />
                        <span>{notification.openRate}% ouvert</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock size={14} />
                        <span>{new Date(notification.sentAt).toLocaleDateString('fr-FR')}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                      Envoyée
                    </span>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Taux d'ouverture</span>
                    <span className="font-medium">{notification.openRate}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${notification.openRate}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GlobalNotificationsScreen;