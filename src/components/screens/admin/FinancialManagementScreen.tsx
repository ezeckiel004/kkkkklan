import React, { useState } from 'react';
import { ArrowLeft, DollarSign, TrendingUp, Download, RefreshCw, Eye, Filter, Calendar } from 'lucide-react';

interface FinancialManagementScreenProps {
  onBack: () => void;
}

const FinancialManagementScreen: React.FC<FinancialManagementScreenProps> = ({ onBack }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const financialStats = {
    totalRevenue: 45780000,
    monthlyRevenue: 8950000,
    platformCommission: 1790000,
    teacherPayouts: 7160000,
    pendingPayouts: 450000,
    refundsIssued: 125000
  };

  const transactions = [
    {
      id: '1',
      type: 'course_purchase',
      amount: 25000,
      commission: 5000,
      teacherPayout: 20000,
      studentName: 'Aminata Diallo',
      teacherName: 'Dr. Mamadou Keita',
      courseName: 'Mathématiques Niveau BAC',
      date: '2025-01-20T14:30:00Z',
      status: 'completed',
      paymentMethod: 'Orange Money'
    },
    {
      id: '2',
      type: 'course_purchase',
      amount: 18000,
      commission: 3600,
      teacherPayout: 14400,
      studentName: 'Ibrahim Coulibaly',
      teacherName: 'Mme. Fatoumata Diallo',
      courseName: 'Français Communication',
      date: '2025-01-19T10:15:00Z',
      status: 'pending_payout',
      paymentMethod: 'Carte bancaire'
    },
    {
      id: '3',
      type: 'refund',
      amount: -15000,
      commission: -3000,
      teacherPayout: -12000,
      studentName: 'Mariam Traoré',
      teacherName: 'Prof. Seydou Diarra',
      courseName: 'Sciences Physiques',
      date: '2025-01-18T16:45:00Z',
      status: 'refunded',
      paymentMethod: 'Orange Money'
    }
  ];

  const revenueData = [
    { month: 'Jan', revenue: 6200000, commission: 1240000 },
    { month: 'Fév', revenue: 7100000, commission: 1420000 },
    { month: 'Mar', revenue: 7800000, commission: 1560000 },
    { month: 'Avr', revenue: 8200000, commission: 1640000 },
    { month: 'Mai', revenue: 8600000, commission: 1720000 },
    { month: 'Jun', revenue: 8950000, commission: 1790000 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending_payout':
        return 'bg-yellow-100 text-yellow-800';
      case 'refunded':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Complété';
      case 'pending_payout':
        return 'Paiement en attente';
      case 'refunded':
        return 'Remboursé';
      default:
        return 'Inconnu';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft size={24} />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Gestion Financière</h1>
                <p className="text-gray-600">Rapports et transactions</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="7d">7 derniers jours</option>
                <option value="30d">30 derniers jours</option>
                <option value="90d">90 derniers jours</option>
                <option value="1y">1 an</option>
              </select>
              
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                <Download size={16} />
                <span>Exporter</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 pb-20">
        {/* Financial Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Revenus Totaux</p>
                <p className="text-2xl font-bold text-gray-900">{(financialStats.totalRevenue / 1000000).toFixed(1)}M FCFA</p>
                <p className="text-sm text-green-600">+15% ce mois</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="text-green-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Commissions</p>
                <p className="text-2xl font-bold text-gray-900">{(financialStats.platformCommission / 1000000).toFixed(1)}M FCFA</p>
                <p className="text-sm text-blue-600">20% du CA</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="text-blue-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Paiements Enseignants</p>
                <p className="text-2xl font-bold text-gray-900">{(financialStats.teacherPayouts / 1000000).toFixed(1)}M FCFA</p>
                <p className="text-sm text-orange-600">{(financialStats.pendingPayouts / 1000).toFixed(0)}K en attente</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <RefreshCw className="text-orange-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Remboursements</p>
                <p className="text-2xl font-bold text-gray-900">{(financialStats.refundsIssued / 1000).toFixed(0)}K FCFA</p>
                <p className="text-sm text-red-600">0.3% du CA</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <RefreshCw className="text-red-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Chart */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Évolution des Revenus</h2>
            <div className="space-y-4">
              {revenueData.map((data, index) => (
                <div key={data.month} className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-gray-600 w-8">{data.month}</span>
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Revenus</span>
                      <span className="font-medium">{(data.revenue / 1000000).toFixed(1)}M</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${(data.revenue / 10000000) * 100}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Commission</span>
                      <span className="text-gray-500">{(data.commission / 1000000).toFixed(1)}M</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Commission Breakdown */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Répartition des Commissions</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium text-blue-900">Plateforme (20%)</p>
                  <p className="text-sm text-blue-700">Frais de service</p>
                </div>
                <p className="text-xl font-bold text-blue-900">
                  {(financialStats.platformCommission / 1000000).toFixed(1)}M FCFA
                </p>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <div>
                  <p className="font-medium text-green-900">Enseignants (80%)</p>
                  <p className="text-sm text-green-700">Revenus des créateurs</p>
                </div>
                <p className="text-xl font-bold text-green-900">
                  {(financialStats.teacherPayouts / 1000000).toFixed(1)}M FCFA
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Transactions Récentes</h2>
              <div className="flex items-center space-x-2">
                <Filter className="text-gray-400" size={20} />
                <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>Tous les types</option>
                  <option>Achats</option>
                  <option>Remboursements</option>
                  <option>Paiements enseignants</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-6 font-semibold text-gray-900">Transaction</th>
                  <th className="text-left py-3 px-6 font-semibold text-gray-900">Montant</th>
                  <th className="text-left py-3 px-6 font-semibold text-gray-900">Commission</th>
                  <th className="text-left py-3 px-6 font-semibold text-gray-900">Statut</th>
                  <th className="text-left py-3 px-6 font-semibold text-gray-900">Date</th>
                  <th className="text-left py-3 px-6 font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {transactions.map(transaction => (
                  <tr key={transaction.id} className="hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <div>
                        <p className="font-medium text-gray-900">{transaction.courseName}</p>
                        <p className="text-sm text-gray-600">
                          {transaction.studentName} → {transaction.teacherName}
                        </p>
                        <p className="text-xs text-gray-500">{transaction.paymentMethod}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <p className={`font-bold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {transaction.amount > 0 ? '+' : ''}{transaction.amount.toLocaleString()} FCFA
                      </p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="font-medium text-gray-900">
                        {transaction.commission.toLocaleString()} FCFA
                      </p>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(transaction.status)}`}>
                        {getStatusText(transaction.status)}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-sm text-gray-900">
                        {new Date(transaction.date).toLocaleDateString('fr-FR')}
                      </p>
                      <p className="text-xs text-gray-600">
                        {new Date(transaction.date).toLocaleTimeString('fr-FR')}
                      </p>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setSelectedTransaction(transaction)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                          title="Voir détails"
                        >
                          <Eye size={16} />
                        </button>
                        {transaction.status === 'completed' && (
                          <button
                            onClick={() => {
                              setSelectedTransaction(transaction);
                              setShowRefundModal(true);
                            }}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                            title="Rembourser"
                          >
                            <RefreshCw size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Refund Modal */}
      {showRefundModal && selectedTransaction && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Confirmer le remboursement</h3>
            
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <p className="font-medium text-gray-900">{selectedTransaction.courseName}</p>
              <p className="text-sm text-gray-600">Étudiant: {selectedTransaction.studentName}</p>
              <p className="text-lg font-bold text-red-600 mt-2">
                -{selectedTransaction.amount.toLocaleString()} FCFA
              </p>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Raison du remboursement
              </label>
              <textarea
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
                placeholder="Expliquez la raison du remboursement..."
              />
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setShowRefundModal(false);
                  setSelectedTransaction(null);
                }}
                className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>
              <button className="flex-1 py-3 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors">
                Confirmer le remboursement
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FinancialManagementScreen;