import React, { useState } from 'react';
import { ArrowLeft, Search, Filter, MessageSquare, Clock, CheckCircle, AlertTriangle, User, Send, Paperclip } from 'lucide-react';

interface SupportTicketsScreenProps {
  onBack: () => void;
}

const SupportTicketsScreen: React.FC<SupportTicketsScreenProps> = ({ onBack }) => {
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [responseText, setResponseText] = useState('');

  const tickets = [
    {
      id: '1',
      title: 'Problème de paiement Orange Money',
      description: 'Je n\'arrive pas à finaliser mon paiement avec Orange Money pour le cours de mathématiques.',
      user: {
        name: 'Aminata Diallo',
        email: 'aminata.diallo@email.com',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100'
      },
      priority: 'high',
      status: 'open',
      category: 'payment',
      createdAt: '2025-01-20T09:30:00Z',
      lastUpdate: '2025-01-20T09:30:00Z',
      responses: []
    },
    {
      id: '2',
      title: 'Vidéo ne se charge pas',
      description: 'Les vidéos du cours d\'histoire ne se chargent pas sur mon téléphone. J\'ai essayé plusieurs fois.',
      user: {
        name: 'Ibrahim Keita',
        email: 'ibrahim.keita@email.com',
        avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100'
      },
      priority: 'medium',
      status: 'in_progress',
      category: 'technical',
      createdAt: '2025-01-19T14:15:00Z',
      lastUpdate: '2025-01-19T16:30:00Z',
      responses: [
        {
          id: '1',
          author: 'Support KALAN',
          message: 'Bonjour Ibrahim, pouvez-vous nous indiquer le modèle de votre téléphone ?',
          timestamp: '2025-01-19T15:00:00Z'
        }
      ]
    },
    {
      id: '3',
      title: 'Demande de remboursement',
      description: 'Je souhaite être remboursé pour le cours de sciences que j\'ai acheté par erreur.',
      user: {
        name: 'Fatoumata Sanogo',
        email: 'fatoumata.sanogo@email.com',
        avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100'
      },
      priority: 'low',
      status: 'resolved',
      category: 'refund',
      createdAt: '2025-01-18T11:00:00Z',
      lastUpdate: '2025-01-18T17:45:00Z',
      responses: [
        {
          id: '1',
          author: 'Support KALAN',
          message: 'Votre demande de remboursement a été traitée. Le montant sera crédité sous 3-5 jours ouvrables.',
          timestamp: '2025-01-18T17:45:00Z'
        }
      ]
    }
  ];

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ticket.user.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = selectedPriority === 'all' || ticket.priority === selectedPriority;
    const matchesStatus = selectedStatus === 'all' || ticket.status === selectedStatus;
    
    return matchesSearch && matchesPriority && matchesStatus;
  });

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-blue-100 text-blue-800';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      case 'closed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'open':
        return 'Ouvert';
      case 'in_progress':
        return 'En cours';
      case 'resolved':
        return 'Résolu';
      case 'closed':
        return 'Fermé';
      default:
        return 'Inconnu';
    }
  };

  const sendResponse = () => {
    if (responseText.trim() && selectedTicket) {
      console.log('Sending response to ticket:', selectedTicket.id, responseText);
      setResponseText('');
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
              <h1 className="text-2xl font-bold text-gray-900">Support Tickets</h1>
              <p className="text-gray-600">{filteredTickets.length} tickets trouvés</p>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher un ticket..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Toutes priorités</option>
              <option value="high">Urgent</option>
              <option value="medium">Moyen</option>
              <option value="low">Faible</option>
            </select>
            
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Tous statuts</option>
              <option value="open">Ouverts</option>
              <option value="in_progress">En cours</option>
              <option value="resolved">Résolus</option>
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 pb-20">
        {/* Tickets List */}
        <div className="space-y-4">
          {filteredTickets.map(ticket => (
            <div key={ticket.id} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <img
                    src={ticket.user.avatar}
                    alt={ticket.user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{ticket.title}</h3>
                    <p className="text-gray-600 text-sm mb-2">{ticket.description}</p>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <User size={14} />
                      <span>{ticket.user.name}</span>
                      <span>•</span>
                      <Clock size={14} />
                      <span>{new Date(ticket.createdAt).toLocaleDateString('fr-FR')}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col items-end space-y-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getPriorityColor(ticket.priority)}`}>
                    {ticket.priority === 'high' ? 'Urgent' : ticket.priority === 'medium' ? 'Moyen' : 'Faible'}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(ticket.status)}`}>
                    {getStatusText(ticket.status)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MessageSquare size={16} />
                  <span>{ticket.responses.length} réponse(s)</span>
                </div>
                
                <button
                  onClick={() => setSelectedTicket(ticket)}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  <MessageSquare size={16} />
                  <span>Répondre</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredTickets.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="mx-auto mb-4 text-gray-400" size={48} />
            <p className="text-gray-500">Aucun ticket trouvé</p>
          </div>
        )}
      </div>

      {/* Ticket Detail Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{selectedTicket.title}</h2>
                  <p className="text-gray-600">Ticket #{selectedTicket.id}</p>
                </div>
                <button
                  onClick={() => setSelectedTicket(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6">
              {/* Original Message */}
              <div className="mb-6">
                <div className="flex items-start space-x-3">
                  <img
                    src={selectedTicket.user.avatar}
                    alt={selectedTicket.user.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1 bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="font-medium text-gray-900">{selectedTicket.user.name}</span>
                      <span className="text-sm text-gray-500">
                        {new Date(selectedTicket.createdAt).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                    <p className="text-gray-700">{selectedTicket.description}</p>
                  </div>
                </div>
              </div>

              {/* Responses */}
              {selectedTicket.responses.map(response => (
                <div key={response.id} className="mb-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                      <MessageSquare className="text-white" size={16} />
                    </div>
                    <div className="flex-1 bg-blue-50 rounded-lg p-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-medium text-blue-900">{response.author}</span>
                        <span className="text-sm text-blue-600">
                          {new Date(response.timestamp).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                      <p className="text-blue-800">{response.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Response Input */}
            <div className="p-6 border-t border-gray-200">
              <div className="space-y-4">
                <textarea
                  value={responseText}
                  onChange={(e) => setResponseText(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Tapez votre réponse..."
                />
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg">
                      <Paperclip size={20} />
                    </button>
                    
                    <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                      <option value="in_progress">Marquer en cours</option>
                      <option value="resolved">Marquer résolu</option>
                      <option value="closed">Fermer le ticket</option>
                    </select>
                  </div>
                  
                  <button
                    onClick={sendResponse}
                    disabled={!responseText.trim()}
                    className="flex items-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send size={16} />
                    <span>Envoyer</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SupportTicketsScreen;