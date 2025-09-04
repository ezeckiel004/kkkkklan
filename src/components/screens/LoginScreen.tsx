import React, { useState } from 'react';
import { ArrowLeft, Mail, Lock, Eye, EyeOff, Shield } from 'lucide-react';
import logo from '../../assets/KALAN.png';

interface LoginScreenProps {
  onBack: () => void;
  onRegister: () => void;
  onSuccess: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onBack, onRegister, onSuccess }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [show2FA, setShow2FA] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [twoFACode, setTwoFACode] = useState('');
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: {[key: string]: string} = {};

    if (!formData.email) newErrors.email = 'L\'email est requis';
    if (!formData.password) newErrors.password = 'Le mot de passe est requis';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setShow2FA(true);
    }
  };

  const handle2FASubmit = () => {
    if (twoFACode.length === 6) {
      onSuccess();
    }
  };

  if (showForgot) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-md mx-auto">
          <button onClick={() => setShowForgot(false)} className="mb-6 p-2">
            <ArrowLeft size={24} />
          </button>
          
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="text-blue-600" size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Mot de passe oublié</h2>
              <p className="text-gray-600 mt-2">
                Entrez votre email pour recevoir un lien de réinitialisation
              </p>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full pl-10 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <button className="w-full bg-orange-500 text-white py-4 rounded-xl font-semibold hover:bg-orange-600 transition-colors">
                Envoyer le lien
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (show2FA) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-md mx-auto">
          <button onClick={() => setShow2FA(false)} className="mb-6 p-2">
            <ArrowLeft size={24} />
          </button>
          
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-green-600" size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Authentification 2FA</h2>
              <p className="text-gray-600 mt-2">
                Entrez le code à 6 chiffres de votre application
              </p>
            </div>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Code à 6 chiffres"
                value={twoFACode}
                onChange={(e) => setTwoFACode(e.target.value)}
                className="w-full px-4 py-4 border border-gray-200 rounded-xl text-center text-2xl tracking-widest focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                maxLength={6}
              />

              <button
                onClick={handle2FASubmit}
                disabled={twoFACode.length !== 6}
                className="w-full bg-orange-500 text-white py-4 rounded-xl font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-orange-600 transition-colors"
              >
                Vérifier
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        <button onClick={onBack} className="mb-6 p-2">
          <ArrowLeft size={24} />
        </button>
        
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-center">
            <img src={logo} alt="Logo KALAN" className="h-17 w-auto" />
          </div>
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Connexion</h2>
            <p className="text-gray-600 mt-2">Bienvenue sur KALAN</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className={`w-full pl-10 pr-4 py-4 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                    errors.email ? 'border-red-500' : 'border-gray-200'
                  }`}
                />
              </div>
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Mot de passe"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className={`w-full pl-10 pr-12 py-4 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                    errors.password ? 'border-red-500' : 'border-gray-200'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2 rounded" />
                Se souvenir de moi
              </label>
              <button
                type="button"
                onClick={() => setShowForgot(true)}
                className="text-primary-500 hover:text-primary-600"
              >
                Mot de passe oublié ?
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-primary-500 text-white py-4 rounded-xl font-semibold hover:bg-primary-600 transition-colors shadow-lg"
            >
              Se connecter
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-gray-600">
              Pas encore de compte ?{' '}
              <button onClick={onRegister} className="text-primary-500 font-medium hover:text-primary-600">
                S'inscrire
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;