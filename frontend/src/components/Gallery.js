import React, { useState } from 'react';
import { Button } from './ui/button';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { mockData } from '../mock';

const Gallery = () => {
  const { currentLanguage } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const categories = {
    fr: [
      { id: 'all', name: 'Tout Voir', filter: 'all' },
      { id: 'exterior', name: 'Extérieur', filter: 'exterior' },
      { id: 'rooms', name: 'Chambres', filter: 'rooms' },
      { id: 'facilities', name: 'Installations', filter: 'facilities' }
    ],
    en: [
      { id: 'all', name: 'View All', filter: 'all' },
      { id: 'exterior', name: 'Exterior', filter: 'exterior' },
      { id: 'rooms', name: 'Rooms', filter: 'rooms' },
      { id: 'facilities', name: 'Facilities', filter: 'facilities' }
    ]
  };

  const [activeFilter, setActiveFilter] = useState('all');

  const galleryImages = [
    { 
      src: mockData.images.gallery[0], 
      category: 'exterior',
      title: currentLanguage === 'fr' ? 'Vue Extérieure' : 'Exterior View'
    },
    { 
      src: mockData.images.gallery[1], 
      category: 'rooms',
      title: currentLanguage === 'fr' ? 'Chambre de Luxe' : 'Luxury Room'
    },
    { 
      src: mockData.images.gallery[2], 
      category: 'facilities',
      title: currentLanguage === 'fr' ? 'Piscine' : 'Swimming Pool'
    },
    { 
      src: mockData.images.gallery[3], 
      category: 'facilities',
      title: currentLanguage === 'fr' ? 'Zone de Détente' : 'Relaxation Area'
    },
    { 
      src: mockData.images.gallery[4], 
      category: 'facilities',
      title: currentLanguage === 'fr' ? 'Spa' : 'Spa Treatment'
    },
    { 
      src: mockData.images.gallery[5], 
      category: 'facilities',
      title: currentLanguage === 'fr' ? 'Espace Bien-être' : 'Wellness Area'
    }
  ];

  const filteredImages = activeFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeFilter);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setSelectedImage(filteredImages[index]);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (lightboxIndex + 1) % filteredImages.length;
    setLightboxIndex(nextIndex);
    setSelectedImage(filteredImages[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = lightboxIndex === 0 ? filteredImages.length - 1 : lightboxIndex - 1;
    setLightboxIndex(prevIndex);
    setSelectedImage(filteredImages[prevIndex]);
  };

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-teal-100 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
              <span className="text-teal-700 font-medium text-sm uppercase tracking-wider">
                {currentLanguage === 'fr' ? 'Galerie Photo' : 'Photo Gallery'}
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-teal-900 mb-6">
              {currentLanguage === 'fr' ? 'Découvrez La Coline' : 'Discover La Coline'}
            </h2>
            
            <p className="text-lg text-teal-600 max-w-2xl mx-auto">
              {currentLanguage === 'fr' 
                ? 'Plongez dans l\'ambiance unique de notre hôtel à travers cette collection d\'images.'
                : 'Immerse yourself in the unique atmosphere of our hotel through this image collection.'
              }
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories[currentLanguage].map((category) => (
              <Button
                key={category.id}
                onClick={() => setActiveFilter(category.filter)}
                variant={activeFilter === category.filter ? "default" : "outline"}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === category.filter
                    ? 'bg-teal-500 hover:bg-teal-600 text-white shadow-lg'
                    : 'border-teal-200 text-teal-600 hover:bg-teal-50 hover:border-teal-300'
                }`}
              >
                {category.name}
              </Button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredImages.map((image, index) => (
              <div
                key={index}
                className={`relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 ${
                  index === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
                onClick={() => openLightbox(index)}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                    index === 0 ? 'h-96 md:h-full' : 'h-64'
                  }`}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Content */}
                <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="text-white">
                    <h3 className="text-lg font-bold mb-2">{image.title}</h3>
                    <div className="flex items-center space-x-2 text-sm">
                      <Maximize2 size={16} />
                      <span>{currentLanguage === 'fr' ? 'Voir en grand' : 'View full size'}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <Button 
              variant="outline"
              className="border-teal-200 text-teal-600 hover:bg-teal-50 hover:border-teal-300 px-8 py-3 rounded-full font-medium transition-all duration-300"
            >
              {currentLanguage === 'fr' ? 'Voir Plus d\'Images' : 'View More Images'}
            </Button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 bg-white/10 backdrop-blur-md text-white p-2 rounded-full hover:bg-white/20 transition-colors"
            >
              <X size={24} />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/10 backdrop-blur-md text-white p-2 rounded-full hover:bg-white/20 transition-colors"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/10 backdrop-blur-md text-white p-2 rounded-full hover:bg-white/20 transition-colors"
            >
              <ChevronRight size={24} />
            </button>

            {/* Image */}
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
            />

            {/* Image Info */}
            <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md text-white p-4 rounded-lg">
              <h3 className="text-lg font-bold">{selectedImage.title}</h3>
              <p className="text-sm text-gray-300">
                {lightboxIndex + 1} / {filteredImages.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;