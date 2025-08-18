import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { 
  Utensils, 
  Waves, 
  Flower, 
  Users, 
  Wifi, 
  Car, 
  Map,
  Sparkles,
  Clock,
  Shield
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { mockData } from '../mock';

const Services = () => {
  const { currentLanguage } = useLanguage();
  const servicesData = mockData.services[currentLanguage];

  const iconMap = {
    utensils: Utensils,
    waves: Waves,
    flower: Flower,
    users: Users,
    wifi: Wifi,
    car: Car,
    map: Map
  };

  const additionalServices = {
    fr: [
      { icon: Sparkles, name: 'Service de Conciergerie', description: 'Assistance personnalisée 24h/24' },
      { icon: Clock, name: 'Service d\'Étage', description: 'Disponible de 6h à minuit' },
      { icon: Shield, name: 'Sécurité 24h/24', description: 'Surveillance et protection continues' }
    ],
    en: [
      { icon: Sparkles, name: 'Concierge Service', description: 'Personalized assistance 24/7' },
      { icon: Clock, name: 'Room Service', description: 'Available from 6am to midnight' },
      { icon: Shield, name: '24/7 Security', description: 'Continuous surveillance and protection' }
    ]
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-teal-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-teal-100 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
              <span className="text-teal-700 font-medium text-sm uppercase tracking-wider">
                {servicesData.title}
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-teal-900 mb-6">
              {currentLanguage === 'fr' ? 'Expérience Complète' : 'Complete Experience'}
            </h2>
            
            <p className="text-lg text-teal-600 max-w-2xl mx-auto">
              {currentLanguage === 'fr' 
                ? 'Profitez d\'une gamme complète de services et d\'installations de qualité supérieure.'
                : 'Enjoy a complete range of superior quality services and facilities.'
              }
            </p>
          </div>

          {/* Main Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {servicesData.list.map((service, index) => {
              const IconComponent = iconMap[service.icon];
              return (
                <Card 
                  key={index} 
                  className="group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg bg-white hover:-translate-y-2"
                >
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-teal-200 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-teal-500 group-hover:to-teal-600 transition-all duration-500">
                      <IconComponent size={32} className="text-teal-600 group-hover:text-white transition-colors duration-500" />
                    </div>
                    <CardTitle className="text-xl font-bold text-teal-900 group-hover:text-teal-700 transition-colors">
                      {service.name}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="text-center">
                    <p className="text-teal-600 leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Featured Services Banner */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            
            {/* Pool Feature */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={mockData.images.pool}
                alt="Pool"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold mb-2">
                  {currentLanguage === 'fr' ? 'Piscine Panoramique' : 'Panoramic Pool'}
                </h3>
                <p className="text-teal-100">
                  {currentLanguage === 'fr' 
                    ? 'Vue imprenable sur Saint-Marc avec service de bar'
                    : 'Stunning view of Saint-Marc with bar service'
                  }
                </p>
              </div>
            </div>

            {/* Spa Feature */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={mockData.images.spa}
                alt="Spa"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold mb-2">
                  {currentLanguage === 'fr' ? 'Spa & Bien-être' : 'Spa & Wellness'}
                </h3>
                <p className="text-amber-100">
                  {currentLanguage === 'fr' 
                    ? 'Détente absolue avec soins thérapeutiques'
                    : 'Absolute relaxation with therapeutic treatments'
                  }
                </p>
              </div>
            </div>
          </div>

          {/* Additional Services */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-teal-100">
            <h3 className="text-2xl font-bold text-teal-900 text-center mb-8">
              {currentLanguage === 'fr' ? 'Services Additionnels' : 'Additional Services'}
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              {additionalServices[currentLanguage].map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <div key={index} className="flex items-start space-x-4 p-4 rounded-xl hover:bg-teal-50 transition-colors duration-300">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center flex-shrink-0">
                      <IconComponent size={20} className="text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-teal-900 mb-1">{service.name}</h4>
                      <p className="text-sm text-teal-600">{service.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact CTA */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-8 text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                {currentLanguage === 'fr' 
                  ? 'Besoin d\'un Service Spécial ?' 
                  : 'Need a Special Service?'
                }
              </h3>
              <p className="text-lg text-teal-100 mb-6 max-w-2xl mx-auto">
                {currentLanguage === 'fr'
                  ? 'Notre équipe est à votre disposition pour organiser des services personnalisés selon vos besoins.'
                  : 'Our team is at your disposal to organize personalized services according to your needs.'
                }
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <a 
                  href={`tel:${mockData.contact.phone}`}
                  className="bg-amber-500 hover:bg-amber-600 text-teal-900 px-6 py-3 rounded-full font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  {mockData.contact.phone}
                </a>
                <a 
                  href={`mailto:${mockData.contact.email}`}
                  className="bg-white/10 backdrop-blur-md border border-white/30 text-white hover:bg-white/20 px-6 py-3 rounded-full font-medium transition-all duration-300"
                >
                  {mockData.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;