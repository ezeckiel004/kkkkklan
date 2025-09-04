import React, { useState } from 'react';
import { Play, Users, BookOpen, Award, Star, Download, ChevronRight, Zap, Shield, Globe, Smartphone, Settings } from 'lucide-react';
import logo from '../../assets/KALAN.png';
interface HomeScreenProps {
  onScreenChange: (screen: string) => void;
  onAuthAction: (action: 'login' | 'register') => void;
  onRoleSelect?: (role: 'student' | 'teacher') => void;
  isAuthenticated?: boolean;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onScreenChange, onAuthAction, onRoleSelect, isAuthenticated = false }) => {
  const [showRoleSelection, setShowRoleSelection] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminCredentials, setAdminCredentials] = useState({ username: '', password: '' });
  const [adminClickCount, setAdminClickCount] = useState(0);

  const handleGetStarted = () => {
    setShowRoleSelection(true);
  };

  const handleRoleSelection = (role: 'student' | 'teacher') => {
    onRoleSelect?.(role);
    onAuthAction('register');
  };

  const handleLogoClick = () => {
    setAdminClickCount(prev => prev + 1);
    if (adminClickCount >= 4) {
      setShowAdminLogin(true);
      setAdminClickCount(0);
    }
    setTimeout(() => setAdminClickCount(0), 3000);
  };

  const handleAdminLogin = () => {
    if (adminCredentials.username === 'admin' && adminCredentials.password === 'admin') {
      onScreenChange('admin-dashboard');
      setShowAdminLogin(false);
      setAdminCredentials({ username: '', password: '' });
    }
  };
  const features = [
    {
      icon: BookOpen,
      title: 'Cours de qualité',
      description: 'Des contenus pédagogiques adaptés au système éducatif malien'
    },
    {
      icon: Users,
      title: 'Professeurs experts',
      description: 'Apprenez avec les meilleurs enseignants du Mali'
    },
    {
      icon: Smartphone,
      title: 'Accessible partout',
      description: 'Étudiez où vous voulez, quand vous voulez'
    },
    {
      icon: Download,
      title: 'Mode hors ligne',
      description: 'Téléchargez vos cours pour étudier sans internet'
    },
    {
      icon: Shield,
      title: 'Paiement sécurisé',
      description: 'Orange Money et autres moyens de paiement locaux'
    },
    {
      icon: Award,
      title: 'Certificats',
      description: 'Obtenez des certificats reconnus à la fin de vos cours'
    }
  ];

  const testimonials = [
    {
      name: 'Aminata Traoré',
      role: 'Étudiante en Terminale',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
      comment: 'Grâce à KALAN, j\'ai pu améliorer mes notes en mathématiques. Les explications sont claires et adaptées.',
      rating: 5
    },
    {
      name: 'Ibrahim Keita',
      role: 'Professeur d\'Histoire',
      avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=200',
      comment: 'Une plateforme excellente pour partager mes connaissances et aider les étudiants maliens.',
      rating: 5
    },
    {
      name: 'Fatoumata Diallo',
      role: 'Étudiante en Licence',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
      comment: 'Le mode hors ligne est parfait pour étudier même sans connexion internet stable.',
      rating: 5
    }
  ];

  const subjects = [
    { name: 'Mathématiques', courses: 45, icon: '📊' },
    { name: 'Histoire', courses: 32, icon: '📚' },
    { name: 'Français', courses: 28, icon: '📝' },
    { name: 'Sciences', courses: 38, icon: '🔬' },
    { name: 'Anglais', courses: 25, icon: '🌍' },
    { name: 'Informatique', courses: 22, icon: '💻' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-500 via-primary-600 to-primary-700 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute top-32 right-20 w-24 h-24 bg-white rounded-full"></div>
          <div className="absolute bottom-20 left-32 w-40 h-40 bg-white rounded-full"></div>
        </div>

        <div className="relative z-10 p-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <button 
                onClick={handleLogoClick}
                className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <img src={logo} alt="Logo de KALAN" className="w-12 h-12" />
              </button>
              <div>
                <span className="text-white font-bold text-2xl">KALAN</span>
                <p className="text-white/80 text-sm">Éducation Mali</p>
              </div>
            </div>
            {!isAuthenticated && (
              <button
                onClick={() => onAuthAction('login')}
                className="text-white/90 hover:text-white text-sm font-medium bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-white/20 transition-colors"
              >
                Se connecter
              </button>
            )}
          </div>

          {/* Hero Section */}
          <div className="text-center mb-8">
            <h1 className="text-white text-4xl font-bold mb-4 leading-tight">
              L'éducation malienne
              <br />
              <span className="text-secondary-400">réinventée</span>
            </h1>
            <p className="text-white/90 text-lg mb-8 max-w-md mx-auto">
              Accédez aux meilleurs cours, professeurs et ressources éducatives du Mali, directement depuis votre téléphone
            </p>
            
            {/* Video Preview */}
            <div className="relative bg-black/20 backdrop-blur-sm rounded-2xl overflow-hidden mb-8 aspect-video max-w-sm mx-auto">
              <img 
                src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Étudiants maliens utilisant KALAN"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-center justify-center">
                <button className="bg-white/20 backdrop-blur-sm rounded-full p-4 hover:bg-white/30 transition-all transform hover:scale-110">
                  <Play className="text-white ml-1" size={32} />
                </button>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white text-sm font-medium">Découvrez KALAN en 2 minutes</p>
              </div>
            </div>

            {/* CTA Buttons */}
            {!isAuthenticated ? (
              <div className="space-y-4">
                <button
                  onClick={handleGetStarted}
                  className="w-full bg-white text-primary-600 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all transform hover:scale-105 shadow-lg"
                >
                  Commencer gratuitement
                </button>
                <button
                  onClick={() => onScreenChange('catalog')}
                  className="w-full border-2 border-white/30 text-white py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-colors backdrop-blur-sm"
                >
                  Explorer les cours
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <button
                  onClick={() => onScreenChange('catalog')}
                  className="w-full bg-white text-primary-600 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all transform hover:scale-105 shadow-lg"
                >
                  Explorer les cours
                </button>
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center text-white bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <Users size={32} className="mx-auto mb-2" />
              <div className="font-bold text-2xl">2K+</div>
              <div className="text-sm opacity-90">Étudiants</div>
            </div>
            <div className="text-center text-white bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <BookOpen size={32} className="mx-auto mb-2" />
              <div className="font-bold text-2xl">190+</div>
              <div className="text-sm opacity-90">Cours</div>
            </div>
            <div className="text-center text-white bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <Award size={32} className="mx-auto mb-2" />
              <div className="font-bold text-2xl">50+</div>
              <div className="text-sm opacity-90">Professeurs</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="p-6 bg-gray-50">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Pourquoi choisir KALAN ?</h2>
          <p className="text-gray-600 max-w-md mx-auto">
            Une plateforme conçue spécialement pour répondre aux besoins des étudiants et enseignants maliens
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-background-primary rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <feature.icon className="text-primary-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary mb-2">{feature.title}</h3>
                  <p className="text-text-secondary text-sm">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subjects Section */}
      <div className="p-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Matières disponibles</h2>
          <p className="text-gray-600">Explorez nos cours dans différentes disciplines</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {subjects.map((subject, index) => (
            <div key={index} className="bg-background-primary rounded-xl p-4 shadow-sm hover:shadow-md transition-all hover:scale-105 cursor-pointer border border-gray-100">
              <div className="text-center">
                <div className="text-3xl mb-2">{subject.icon}</div>
                <h3 className="font-semibold text-text-primary mb-1">{subject.name}</h3>
                <p className="text-text-secondary text-sm">{subject.courses} cours</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => onScreenChange('catalog')}
            className="bg-primary-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-primary-600 transition-colors shadow-lg"
          >
            Voir tous les cours
          </button>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="p-6 bg-gray-50">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Ce que disent nos utilisateurs</h2>
          <p className="text-gray-600">Découvrez les témoignages de notre communauté</p>
        </div>

        <div className="space-y-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-background-primary rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start space-x-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-semibold text-text-primary">{testimonial.name}</h4>
                    <span className="text-text-secondary text-sm">•</span>
                    <span className="text-text-secondary text-sm">{testimonial.role}</span>
                  </div>
                  <div className="flex items-center space-x-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-secondary-500 fill-current" size={16} />
                    ))}
                  </div>
                  <p className="text-text-secondary text-sm italic">"{testimonial.comment}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="p-6 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Prêt à commencer votre apprentissage ?</h2>
          <p className="text-white/90 mb-8 max-w-md mx-auto">
            Rejoignez des milliers d'étudiants maliens qui font confiance à KALAN pour leur éducation
          </p>
          
          {!isAuthenticated ? (
            <div className="space-y-4">
              <button
                onClick={handleGetStarted}
                className="w-full bg-white text-primary-600 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all transform hover:scale-105 shadow-lg"
              >
                Créer mon compte gratuitement
              </button>
              
              <div className="flex items-center justify-center space-x-4 text-sm text-white/80">
                <div className="flex items-center space-x-1">
                  <Zap size={16} />
                  <span>Inscription rapide</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Shield size={16} />
                  <span>100% sécurisé</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Globe size={16} />
                  <span>Accessible partout</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <button
                onClick={() => onScreenChange('catalog')}
                className="w-full bg-white text-primary-600 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all transform hover:scale-105 shadow-lg"
              >
                Découvrir plus de cours
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Role Selection Modal */}
      {showRoleSelection && !isAuthenticated && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-orange-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Choisissez votre profil</h3>
              <p className="text-gray-600">Comment souhaitez-vous utiliser KALAN ?</p>
            </div>
            
            <div className="space-y-4">
              <button
                onClick={() => handleRoleSelection('student')}
                className="w-full p-4 border-2 border-gray-200 rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-all text-left group"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center group-hover:bg-primary-200 transition-colors">
                    <BookOpen className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary">Je suis étudiant(e)</h4>
                    <p className="text-text-secondary text-sm">Je veux apprendre et suivre des cours</p>
                  </div>
                  <ChevronRight className="text-gray-400 group-hover:text-primary-500 transition-colors" size={20} />
                </div>
              </button>
              
              <button
                onClick={() => handleRoleSelection('teacher')}
                className="w-full p-4 border-2 border-gray-200 rounded-xl hover:border-primary-600 hover:bg-primary-50 transition-all text-left group"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center group-hover:bg-primary-200 transition-colors">
                    <Users className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary">Je suis enseignant(e)</h4>
                    <p className="text-text-secondary text-sm">Je veux créer et vendre des cours</p>
                  </div>
                  <ChevronRight className="text-gray-400 group-hover:text-primary-600 transition-colors" size={20} />
                </div>
              </button>
            </div>
            
            <button
              onClick={() => setShowRoleSelection(false)}
              className="w-full mt-6 py-3 text-gray-600 hover:text-gray-800 transition-colors font-medium"
            >
              Annuler
            </button>
          </div>
        </div>
      )}

      {/* Admin Login Modal */}
      {showAdminLogin && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="text-gray-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Accès Administrateur</h3>
              <p className="text-gray-600 text-sm">Connexion sécurisée</p>
            </div>
            
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Nom d'utilisateur"
                value={adminCredentials.username}
                onChange={(e) => setAdminCredentials({...adminCredentials, username: e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
              />
              <input
                type="password"
                placeholder="Mot de passe"
                value={adminCredentials.password}
                onChange={(e) => setAdminCredentials({...adminCredentials, password: e.target.value})}
                onKeyPress={(e) => e.key === 'Enter' && handleAdminLogin()}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
              />
              
              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setShowAdminLogin(false);
                    setAdminCredentials({ username: '', password: '' });
                  }}
                  className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={handleAdminLogin}
                  className="flex-1 py-3 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-900 transition-colors"
                >
                  Connexion
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomeScreen;