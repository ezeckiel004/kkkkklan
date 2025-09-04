import React, { useEffect, useState } from 'react';
import {  Sparkles } from 'lucide-react';
import logo from '../../assets/KALAN.png';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [showLogo, setShowLogo] = useState(false);
  const [showText, setShowText] = useState(false);
  const [showTagline, setShowTagline] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowLogo(true), 300);
    const timer2 = setTimeout(() => setShowText(true), 800);
    const timer3 = setTimeout(() => setShowTagline(true), 1300);
    const timer4 = setTimeout(() => setFadeOut(true), 2800);
    const timer5 = setTimeout(() => onComplete(), 3300);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 flex items-center justify-center transition-opacity duration-500 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-white/5 rounded-full animate-bounce"></div>
        <div className="absolute bottom-32 left-20 w-40 h-40 bg-white/5 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-20 h-20 bg-white/10 rounded-full animate-bounce"></div>
        
        {/* Floating Sparkles */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className={`absolute animate-ping`}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          >
            <Sparkles className="text-white/30" size={16} />
          </div>
        ))}
      </div>

      <div className="text-center z-10">
        {/* Logo Animation */}
        <div className={`mb-8 transition-all duration-1000 ${showLogo ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
          <div className="relative">
            <div className="w-32 h-32 mx-auto bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center mb-4 shadow-2xl">
              <img src={logo} alt="Kalan" className="w-auto h-25" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary-500 rounded-full flex items-center justify-center animate-bounce">
              <Sparkles className="text-white" size={16} />
            </div>
          </div>
        </div>

        {/* App Name Animation */}
        <div className={`transition-all duration-1000 delay-300 ${showText ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h1 className="text-6xl font-bold text-white mb-2 tracking-wider">
            KALAN
          </h1>
        </div>

        {/* Tagline Animation */}
        <div className={`transition-all duration-1000 delay-500 ${showTagline ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <p className="text-white/90 text-xl font-light">
            L'apprentissage à portée de main
          </p>
          <div className="w-24 h-1 bg-white/50 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Loading Animation */}
        <div className={`mt-12 transition-all duration-1000 delay-700 ${showTagline ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex justify-center space-x-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-3 h-3 bg-white/60 rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.2}s` }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;