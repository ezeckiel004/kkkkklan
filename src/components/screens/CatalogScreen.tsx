import React, { useState } from 'react';
import { Search, Filter, Star, Users, Clock, Download, ArrowLeft } from 'lucide-react';
import { mockCourses } from '../../data/mockData';
import { Course } from '../../types';

interface CatalogScreenProps {
  onBack: () => void;
  onCourseSelect: (course: Course) => void;
}

const CatalogScreen: React.FC<CatalogScreenProps> = ({ onBack, onCourseSelect }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [selectedLevel, setSelectedLevel] = useState('Tous');
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['Tous', 'Histoire', 'Mathématiques', 'Langues', 'Sciences'];
  const levels = ['Tous', 'Débutant', 'Intermédiaire', 'Avancé'];

  const filteredCourses = mockCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Tous' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'Tous' || course.level === selectedLevel;
    
    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4 sticky top-0 z-40">
        <div className="flex items-center space-x-4 mb-4">
          <button onClick={onBack} className="p-2">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg sm:text-xl font-bold text-gray-800">Catalogue des cours</h1>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Rechercher un cours..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-12 py-2 sm:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm sm:text-base"
          />
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1"
          >
            <Filter size={20} className={`${showFilters ? 'text-orange-500' : 'text-gray-400'}`} />
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Catégorie</p>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Niveau</p>
              <div className="flex flex-wrap gap-2">
                {levels.map(level => (
                  <button
                    key={level}
                    onClick={() => setSelectedLevel(level)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      selectedLevel === level
                        ? 'bg-success text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Course List */}
      <div className="p-4 pb-20">
        <div className="space-y-4">
          {filteredCourses.map(course => (
            <div
              key={course.id}
              onClick={() => onCourseSelect(course)}
              className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full sm:w-32 h-32 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1 text-base sm:text-lg">{course.title}</h3>
                      <p className="text-gray-600 text-sm mb-2 line-clamp-2">{course.description}</p>
                      <p className="text-gray-500 text-sm">par {course.instructor}</p>
                    </div>
                    {course.isOfflineAvailable && (
                      <Download className="text-green-500 flex-shrink-0 ml-2" size={16} />
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-3 space-y-3 sm:space-y-0">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Star className="text-yellow-500" size={14} />
                        <span>{course.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users size={14} />
                        <span>{course.enrolled}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock size={14} />
                        <span>{course.duration}</span>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-base sm:text-lg font-bold text-primary-500">{course.price.toLocaleString()} FCFA</div>
                      <div className="text-xs text-gray-500">{course.level}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-2">
              <Search size={48} className="mx-auto" />
            </div>
            <p className="text-gray-500 text-sm sm:text-base">Aucun cours trouvé pour votre recherche</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CatalogScreen;