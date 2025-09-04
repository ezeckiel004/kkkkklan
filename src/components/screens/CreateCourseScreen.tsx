import React, { useState } from 'react';
import { ArrowLeft, Upload, Plus, Play, FileText, Video, Image, Trash2, Eye } from 'lucide-react';

interface CreateCourseScreenProps {
  onBack: () => void;
}

const CreateCourseScreen: React.FC<CreateCourseScreenProps> = ({ onBack }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [courseData, setCourseData] = useState({
    title: '',
    description: '',
    category: '',
    level: 'Débutant',
    price: 0,
    isFree: false
  });
  const [chapters, setChapters] = useState([
    { id: '1', title: '', description: '', videoFile: null, pdfFile: null, exercises: [] }
  ]);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showPreview, setShowPreview] = useState(false);

  const categories = ['Histoire', 'Mathématiques', 'Sciences', 'Langues', 'Informatique'];
  const levels = ['Débutant', 'Intermédiaire', 'Avancé'];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent, chapterIndex: number, fileType: 'video' | 'pdf') => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      simulateUpload(files[0], chapterIndex, fileType);
    }
  };

  const simulateUpload = (file: File, chapterIndex: number, fileType: 'video' | 'pdf') => {
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          // Update chapter with file
          const updatedChapters = [...chapters];
          updatedChapters[chapterIndex] = {
            ...updatedChapters[chapterIndex],
            [fileType + 'File']: file
          };
          setChapters(updatedChapters);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const addChapter = () => {
    setChapters([...chapters, {
      id: Date.now().toString(),
      title: '',
      description: '',
      videoFile: null,
      pdfFile: null,
      exercises: []
    }]);
  };

  const removeChapter = (index: number) => {
    if (chapters.length > 1) {
      setChapters(chapters.filter((_, i) => i !== index));
    }
  };

  const addExercise = (chapterIndex: number) => {
    const updatedChapters = [...chapters];
    updatedChapters[chapterIndex].exercises.push({
      id: Date.now().toString(),
      type: 'mcq',
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
      points: 1
    });
    setChapters(updatedChapters);
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Titre du cours</label>
        <input
          type="text"
          value={courseData.title}
          onChange={(e) => setCourseData({...courseData, title: e.target.value})}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Ex: Histoire du Mali - Niveau débutant"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
        <textarea
          value={courseData.description}
          onChange={(e) => setCourseData({...courseData, description: e.target.value})}
          rows={4}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          placeholder="Décrivez votre cours en détail..."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Catégorie</label>
          <select
            value={courseData.category}
            onChange={(e) => setCourseData({...courseData, category: e.target.value})}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Choisir...</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Niveau</label>
          <select
            value={courseData.level}
            onChange={(e) => setCourseData({...courseData, level: e.target.value})}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {levels.map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <div className="flex items-center space-x-3 mb-3">
          <input
            type="checkbox"
            id="isFree"
            checked={courseData.isFree}
            onChange={(e) => setCourseData({...courseData, isFree: e.target.checked})}
            className="w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
          />
          <label htmlFor="isFree" className="text-sm font-medium text-gray-700">
            Cours gratuit
          </label>
        </div>
        
        {!courseData.isFree && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Prix (FCFA)</label>
            <input
              type="number"
              value={courseData.price}
              onChange={(e) => setCourseData({...courseData, price: parseInt(e.target.value) || 0})}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="25000"
            />
          </div>
        )}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      {chapters.map((chapter, chapterIndex) => (
        <div key={chapter.id} className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Chapitre {chapterIndex + 1}</h3>
            {chapters.length > 1 && (
              <button
                onClick={() => removeChapter(chapterIndex)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
              >
                <Trash2 size={18} />
              </button>
            )}
          </div>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Titre du chapitre"
              value={chapter.title}
              onChange={(e) => {
                const updated = [...chapters];
                updated[chapterIndex].title = e.target.value;
                setChapters(updated);
              }}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />

            <textarea
              placeholder="Description du chapitre"
              value={chapter.description}
              onChange={(e) => {
                const updated = [...chapters];
                updated[chapterIndex].description = e.target.value;
                setChapters(updated);
              }}
              rows={2}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />

            {/* File Upload Areas */}
            <div className="grid grid-cols-2 gap-4">
              {/* Video Upload */}
              <div
                className={`border-2 border-dashed rounded-xl p-4 text-center transition-colors ${
                  dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={(e) => handleDrop(e, chapterIndex, 'video')}
              >
                <Video className="mx-auto mb-2 text-gray-400" size={32} />
                <p className="text-sm text-gray-600 mb-2">Glissez votre vidéo ici</p>
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => e.files && simulateUpload(e.files[0], chapterIndex, 'video')}
                  className="hidden"
                  id={`video-${chapterIndex}`}
                />
                <label
                  htmlFor={`video-${chapterIndex}`}
                  className="text-blue-500 text-sm cursor-pointer hover:text-blue-600"
                >
                  ou cliquez pour parcourir
                </label>
                {chapter.videoFile && (
                  <div className="mt-2 text-green-600 text-sm">
                    ✓ {chapter.videoFile.name}
                  </div>
                )}
              </div>

              {/* PDF Upload */}
              <div
                className={`border-2 border-dashed rounded-xl p-4 text-center transition-colors ${
                  dragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={(e) => handleDrop(e, chapterIndex, 'pdf')}
              >
                <FileText className="mx-auto mb-2 text-gray-400" size={32} />
                <p className="text-sm text-gray-600 mb-2">Glissez votre PDF ici</p>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => e.files && simulateUpload(e.files[0], chapterIndex, 'pdf')}
                  className="hidden"
                  id={`pdf-${chapterIndex}`}
                />
                <label
                  htmlFor={`pdf-${chapterIndex}`}
                  className="text-blue-500 text-sm cursor-pointer hover:text-blue-600"
                >
                  ou cliquez pour parcourir
                </label>
                {chapter.pdfFile && (
                  <div className="mt-2 text-green-600 text-sm">
                    ✓ {chapter.pdfFile.name}
                  </div>
                )}
              </div>
            </div>

            {/* Upload Progress */}
            {uploadProgress > 0 && uploadProgress < 100 && (
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            )}

            {/* Exercises */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-700">Exercices</h4>
                <button
                  onClick={() => addExercise(chapterIndex)}
                  className="flex items-center space-x-1 text-blue-500 text-sm hover:text-blue-600"
                >
                  <Plus size={16} />
                  <span>Ajouter</span>
                </button>
              </div>

              {chapter.exercises.map((exercise, exerciseIndex) => (
                <div key={exercise.id} className="bg-white rounded-lg p-3 mb-3">
                  <input
                    type="text"
                    placeholder="Question"
                    value={exercise.question}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm mb-2"
                  />
                  {exercise.type === 'mcq' && exercise.options && (
                    <div className="space-y-1">
                      {exercise.options.map((option, optionIndex) => (
                        <input
                          key={optionIndex}
                          type="text"
                          placeholder={`Option ${optionIndex + 1}`}
                          value={option}
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={addChapter}
        className="w-full flex items-center justify-center space-x-2 py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-gray-400 hover:text-gray-700 transition-colors"
      >
        <Plus size={20} />
        <span>Ajouter un chapitre</span>
      </button>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 rounded-xl p-4">
        <h3 className="text-lg font-semibold text-blue-800 mb-2">Aperçu du cours</h3>
        <div className="space-y-3">
          <div>
            <span className="text-sm font-medium text-blue-700">Titre:</span>
            <p className="text-blue-800">{courseData.title || 'Non défini'}</p>
          </div>
          <div>
            <span className="text-sm font-medium text-blue-700">Catégorie:</span>
            <p className="text-blue-800">{courseData.category || 'Non définie'}</p>
          </div>
          <div>
            <span className="text-sm font-medium text-blue-700">Prix:</span>
            <p className="text-blue-800">
              {courseData.isFree ? 'Gratuit' : `${courseData.price.toLocaleString()} FCFA`}
            </p>
          </div>
          <div>
            <span className="text-sm font-medium text-blue-700">Chapitres:</span>
            <p className="text-blue-800">{chapters.length} chapitre(s)</p>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-white text-sm">!</span>
          </div>
          <div>
            <h4 className="font-medium text-yellow-800 mb-1">Processus de modération</h4>
            <p className="text-yellow-700 text-sm">
              Votre cours sera examiné par notre équipe avant publication. 
              Ce processus prend généralement 24-48 heures.
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={() => setShowPreview(true)}
        className="w-full flex items-center justify-center space-x-2 py-3 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors"
      >
        <Eye size={20} />
        <span>Prévisualiser le cours</span>
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4 sticky top-0 z-40">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="p-2">
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-gray-800">Créer un cours</h1>
            <p className="text-sm text-gray-600">Étape {currentStep} sur 3</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex space-x-2">
            {[1, 2, 3].map(step => (
              <div
                key={step}
                className={`flex-1 h-2 rounded-full ${
                  step <= currentStep ? 'bg-blue-500' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 pb-20">
        {/* Step Content */}
        <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex space-x-4">
          {currentStep > 1 && (
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="flex-1 py-3 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              Précédent
            </button>
          )}
          
          {currentStep < 3 ? (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              className="flex-1 py-3 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition-colors"
            >
              Suivant
            </button>
          ) : (
            <button className="flex-1 py-3 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition-colors">
              Soumettre pour modération
            </button>
          )}
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Aperçu du cours</h3>
              <button
                onClick={() => setShowPreview(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                <Play className="text-gray-400" size={48} />
              </div>
              
              <div>
                <h4 className="font-bold text-lg">{courseData.title}</h4>
                <p className="text-gray-600 text-sm mt-1">{courseData.description}</p>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                  {courseData.category}
                </span>
                <span className="font-bold text-green-600">
                  {courseData.isFree ? 'Gratuit' : `${courseData.price.toLocaleString()} FCFA`}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateCourseScreen;