import React, { useState } from 'react';
import { Button } from './ui/button';
import { Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { mockData } from '../mock';

const Header = () => {
  const { currentLanguage, switchLanguage } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigationItems = {
    fr: [
      { id: 'home', label: 'Accueil', href: '#home' },
      { id: 'about', label: 'À Propos', href: '#about' },
      { id: 'rooms', label: 'Chambres', href: '#rooms' },
      { id: 'services', label: 'Services', href: '#services' },
      { id: 'gallery', label: 'Galerie', href: '#gallery' },
      { id: 'contact', label: 'Contact', href: '#contact' }
    ],
    en: [
      { id: 'home', label: 'Home', href: '#home' },
      { id: 'about', label: 'About', href: '#about' },
      { id: 'rooms', label: 'Rooms', href: '#rooms' },
      { id: 'services', label: 'Services', href: '#services' },
      { id: 'gallery', label: 'Gallery', href: '#gallery' },
      { id: 'contact', label: 'Contact', href: '#contact' }
    ]
  };

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-50 border-b border-teal-100 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">LC</span>
            </div>
            <span className="text-xl font-bold text-teal-900">La Coline Hôtel</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationItems[currentLanguage].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.href)}
                className="text-teal-800 hover:text-teal-600 font-medium transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-teal-500 transition-all duration-200 group-hover:w-full"></span>
              </button>
            ))}
          </nav>

          {/* Language Switcher & CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-teal-50 rounded-lg p-1">
              <button
                onClick={() => switchLanguage('fr')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                  currentLanguage === 'fr'
                    ? 'bg-teal-500 text-white shadow-sm'
                    : 'text-teal-700 hover:text-teal-900'
                }`}
              >
                FR
              </button>
              <button
                onClick={() => switchLanguage('en')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                  currentLanguage === 'en'
                    ? 'bg-teal-500 text-white shadow-sm'
                    : 'text-teal-700 hover:text-teal-900'
                }`}
              >
                EN
              </button>
            </div>
            <Button 
              onClick={() => scrollToSection('#reservation')}
              className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              {mockData.hero[currentLanguage].cta.reserve}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-teal-800 hover:text-teal-600 transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 bg-white rounded-lg shadow-lg border border-teal-100 p-4">
            <nav className="flex flex-col space-y-3">
              {navigationItems[currentLanguage].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.href)}
                  className="text-left text-teal-800 hover:text-teal-600 font-medium py-2 transition-colors duration-200"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-3 border-t border-teal-100">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-teal-700">Language:</span>
                  <div className="flex items-center space-x-2 bg-teal-50 rounded-lg p-1">
                    <button
                      onClick={() => switchLanguage('fr')}
                      className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                        currentLanguage === 'fr'
                          ? 'bg-teal-500 text-white shadow-sm'
                          : 'text-teal-700 hover:text-teal-900'
                      }`}
                    >
                      FR
                    </button>
                    <button
                      onClick={() => switchLanguage('en')}
                      className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                        currentLanguage === 'en'
                          ? 'bg-teal-500 text-white shadow-sm'
                          : 'text-teal-700 hover:text-teal-900'
                      }`}
                    >
                      EN
                    </button>
                  </div>
                </div>
                <Button 
                  onClick={() => scrollToSection('#reservation')}
                  className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white py-2 rounded-lg font-medium transition-all duration-200 shadow-lg"
                >
                  {mockData.hero[currentLanguage].cta.reserve}
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;