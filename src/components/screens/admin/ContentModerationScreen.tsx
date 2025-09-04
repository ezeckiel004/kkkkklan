import React, { useState } from 'react';
import { ArrowLeft, Search, Filter, CheckCircle, XCircle, Eye, Flag, Clock, AlertTriangle, BookOpen, User } from 'lucide-react';

interface ContentModerationScreenProps {
  onBack: () => void;
}

const ContentModerationScreen: React.FC<ContentModerationScreenProps> = ({ onBack }) => {
  const [selectedTab, setSelectedTab] = useState('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContent, setSelectedContent] = useState(null);

  const pendingCourses = [
    {
      id: '1',
      title: 'Géographie du Mali',
      instructor: 'Prof. Fatoumata Sanogo',
      instructorAvatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100',
      category: 'Géographie',
      submittedAt: '2025-01-18T10:30:00Z',
      chapters: 6,
      duration: '3h 45min',
      price: 20000,
      thumbnail: 'https://images.pexels.com/photos/2325446/pexels-photo-2325446.jpeg?auto=compress&cs=tinysrgb&w=200',
      status: 'pending'
    },
    {
      id: '2',
      title: 'Chimie Organique Avancée',
      instructor: 'Dr. Seydou Diarra',
      instructorAvatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100',
      category: 'Sciences',
      submittedAt: '2025-01-17T14:15:00Z',
      chapters: 10,
      duration: '5h 20min',
      price: 35000,
      thumbnail: 'https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg?auto=compress&cs=tinysrgb&w=200',
      status: 'pending'
    }
  ];

  const reportedContent = [
    {
      id: '3',
      title: 'Histoire Contemporaine',
      instructor: 'Prof. Amadou Bamba',
      reportReason: 'Contenu inapproprié',
      reportedBy: 'Utilisateur anonyme',
      reportedAt: '2025-01-19T09:00:00Z',
      priority: 'high',
      thumbnail: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=200'
    },
    {
      id: '4',
      title: 'Mathématiques Appliquées',
      instructor: 'Dr. Mariam Touré',
      reportReason: 'Erreurs dans le contenu',
      reportedBy: 'Étudiant vérifié',
      reportedAt: '2025-01-18T16:30:00Z',
      priority: 'medium',
      thumbnail: 'https://images.pexels.com/photos/6238050/pexels-photo-6238050.jpeg?auto=compress&cs=tinysrgb&w=200'
    }
  ];

  const handleApprove = (courseId: string) => {
    console.log('Approving course:', courseId);
  };

  const handleReject = (courseId: string, reason: string) => {
    console.log('Rejecting course:', courseId, reason);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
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
              <h1 className="text-2xl font-bold text-gray-900">Modération des Contenus</h1>
              <p className="text-gray-600">Gérez l'approbation et les signalements</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setSelectedTab('pending')}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                selectedTab === 'pending'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              En attente ({pendingCourses.length})
            </button>
            <button
              onClick={() => setSelectedTab('reported')}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                selectedTab === 'reported'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Signalements ({reportedContent.length})
            </button>
          </div>

          {/* Search */}
          <div className="mt-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher un contenu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 pb-20">
        {/* Pending Courses */}
        {selectedTab === 'pending' && (
          <div className="space-y-4">
            {pendingCourses.map(course => (
              <div key={course.id} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-start space-x-4">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-24 h-24 rounded-lg object-cover"
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{course.title}</h3>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <User size={16} />
                          <span>par {course.instructor}</span>
                          <span>•</span>
                          <span>{course.category}</span>
                          <span>•</span>
                          <span>{course.chapters} chapitres</span>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-lg font-bold text-gray-900">
                          {course.price.toLocaleString()} FCFA
                        </div>
                        <div className="text-sm text-gray-600">{course.duration}</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
                      <Clock size={16} />
                      <span>Soumis le {new Date(course.submittedAt).toLocaleDateString('fr-FR')}</span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => setSelectedContent(course)}
                        className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <Eye size={16} />
                        <span>Prévisualiser</span>
                      </button>
                      
                      <button
                        onClick={() => handleApprove(course.id)}
                        className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                      >
                        <CheckCircle size={16} />
                        <span>Approuver</span>
                      </button>
                      
                      <button
                        onClick={() => handleReject(course.id, 'Contenu non conforme')}
                        className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                      >
                        <XCircle size={16} />
                        <span>Rejeter</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Reported Content */}
        {selectedTab === 'reported' && (
          <div className="space-y-4">
            {reportedContent.map(report => (
              <div key={report.id} className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-red-500">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <img
                      src={report.thumbnail}
                      alt={report.title}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">{report.title}</h3>
                      <p className="text-gray-600 text-sm mb-2">par {report.instructor}</p>
                      <div className="flex items-center space-x-2">
                        <Flag className="text-red-500" size={16} />
                        <span className="text-sm text-red-600 font-medium">{report.reportReason}</span>
                      </div>
                    </div>
                  </div>
                  
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getPriorityColor(report.priority)}`}>
                    {report.priority === 'high' ? 'Urgent' : report.priority === 'medium' ? 'Moyen' : 'Faible'}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    Signalé par {report.reportedBy} • {new Date(report.reportedAt).toLocaleDateString('fr-FR')}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                      <Eye size={16} />
                      <span>Examiner</span>
                    </button>
                    
                    <button className="flex items-center space-x-2 px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                      <CheckCircle size={16} />
                      <span>Valide</span>
                    </button>
                    
                    <button className="flex items-center space-x-2 px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
                      <XCircle size={16} />
                      <span>Supprimer</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {(selectedTab === 'pending' ? pendingCourses : reportedContent).length === 0 && (
          <div className="text-center py-12">
            <AlertTriangle className="mx-auto mb-4 text-gray-400" size={48} />
            <p className="text-gray-500">
              {selectedTab === 'pending' ? 'Aucun cours en attente' : 'Aucun signalement'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentModerationScreen;