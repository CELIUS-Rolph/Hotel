import React from 'react';
import { Award, Users, MapPin, Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { mockData } from '../mock';

const About = () => {
  const { currentLanguage } = useLanguage();
  const aboutData = mockData.about[currentLanguage];

  const stats = {
    fr: [
      { icon: Award, value: '15+', label: 'Années d\'expérience' },
      { icon: Users, value: '2500+', label: 'Clients satisfaits' },
      { icon: MapPin, value: '1', label: 'Localisation unique' },
      { icon: Clock, value: '24/7', label: 'Service disponible' }
    ],
    en: [
      { icon: Award, value: '15+', label: 'Years of experience' },
      { icon: Users, value: '2500+', label: 'Satisfied clients' },
      { icon: MapPin, value: '1', label: 'Unique location' },
      { icon: Clock, value: '24/7', label: 'Service available' }
    ]
  };

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-white to-teal-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Content */}
            <div className="space-y-8">
              {/* Section Badge */}
              <div className="inline-flex items-center space-x-2 bg-teal-100 rounded-full px-4 py-2">
                <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                <span className="text-teal-700 font-medium text-sm uppercase tracking-wider">
                  {aboutData.title}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-4xl md:text-5xl font-bold text-teal-900 leading-tight">
                {currentLanguage === 'fr' ? 'Notre Histoire' : 'Our Story'}
              </h2>

              {/* Description */}
              <p className="text-lg text-teal-700 leading-relaxed">
                {aboutData.content}
              </p>

              {/* Additional Info */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-teal-100">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-teal-900" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-teal-900 mb-2">
                      {currentLanguage === 'fr' ? 'Localisation Privilégiée' : 'Prime Location'}
                    </h3>
                    <p className="text-teal-600">
                      {currentLanguage === 'fr' 
                        ? 'Au cœur de Saint-Marc, proche des attractions principales et de la mer des Caraïbes.'
                        : 'In the heart of Saint-Marc, close to main attractions and the Caribbean Sea.'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Image & Stats */}
            <div className="space-y-8">
              {/* Main Image */}
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={mockData.images.rooms[1]}
                    alt="La Coline Hôtel Interior"
                    className="w-full h-80 object-cover"
                  />
                </div>
                {/* Floating Card */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-6 shadow-xl border border-teal-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center">
                      <Award size={24} className="text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-teal-900">
                        {currentLanguage === 'fr' ? 'Excellence' : 'Excellence'}
                      </div>
                      <div className="text-sm text-teal-600">
                        {currentLanguage === 'fr' ? 'Service 5 étoiles' : '5-star service'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats[currentLanguage].map((stat, index) => {
                  const IconComponent = stat.icon;
                  return (
                    <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg border border-teal-100 hover:shadow-xl transition-shadow duration-300">
                      <div className="w-12 h-12 bg-gradient-to-br from-teal-100 to-teal-200 rounded-full flex items-center justify-center mx-auto mb-3">
                        <IconComponent size={24} className="text-teal-600" />
                      </div>
                      <div className="text-2xl font-bold text-teal-900 mb-1">{stat.value}</div>
                      <div className="text-sm text-teal-600 font-medium">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;