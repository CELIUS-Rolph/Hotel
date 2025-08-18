import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Heart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { mockData } from '../mock';

const Footer = () => {
  const { currentLanguage } = useLanguage();

  const footerSections = {
    fr: {
      about: {
        title: 'La Coline Hôtel',
        description: 'Votre destination de luxe au cœur de Saint-Marc, Haïti. Nous offrons une expérience inoubliable alliant confort moderne et authenticité créole.'
      },
      quickLinks: {
        title: 'Liens Rapides',
        links: [
          { name: 'Accueil', href: '#home' },
          { name: 'Chambres', href: '#rooms' },
          { name: 'Services', href: '#services' },
          { name: 'Galerie', href: '#gallery' },
          { name: 'Contact', href: '#contact' }
        ]
      },
      services: {
        title: 'Nos Services',
        links: [
          { name: 'Restaurant', href: '#services' },
          { name: 'Spa & Bien-être', href: '#services' },
          { name: 'Piscine', href: '#services' },
          { name: 'Salle de Réunion', href: '#services' },
          { name: 'Excursions', href: '#services' }
        ]
      }
    },
    en: {
      about: {
        title: 'La Coline Hôtel',
        description: 'Your luxury destination in the heart of Saint-Marc, Haiti. We offer an unforgettable experience combining modern comfort with Creole authenticity.'
      },
      quickLinks: {
        title: 'Quick Links',
        links: [
          { name: 'Home', href: '#home' },
          { name: 'Rooms', href: '#rooms' },
          { name: 'Services', href: '#services' },
          { name: 'Gallery', href: '#gallery' },
          { name: 'Contact', href: '#contact' }
        ]
      },
      services: {
        title: 'Our Services',
        links: [
          { name: 'Restaurant', href: '#services' },
          { name: 'Spa & Wellness', href: '#services' },
          { name: 'Swimming Pool', href: '#services' },
          { name: 'Meeting Room', href: '#services' },
          { name: 'Excursions', href: '#services' }
        ]
      }
    }
  };

  const currentYear = new Date().getFullYear();
  const sections = footerSections[currentLanguage];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const socialLinks = [
    { icon: Facebook, name: 'Facebook', url: '#', color: 'hover:text-blue-400' },
    { icon: Instagram, name: 'Instagram', url: '#', color: 'hover:text-pink-400' },
    { icon: Twitter, name: 'Twitter', url: '#', color: 'hover:text-sky-400' }
  ];

  return (
    <footer className="bg-gradient-to-br from-teal-900 to-teal-800 text-white">
      
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* About Section */}
          <div className="lg:col-span-1 space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full flex items-center justify-center">
                <span className="text-teal-900 font-bold text-sm">LC</span>
              </div>
              <span className="text-2xl font-bold">{sections.about.title}</span>
            </div>
            
            <p className="text-teal-100 leading-relaxed">
              {sections.about.description}
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-teal-200">
                <MapPin size={16} className="flex-shrink-0" />
                <span className="text-sm">{mockData.contact.address}</span>
              </div>
              <div className="flex items-center space-x-3 text-teal-200">
                <Phone size={16} className="flex-shrink-0" />
                <a href={`tel:${mockData.contact.phone}`} className="text-sm hover:text-white transition-colors">
                  {mockData.contact.phone}
                </a>
              </div>
              <div className="flex items-center space-x-3 text-teal-200">
                <Mail size={16} className="flex-shrink-0" />
                <a href={`mailto:${mockData.contact.email}`} className="text-sm hover:text-white transition-colors">
                  {mockData.contact.email}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white">{sections.quickLinks.title}</h3>
            <ul className="space-y-3">
              {sections.quickLinks.links.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-teal-200 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white">{sections.services.title}</h3>
            <ul className="space-y-3">
              {sections.services.links.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-teal-200 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white">
              {currentLanguage === 'fr' ? 'Restez Connecté' : 'Stay Connected'}
            </h3>
            
            <p className="text-teal-200 text-sm">
              {currentLanguage === 'fr' 
                ? 'Suivez-nous sur les réseaux sociaux pour les dernières nouvelles et offres spéciales.'
                : 'Follow us on social media for latest news and special offers.'
              }
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.url}
                    className={`w-10 h-10 bg-teal-800 rounded-full flex items-center justify-center text-teal-300 ${social.color} transition-all duration-300 hover:scale-110 hover:bg-teal-700`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconComponent size={18} />
                  </a>
                );
              })}
            </div>

            {/* Awards/Certifications */}
            <div className="bg-teal-800/50 rounded-lg p-4">
              <div className="text-center">
                <div className="text-amber-400 text-2xl mb-2">⭐⭐⭐⭐⭐</div>
                <div className="text-sm text-teal-200">
                  {currentLanguage === 'fr' ? 'Hôtel 5 Étoiles' : '5-Star Hotel'}
                </div>
                <div className="text-xs text-teal-300 mt-1">
                  {currentLanguage === 'fr' ? 'Certifié Excellence' : 'Excellence Certified'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-teal-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            
            {/* Copyright */}
            <div className="text-teal-300 text-sm text-center md:text-left">
              © {currentYear} La Coline Hôtel. {currentLanguage === 'fr' ? 'Tous droits réservés' : 'All rights reserved'}.
            </div>

            {/* Made with Love */}
            <div className="flex items-center space-x-2 text-teal-300 text-sm">
              <span>{currentLanguage === 'fr' ? 'Fait avec' : 'Made with'}</span>
              <Heart size={16} className="text-red-400 fill-current" />
              <span>{currentLanguage === 'fr' ? 'en Haïti' : 'in Haiti'}</span>
            </div>

            {/* Legal Links */}
            <div className="flex space-x-4 text-teal-300 text-sm">
              <button className="hover:text-white transition-colors">
                {currentLanguage === 'fr' ? 'Politique de Confidentialité' : 'Privacy Policy'}
              </button>
              <span>•</span>
              <button className="hover:text-white transition-colors">
                {currentLanguage === 'fr' ? 'Conditions d\'Utilisation' : 'Terms of Service'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 w-12 h-12 bg-teal-500 hover:bg-teal-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group z-40"
      >
        <svg 
          className="w-6 h-6 group-hover:-translate-y-1 transition-transform" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;