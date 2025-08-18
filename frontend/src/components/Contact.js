import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { mockData } from '../mock';

const Contact = () => {
  const { currentLanguage } = useLanguage();
  const contactData = mockData.contact[currentLanguage];

  const contactInfo = [
    {
      icon: MapPin,
      label: contactData.address_label,
      value: mockData.contact.address,
      action: () => window.open(`https://maps.google.com?q=${encodeURIComponent(mockData.contact.address)}`, '_blank')
    },
    {
      icon: Phone,
      label: contactData.phone_label,
      value: mockData.contact.phone,
      action: () => window.open(`tel:${mockData.contact.phone}`)
    },
    {
      icon: Mail,
      label: contactData.email_label,
      value: mockData.contact.email,
      action: () => window.open(`mailto:${mockData.contact.email}`)
    }
  ];

  const businessHours = {
    fr: [
      { day: 'Lundi - Vendredi', hours: '6h00 - 22h00' },
      { day: 'Samedi - Dimanche', hours: '24h/24' },
      { day: 'Réception', hours: '24h/24, 7j/7' }
    ],
    en: [
      { day: 'Monday - Friday', hours: '6:00 AM - 10:00 PM' },
      { day: 'Saturday - Sunday', hours: '24/7' },
      { day: 'Reception', hours: '24/7' }
    ]
  };

  const socialLinks = [
    { icon: Facebook, name: 'Facebook', url: '#', color: 'hover:text-blue-600' },
    { icon: Instagram, name: 'Instagram', url: '#', color: 'hover:text-pink-600' },
    { icon: Twitter, name: 'Twitter', url: '#', color: 'hover:text-sky-600' }
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-teal-100 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
              <span className="text-teal-700 font-medium text-sm uppercase tracking-wider">
                {contactData.title}
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-teal-900 mb-6">
              {currentLanguage === 'fr' ? 'Contactez-Nous' : 'Get In Touch'}
            </h2>
            
            <p className="text-lg text-teal-600 max-w-2xl mx-auto">
              {contactData.subtitle}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Contact Information */}
            <div className="space-y-8">
              
              {/* Contact Cards */}
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <Card 
                      key={index} 
                      className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
                      onClick={info.action}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-teal-100 to-teal-200 rounded-full flex items-center justify-center group-hover:from-teal-500 group-hover:to-teal-600 transition-all duration-300">
                            <IconComponent size={20} className="text-teal-600 group-hover:text-white transition-colors duration-300" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-teal-900 group-hover:text-teal-700 transition-colors">
                              {info.label}
                            </h3>
                            <p className="text-teal-600 group-hover:text-teal-800 transition-colors">
                              {info.value}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Business Hours */}
              <Card className="border-0 shadow-lg bg-gradient-to-br from-teal-50 to-white">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-teal-900">
                    <Clock size={20} />
                    <span>{currentLanguage === 'fr' ? 'Horaires d\'Ouverture' : 'Business Hours'}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {businessHours[currentLanguage].map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-teal-100 last:border-b-0">
                      <span className="text-teal-700 font-medium">{schedule.day}</span>
                      <span className="text-teal-600">{schedule.hours}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-teal-900">
                    {currentLanguage === 'fr' ? 'Suivez-Nous' : 'Follow Us'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex space-x-4">
                    {socialLinks.map((social, index) => {
                      const IconComponent = social.icon;
                      return (
                        <a
                          key={index}
                          href={social.url}
                          className={`w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <IconComponent size={20} />
                        </a>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Map */}
            <div className="space-y-6">
              <Card className="border-0 shadow-2xl overflow-hidden">
                <div className="h-96 bg-gradient-to-br from-teal-100 to-teal-200 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin size={48} className="text-teal-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-teal-900 mb-2">
                      {currentLanguage === 'fr' ? 'Notre Localisation' : 'Our Location'}
                    </h3>
                    <p className="text-teal-700 mb-4">{mockData.contact.address}</p>
                    <p className="text-sm text-teal-600">
                      Saint-Marc, Haïti
                    </p>
                  </div>
                </div>
              </Card>

              {/* Quick Contact */}
              <Card className="border-0 shadow-lg bg-gradient-to-r from-teal-600 to-teal-700 text-white">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold mb-4">
                    {currentLanguage === 'fr' ? 'Réservation Rapide' : 'Quick Booking'}
                  </h3>
                  <p className="text-teal-100 mb-6">
                    {currentLanguage === 'fr' 
                      ? 'Appelez-nous maintenant pour une réservation immédiate'
                      : 'Call us now for immediate booking'
                    }
                  </p>
                  <a 
                    href={`tel:${mockData.contact.phone}`}
                    className="inline-block bg-amber-500 hover:bg-amber-600 text-teal-900 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    {mockData.contact.phone}
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="mt-16 text-center">
            <Card className="border-2 border-amber-200 bg-amber-50">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold text-amber-800 mb-2">
                  {currentLanguage === 'fr' ? '🚨 Contact d\'Urgence' : '🚨 Emergency Contact'}
                </h3>
                <p className="text-amber-700">
                  {currentLanguage === 'fr' 
                    ? 'Pour toute urgence 24h/24, contactez notre réception au ' 
                    : 'For any 24/7 emergency, contact our reception at '
                  }
                  <a href={`tel:${mockData.contact.phone}`} className="font-bold underline">
                    {mockData.contact.phone}
                  </a>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;