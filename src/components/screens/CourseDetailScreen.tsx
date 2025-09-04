import React, { useState } from 'react';
import { ArrowLeft, Play, Pause, SkipBack, SkipForward, Download, BookOpen, CheckCircle2, Circle, Star, Users, Clock } from 'lucide-react';
import { Course } from '../../types';

interface CourseDetailScreenProps {
  course: Course;
  onBack: () => void;
}

const CourseDetailScreen: React.FC<CourseDetailScreenProps> = ({ course, onBack }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(150); // 2h30 en minutes
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState('');
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);

  const lessons = [
    { id: 1, title: 'Introduction à l\'histoire du Mali', duration: '15 min', completed: true },
    { id: 2, title: 'L\'Empire du Mali', duration: '25 min', completed: true },
    { id: 3, title: 'Soundiata Keïta', duration: '20 min', completed: false },
    { id: 4, title: 'L\'époque coloniale', duration: '30 min', completed: false },
    { id: 5, title: 'L\'indépendance', duration: '20 min', completed: false }
  ];

  const quizQuestions = [
    {
      question: 'Qui était le fondateur de l\'Empire du Mali ?',
      options: ['Soundiata Keïta', 'Mansa Moussa', 'Tiramagan', 'Sumanguru'],
      correct: 0
    },
    {
      question: 'En quelle année le Mali a-t-il obtenu son indépendance ?',
      options: ['1958', '1960', '1962', '1965'],
      correct: 1
    }
  ];

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}min` : `${mins}min`;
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
            <h1 className="font-semibold text-gray-800">{course.title}</h1>
            <p className="text-sm text-gray-600">par {course.instructor}</p>
          </div>
          {course.isOfflineAvailable && (
            <button className="p-2 text-green-500">
              <Download size={24} />
            </button>
          )}
        </div>
      </div>

      <div className="p-4 pb-20">
        {/* Video Player */}
        <div className="bg-black rounded-xl overflow-hidden mb-6 aspect-video relative">
          <img 
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="bg-white/20 backdrop-blur-sm rounded-full p-4 hover:bg-white/30 transition-colors"
            >
              {isPlaying ? <Pause className="text-white" size={32} /> : <Play className="text-white ml-1" size={32} />}
            </button>
          </div>
          
          {/* Video Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
            <div className="flex items-center space-x-4 text-white">
              <button><SkipBack size={20} /></button>
              <button onClick={() => setIsPlaying(!isPlaying)}>
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              </button>
              <button><SkipForward size={20} /></button>
              
              <div className="flex-1 mx-4">
                <div className="bg-white/30 rounded-full h-1">
                  <div 
                    className="bg-orange-500 h-1 rounded-full transition-all"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  />
                </div>
              </div>
              
              <span className="text-sm">{formatTime(currentTime)} / {formatTime(duration)}</span>
            </div>
          </div>
        </div>

        {/* Course Info */}
        <div className="bg-white rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Star className="text-yellow-500" size={16} />
                <span>{course.rating}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users size={16} />
                <span>{course.enrolled}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock size={16} />
                <span>{course.duration}</span>
              </div>
            </div>
            <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
              {course.level}
            </span>
          </div>
          
          <p className="text-gray-600 mb-4">{course.description}</p>
          
          <div className="flex space-x-2">
            <button
              onClick={() => setShowNotes(!showNotes)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                showNotes ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <BookOpen size={18} />
              <span>Notes</span>
            </button>
            <button
              onClick={() => setShowQuiz(!showQuiz)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                showQuiz ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <CheckCircle2 size={18} />
              <span>Quiz</span>
            </button>
          </div>
        </div>

        {/* Notes Section */}
        {showNotes && (
          <div className="bg-white rounded-xl p-4 mb-4">
            <h3 className="font-semibold text-gray-800 mb-3">Mes notes</h3>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Prenez vos notes ici..."
              className="w-full h-32 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
            />
            <div className="flex justify-end mt-2">
              <button className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors">
                Sauvegarder
              </button>
            </div>
          </div>
        )}

        {/* Quiz Section */}
        {showQuiz && (
          <div className="bg-white rounded-xl p-4 mb-4">
            <h3 className="font-semibold text-gray-800 mb-4">Quiz - Question {currentQuiz + 1}</h3>
            <div className="mb-4">
              <p className="text-gray-700 mb-4">{quizQuestions[currentQuiz].question}</p>
              <div className="space-y-2">
                {quizQuestions[currentQuiz].options.map((option, index) => (
                  <button
                    key={index}
                    className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex justify-between">
              <button 
                disabled={currentQuiz === 0}
                onClick={() => setCurrentQuiz(Math.max(0, currentQuiz - 1))}
                className="px-4 py-2 text-gray-600 disabled:opacity-50"
              >
                Précédent
              </button>
              <button 
                disabled={currentQuiz === quizQuestions.length - 1}
                onClick={() => setCurrentQuiz(Math.min(quizQuestions.length - 1, currentQuiz + 1))}
                className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50"
              >
                Suivant
              </button>
            </div>
          </div>
        )}

        {/* Lessons List */}
        <div className="bg-white rounded-xl p-4">
          <h3 className="font-semibold text-gray-800 mb-4">Contenu du cours</h3>
          <div className="space-y-3">
            {lessons.map(lesson => (
              <div key={lesson.id} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                {lesson.completed ? (
                  <CheckCircle2 className="text-green-500" size={20} />
                ) : (
                  <Circle className="text-gray-400" size={20} />
                )}
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{lesson.title}</p>
                  <p className="text-sm text-gray-500">{lesson.duration}</p>
                </div>
                <Play className="text-gray-400" size={16} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailScreen;