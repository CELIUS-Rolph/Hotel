import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { mockData } from '../mock';

const Testimonials = () => {
  const { currentLanguage } = useLanguage();
  const testimonialsData = mockData.testimonials[currentLanguage];
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => 
        prev === testimonialsData.list.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonialsData.list.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === testimonialsData.list.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => 
      prev === 0 ? testimonialsData.list.length - 1 : prev - 1
    );
  };

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-teal-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-teal-100 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
              <span className="text-teal-700 font-medium text-sm uppercase tracking-wider">
                {testimonialsData.title}
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-teal-900 mb-6">
              {currentLanguage === 'fr' ? 'Ils Ont Aimé Leur Séjour' : 'They Loved Their Stay'}
            </h2>
            
            <p className="text-lg text-teal-600">
              {currentLanguage === 'fr' 
                ? 'Découvrez les expériences de nos clients satisfaits.'
                : 'Discover the experiences of our satisfied guests.'
              }
            </p>
          </div>

          {/* Testimonial Carousel */}
          <div className="relative">
            <Card className="border-0 shadow-2xl bg-white overflow-hidden">
              <CardContent className="p-0">
                <div className="relative">
                  
                  {/* Background Pattern */}
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-amber-500/5"></div>
                  
                  {/* Quote Icon */}
                  <div className="absolute top-8 left-8 w-16 h-16 bg-gradient-to-br from-teal-100 to-teal-200 rounded-full flex items-center justify-center">
                    <Quote size={24} className="text-teal-600" />
                  </div>

                  {/* Content */}
                  <div className="relative p-12 pt-24">
                    <div className="text-center">
                      
                      {/* Stars */}
                      <div className="flex justify-center space-x-1 mb-6">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={20} 
                            className="text-amber-400 fill-current" 
                          />
                        ))}
                      </div>

                      {/* Testimonial Text */}
                      <blockquote className="text-xl md:text-2xl text-teal-800 font-medium leading-relaxed mb-8 italic">
                        "{testimonialsData.list[currentTestimonial].text}"
                      </blockquote>

                      {/* Author */}
                      <div className="text-teal-600">
                        <div className="font-bold text-lg text-teal-900">
                          {testimonialsData.list[currentTestimonial].name}
                        </div>
                        <div className="text-sm">
                          {currentLanguage === 'fr' ? 'Client Vérifié' : 'Verified Guest'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-teal-600 hover:text-teal-700 hover:shadow-xl transition-all duration-300"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-teal-600 hover:text-teal-700 hover:shadow-xl transition-all duration-300"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonialsData.list.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial
                    ? 'bg-teal-500 scale-125'
                    : 'bg-teal-200 hover:bg-teal-300'
                }`}
              />
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            {[
              { value: '2500+', label: currentLanguage === 'fr' ? 'Clients Satisfaits' : 'Happy Guests' },
              { value: '4.9/5', label: currentLanguage === 'fr' ? 'Note Moyenne' : 'Average Rating' },
              { value: '98%', label: currentLanguage === 'fr' ? 'Recommandations' : 'Recommendations' },
              { value: '15+', label: currentLanguage === 'fr' ? 'Années d\'Excellence' : 'Years of Excellence' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-teal-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-teal-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;