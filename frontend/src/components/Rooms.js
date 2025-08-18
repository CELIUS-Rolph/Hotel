import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { 
  Bed, 
  Bath, 
  Wifi, 
  Car, 
  Coffee, 
  Tv, 
  Wind, 
  Star,
  ArrowRight,
  Check
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { mockData } from '../mock';

const Rooms = () => {
  const { currentLanguage } = useLanguage();
  const roomsData = mockData.rooms[currentLanguage];
  const [selectedRoom, setSelectedRoom] = useState(null);

  const amenityIcons = {
    'Climatisation': Wind,
    'Air conditioning': Wind,
    'WiFi gratuit': Wifi,
    'Free WiFi': Wifi,
    'TV écran plat': Tv,
    'Flat screen TV': Tv,
    'Minibar': Coffee,
    'Salle de bain privée': Bath,
    'Private bathroom': Bath,
    'Balcon privé': Bed,
    'Private balcony': Bed,
    'Vue panoramique': Star,
    'Panoramic view': Star,
    'Service en chambre': Coffee,
    'Room service': Coffee,
    'Salon séparé': Bed,
    'Separate living room': Bed,
    'Terrasse privée': Star,
    'Private terrace': Star,
    'Service VIP': Star,
    'VIP service': Star,
    'Jacuzzi': Bath,
    'Butler personnel': Coffee,
    'Personal butler': Coffee
  };

  const scrollToReservation = () => {
    const element = document.querySelector('#reservation');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="rooms" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-teal-100 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
              <span className="text-teal-700 font-medium text-sm uppercase tracking-wider">
                {roomsData.title}
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-teal-900 mb-6">
              {currentLanguage === 'fr' ? 'Nos Hébergements' : 'Our Accommodations'}
            </h2>
            
            <p className="text-lg text-teal-600 max-w-2xl mx-auto">
              {currentLanguage === 'fr' 
                ? 'Découvrez nos chambres et suites élégamment conçues pour votre confort absolu.'
                : 'Discover our elegantly designed rooms and suites for your absolute comfort.'
              }
            </p>
          </div>

          {/* Rooms Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {roomsData.types.map((room, index) => (
              <Card 
                key={room.id} 
                className="group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg overflow-hidden bg-white"
              >
                {/* Room Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={mockData.images.rooms[index]}
                    alt={room.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Price Badge */}
                  <div className="absolute top-4 right-4 bg-amber-500 text-teal-900 px-4 py-2 rounded-full font-bold shadow-lg">
                    {room.price}
                  </div>
                  
                  {/* Popular Badge */}
                  {index === 1 && (
                    <div className="absolute top-4 left-4 bg-teal-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {currentLanguage === 'fr' ? 'Populaire' : 'Popular'}
                    </div>
                  )}
                </div>

                <CardHeader className="pb-4">
                  <CardTitle className="text-xl font-bold text-teal-900 group-hover:text-teal-700 transition-colors">
                    {room.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-teal-600 leading-relaxed">
                    {room.description}
                  </p>

                  {/* Amenities */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-teal-900 text-sm uppercase tracking-wider">
                      {currentLanguage === 'fr' ? 'Équipements' : 'Amenities'}
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {room.amenities.slice(0, 3).map((amenity, amenityIndex) => {
                        const IconComponent = amenityIcons[amenity] || Check;
                        return (
                          <div key={amenityIndex} className="flex items-center space-x-2 text-sm text-teal-700">
                            <IconComponent size={16} className="text-teal-500 flex-shrink-0" />
                            <span>{amenity}</span>
                          </div>
                        );
                      })}
                      {room.amenities.length > 3 && (
                        <div className="text-xs text-teal-500 font-medium">
                          +{room.amenities.length - 3} {currentLanguage === 'fr' ? 'autres' : 'more'}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Button 
                    onClick={scrollToReservation}
                    className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-medium py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg group"
                  >
                    <span>{currentLanguage === 'fr' ? 'Réserver' : 'Book Now'}</span>
                    <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Special Offer Banner */}
          <div className="mt-16 bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-8 text-white text-center">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                {currentLanguage === 'fr' 
                  ? '🎉 Offre Spéciale - Séjour de 3 Nuits' 
                  : '🎉 Special Offer - 3 Nights Stay'
                }
              </h3>
              <p className="text-lg text-teal-100 mb-6">
                {currentLanguage === 'fr'
                  ? 'Profitez de 15% de réduction sur votre séjour de 3 nuits ou plus. Offre limitée !'
                  : 'Enjoy 15% discount on your stay of 3 nights or more. Limited offer!'
                }
              </p>
              <Button 
                onClick={scrollToReservation}
                className="bg-amber-500 hover:bg-amber-600 text-teal-900 px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                {currentLanguage === 'fr' ? 'Profiter de l\'Offre' : 'Claim Offer'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Rooms;