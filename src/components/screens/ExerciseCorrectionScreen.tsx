import React, { useState } from 'react';
import { ArrowLeft, Search, Filter, Star, Clock, CheckCircle, AlertCircle, Eye, MessageSquare, Download } from 'lucide-react';
import { mockSubmissions } from '../../data/mockData';

interface ExerciseCorrectionScreenProps {
  onBack: () => void;
}

const ExerciseCorrectionScreen: React.FC<ExerciseCorrectionScreenProps> = ({ onBack }) => {
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentScore, setCurrentScore] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [annotations, setAnnotations] = useState([]);

  const submissions = mockSubmissions;

  const filteredSubmissions = submissions.filter(submission => {
    const matchesSearch = submission.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         submission.exerciseTitle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || submission.status === filter;
    return matchesSearch && matchesFilter;
  });

  const handleGradeSubmission = (submissionId: string, score: number, feedbackText: string) => {
    // Update submission with grade and feedback
    console.log('Grading submission:', submissionId, score, feedbackText);
    setSelectedSubmission(null);
    setCurrentScore(0);
    setFeedback('');
  };

  const renderSubmissionDetail = (submission: any) => {
    const questions = [
      {
        id: 1,
        question: 'Qui était le fondateur de l\'Empire du Mali ?',
        options: ['Soundiata Keïta', 'Mansa Moussa', 'Tiramagan', 'Sumanguru'],
        correctAnswer: 0,
        studentAnswer: 0,
        isCorrect: true
      },
      {
        id: 2,
        question: 'En quelle année le Mali a-t-il obtenu son indépendance ?',
        options: ['1958', '1960', '1962', '1965'],
        correctAnswer: 1,
        studentAnswer: 2,
        isCorrect: false
      },
      {
        id: 3,
        question: 'Quelle était la capitale de l\'Empire du Mali ?',
        options: ['Tombouctou', 'Niani', 'Gao', 'Djenné'],
        correctAnswer: 1,
        studentAnswer: 1,
        isCorrect: true
      },
      {
        id: 4,
        question: 'Quel fleuve traverse le Mali ?',
        options: ['Niger', 'Sénégal', 'Volta', 'Gambie'],
        correctAnswer: 0,
        studentAnswer: 0,
        isCorrect: true
      }
    ];

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-800">{submission.exerciseTitle}</h2>
                <p className="text-gray-600">par {submission.studentName}</p>
              </div>
              <button
                onClick={() => setSelectedSubmission(null)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                ×
              </button>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 text-sm text-gray-600">
              <span>Soumis le {new Date(submission.submittedAt).toLocaleDateString('fr-FR')}</span>
              <span>•</span>
              <span>{submission.maxScore} points maximum</span>
            </div>
          </div>

          {/* Questions and Answers */}
          <div className="p-6">
            <div className="space-y-6">
              {questions.map((q, index) => (
                <div key={q.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-medium text-gray-800">Question {index + 1}</h3>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      q.isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {q.isCorrect ? 'Correct' : 'Incorrect'}
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-3">{q.question}</p>
                  
                  <div className="space-y-2">
                    {q.options.map((option, optionIndex) => (
                      <div
                        key={optionIndex}
                        className={`p-2 rounded-lg border ${
                          optionIndex === q.correctAnswer
                            ? 'border-green-500 bg-green-50'
                            : optionIndex === q.studentAnswer && !q.isCorrect
                            ? 'border-red-500 bg-red-50'
                            : 'border-gray-200'
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <div className={`w-4 h-4 rounded-full border-2 ${
                            optionIndex === q.studentAnswer
                              ? 'border-blue-500 bg-blue-500'
                              : 'border-gray-300'
                          }`}>
                            {optionIndex === q.studentAnswer && (
                              <div className="w-full h-full rounded-full bg-white scale-50"></div>
                            )}
                          </div>
                          <span className="text-sm">{option}</span>
                          {optionIndex === q.correctAnswer && (
                            <CheckCircle className="text-green-500 ml-auto" size={16} />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Grading Section */}
            <div className="mt-8 bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-4">Notation et commentaires</h3>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Score (sur {submission.maxScore})
                  </label>
                  <input
                    type="number"
                    min="0"
                    max={submission.maxScore}
                    value={currentScore}
                    onChange={(e) => setCurrentScore(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Note (sur 5 étoiles)
                  </label>
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        className={`${
                          star <= Math.ceil((currentScore / submission.maxScore) * 5)
                            ? 'text-yellow-500'
                            : 'text-gray-300'
                        }`}
                      >
                        <Star size={20} fill="currentColor" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Commentaires pour l'étudiant
                </label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Ajoutez vos commentaires et suggestions..."
                />
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setSelectedSubmission(null)}
                  className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={() => handleGradeSubmission(submission.id, currentScore, feedback)}
                  className="flex-1 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors"
                >
                  Valider la notation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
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
            <h1 className="text-xl font-bold text-gray-800">Correction d'exercices</h1>
            <p className="text-sm text-gray-600">
              {filteredSubmissions.filter(s => s.status === 'pending').length} exercices en attente
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mt-4 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Rechercher par étudiant ou exercice..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex space-x-2">
            {[
              { id: 'all', label: 'Tous', count: submissions.length },
              { id: 'pending', label: 'En attente', count: submissions.filter(s => s.status === 'pending').length },
              { id: 'graded', label: 'Corrigés', count: submissions.filter(s => s.status === 'graded').length }
            ].map(filterOption => (
              <button
                key={filterOption.id}
                onClick={() => setFilter(filterOption.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === filterOption.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {filterOption.label} ({filterOption.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 pb-20">
        {/* Submissions List */}
        <div className="space-y-4">
          {filteredSubmissions.map(submission => (
            <div key={submission.id} className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-start space-x-4">
                <img
                  src={submission.studentAvatar}
                  alt={submission.studentName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-800">{submission.studentName}</h3>
                      <p className="text-gray-600 text-sm">{submission.exerciseTitle}</p>
                    </div>
                    
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                      submission.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {submission.status === 'pending' ? 'En attente' : 'Corrigé'}
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center space-x-1">
                      <Clock size={14} />
                      <span>{new Date(submission.submittedAt).toLocaleDateString('fr-FR')}</span>
                    </div>
                    
                    {submission.status === 'graded' && (
                      <div className="flex items-center space-x-1">
                        <Star className="text-yellow-500" size={14} />
                        <span>{submission.score}/{submission.maxScore}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setSelectedSubmission(submission)}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
                    >
                      <Eye size={16} />
                      <span>{submission.status === 'pending' ? 'Corriger' : 'Voir détails'}</span>
                    </button>
                    
                    <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                      <MessageSquare size={16} />
                      <span>Message</span>
                    </button>
                    
                    <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg">
                      <Download size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredSubmissions.length === 0 && (
          <div className="text-center py-12">
            <AlertCircle className="mx-auto mb-4 text-gray-400" size={48} />
            <p className="text-gray-500">Aucun exercice trouvé</p>
          </div>
        )}

        {/* Quick Stats */}
        <div className="bg-white rounded-xl p-4 mt-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Statistiques de correction</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500">
                {submissions.filter(s => s.status === 'pending').length}
              </div>
              <div className="text-sm text-gray-600">En attente</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500">
                {submissions.filter(s => s.status === 'graded').length}
              </div>
              <div className="text-sm text-gray-600">Corrigés</div>
            </div>
          </div>
        </div>
      </div>

      {/* Submission Detail Modal */}
      {selectedSubmission && renderSubmissionDetail(selectedSubmission)}
    </div>
  );
};

export default ExerciseCorrectionScreen;