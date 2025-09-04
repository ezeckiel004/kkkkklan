import React, { useState } from 'react';
import { ArrowLeft, DollarSign, Eye, Edit3, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface PricingManagementScreenProps {
  onBack: () => void;
}

const PricingManagementScreen: React.FC<PricingManagementScreenProps> = ({ onBack }) => {
  const [courses, setCourses] = useState([
    {
      id: '1',
      title: 'Histoire du Mali',
      currentPrice: 15000,
      suggestedPrice: 18000,
      status: 'published',
      sales: 234,
      revenue: 3510000,
      chapters: 5,
      lastUpdated: '2025-01-10'
    },
    {
      id: '2',
      title: 'Mathématiques Niveau BAC',
      currentPrice: 25000,
      suggestedPrice: 22000,
      status: 'pending',
      sales: 0,
      revenue: 0,
      chapters: 8,
      lastUpdated: '2025-01-15'
    },
    {
      id: '3',
      title: 'Français Communication',
      currentPrice: 0,
      suggestedPrice: 12000,
      status: 'draft',
      sales: 0,
      revenue: 0,
      chapters: 3,
      lastUpdated: '2025-01-12'
    }
  ]);

  const [editingCourse, setEditingCourse] = useState<string | null>(null);
  const [newPrice, setNewPrice] = useState(0);
  const [showBulkEdit, setShowBulkEdit] = useState(false);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'published':
        return <CheckCircle className="text-green-500" size={16} />;
      case 'pending':
        return <Clock className="text-yellow-500" size={16} />;
      case 'draft':
        return <Edit3 className="text-gray-500" size={16} />;
      default:
        return <XCircle className="text-red-500" size={16} />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'published':
        return 'Publié';
      case 'pending':
        return 'En attente';
      case 'draft':
        return 'Brouillon';
      default:
        return 'Rejeté';
    }
  };

  const handlePriceUpdate = (courseId: string) => {
    setCourses(courses.map(course => 
      course.id === courseId 
        ? { ...course, currentPrice: newPrice, status: 'pending' }
        : course
    ));
    setEditingCourse(null);
    setNewPrice(0);
  };

  const submitForModeration = (courseId: string) => {
    setCourses(courses.map(course => 
      course.id === courseId 
        ? { ...course, status: 'pending' }
        : course
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4 sticky top-0 z-40">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="p-2">
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-gray-800">Gestion des prix</h1>
            <p className="text-sm text-gray-600">Gérez les prix de vos cours</p>
          </div>
          <button
            onClick={() => setShowBulkEdit(!showBulkEdit)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
          >
            Modification groupée
          </button>
        </div>
      </div>

      <div className="p-4 pb-20">
        {/* Revenue Summary */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-6 mb-6 text-white">
          <h2 className="text-lg font-bold mb-4">Résumé des revenus</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-2xl font-bold">3,510,000 FCFA</div>
              <div className="text-green-100 text-sm">Revenus totaux</div>
            </div>
            <div>
              <div className="text-2xl font-bold">234</div>
              <div className="text-green-100 text-sm">Ventes totales</div>
            </div>
          </div>
        </div>

        {/* Pricing Recommendations */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Recommandations de prix</h2>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="text-blue-500 flex-shrink-0 mt-0.5" size={20} />
              <div>
                <h3 className="font-medium text-blue-800 mb-1">Optimisation suggérée</h3>
                <p className="text-blue-700 text-sm mb-2">
                  Basé sur l'analyse du marché et de vos performances, nous recommandons d'ajuster certains prix.
                </p>
                <ul className="text-blue-700 text-sm space-y-1">
                  <li>• Histoire du Mali: +3,000 FCFA (demande élevée)</li>
                  <li>• Mathématiques: -3,000 FCFA (améliorer la compétitivité)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Course List */}
        <div className="space-y-4">
          {courses.map(course => (
            <div key={course.id} className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 mb-1">{course.title}</h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    {getStatusIcon(course.status)}
                    <span>{getStatusText(course.status)}</span>
                    <span>•</span>
                    <span>{course.chapters} chapitres</span>
                  </div>
                </div>
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <Eye size={18} />
                </button>
              </div>

              {/* Price Section */}
              <div className="bg-gray-50 rounded-lg p-3 mb-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Prix actuel</span>
                  {editingCourse === course.id ? (
                    <div className="flex items-center space-x-2">
                      <input
                        type="number"
                        value={newPrice}
                        onChange={(e) => setNewPrice(parseInt(e.target.value) || 0)}
                        className="w-24 px-2 py-1 border border-gray-300 rounded text-sm"
                        placeholder="Prix"
                      />
                      <button
                        onClick={() => handlePriceUpdate(course.id)}
                        className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
                      >
                        ✓
                      </button>
                      <button
                        onClick={() => setEditingCourse(null)}
                        className="px-3 py-1 bg-gray-500 text-white rounded text-sm hover:bg-gray-600"
                      >
                        ×
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-lg">
                        {course.currentPrice === 0 ? 'Gratuit' : `${course.currentPrice.toLocaleString()} FCFA`}
                      </span>
                      <button
                        onClick={() => {
                          setEditingCourse(course.id);
                          setNewPrice(course.currentPrice);
                        }}
                        className="p-1 text-blue-500 hover:bg-blue-50 rounded"
                      >
                        <Edit3 size={14} />
                      </button>
                    </div>
                  )}
                </div>

                {course.suggestedPrice !== course.currentPrice && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Prix suggéré</span>
                    <span className="text-blue-600 font-medium">
                      {course.suggestedPrice.toLocaleString()} FCFA
                    </span>
                  </div>
                )}
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div className="text-center">
                  <div className="text-lg font-bold text-gray-800">{course.sales}</div>
                  <div className="text-sm text-gray-600">Ventes</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600">
                    {course.revenue.toLocaleString()} FCFA
                  </div>
                  <div className="text-sm text-gray-600">Revenus</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                {course.status === 'draft' && (
                  <button
                    onClick={() => submitForModeration(course.id)}
                    className="flex-1 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
                  >
                    Soumettre pour modération
                  </button>
                )}
                
                {course.status === 'pending' && (
                  <div className="flex-1 py-2 bg-yellow-100 text-yellow-800 rounded-lg text-sm font-medium text-center">
                    En attente de modération
                  </div>
                )}

                {course.status === 'published' && (
                  <button className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                    Modifier le cours
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bulk Edit Modal */}
        {showBulkEdit && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-6 max-w-md w-full">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Modification groupée</h3>
                <button
                  onClick={() => setShowBulkEdit(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Appliquer une remise (%)
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: 10"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ou ajuster de (FCFA)
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: +5000 ou -3000"
                  />
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowBulkEdit(false)}
                    className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                  >
                    Annuler
                  </button>
                  <button className="flex-1 py-3 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition-colors">
                    Appliquer
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PricingManagementScreen;