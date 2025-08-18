// Mock data for La Coline Hôtel
export const mockData = {
  languages: {
    fr: 'Français',
    en: 'English'
  },
  
  hero: {
    fr: {
      title: "La Coline Hôtel",
      subtitle: "Luxe, confort et authenticité au cœur de Saint-Marc",
      cta: {
        reserve: "Réserver",
        discover: "Découvrir nos services", 
        contact: "Nous contacter"
      }
    },
    en: {
      title: "La Coline Hôtel",
      subtitle: "Luxury, comfort and authenticity in the heart of Saint-Marc",
      cta: {
        reserve: "Book Now",
        discover: "Discover our services",
        contact: "Contact Us"
      }
    }
  },

  about: {
    fr: {
      title: "À Propos",
      content: "Niché au cœur de Saint-Marc, Haïti, La Coline Hôtel incarne l'élégance et l'hospitalité créole. Notre établissement de charme allie le luxe moderne à l'authenticité haïtienne, offrant à nos hôtes une expérience inoubliable dans un cadre exceptionnel. Depuis notre ouverture, nous nous engageons à offrir un service personnalisé et des prestations de qualité supérieure."
    },
    en: {
      title: "About Us",
      content: "Nestled in the heart of Saint-Marc, Haiti, La Coline Hôtel embodies elegance and Creole hospitality. Our charming establishment combines modern luxury with Haitian authenticity, offering our guests an unforgettable experience in an exceptional setting. Since our opening, we are committed to providing personalized service and superior quality services."
    }
  },

  rooms: {
    fr: {
      title: "Chambres & Suites",
      types: [
        {
          id: 1,
          name: "Chambre Standard",
          price: "2000 gdes",
          description: "Chambre élégante avec vue sur la ville, climatisation, WiFi gratuit et salle de bain moderne.",
          amenities: ["Climatisation", "WiFi gratuit", "TV écran plat", "Minibar", "Salle de bain privée"]
        },
        {
          id: 2,
          name: "Chambre Supérieure",
          price: "2000 gdes",
          description: "Chambre spacieuse avec balcon privé et vue panoramique sur Saint-Marc.",
          amenities: ["Balcon privé", "Vue panoramique", "Climatisation", "WiFi gratuit", "Service en chambre"]
        },
        {
          id: 3,
          name: "Suite Présidentielle",
          price: "2000 gdes",
          description: "Suite luxueuse avec salon séparé, terrasse privée et services VIP.",
          amenities: ["Salon séparé", "Terrasse privée", "Service VIP", "Jacuzzi", "Butler personnel"]
        }
      ]
    },
    en: {
      title: "Rooms & Suites",
      types: [
        {
          id: 1,
          name: "Standard Room",
          price: "2000 gdes",
          description: "Elegant room with city view, air conditioning, free WiFi and modern bathroom.",
          amenities: ["Air conditioning", "Free WiFi", "Flat screen TV", "Minibar", "Private bathroom"]
        },
        {
          id: 2,
          name: "Superior Room", 
          price: "2000 gdes",
          description: "Spacious room with private balcony and panoramic view of Saint-Marc.",
          amenities: ["Private balcony", "Panoramic view", "Air conditioning", "Free WiFi", "Room service"]
        },
        {
          id: 3,
          name: "Presidential Suite",
          price: "2000 gdes",
          description: "Luxurious suite with separate living room, private terrace and VIP services.",
          amenities: ["Separate living room", "Private terrace", "VIP service", "Jacuzzi", "Personal butler"]
        }
      ]
    }
  },

  services: {
    fr: {
      title: "Services & Installations",
      list: [
        {
          icon: "utensils",
          name: "Restaurant Gastronomique",
          description: "Cuisine raffinée avec spécialités locales et internationales"
        },
        {
          icon: "waves",
          name: "Piscine",
          description: "Piscine extérieure avec vue panoramique et service de bar"
        },
        {
          icon: "flower",
          name: "Spa & Bien-être",
          description: "Soins relaxants et massages dans un cadre paisible"
        },
        {
          icon: "users",
          name: "Salle de Réunion",
          description: "Espaces de conférence équipés pour vos événements professionnels"
        },
        {
          icon: "wifi",
          name: "WiFi Gratuit",
          description: "Connexion internet haut débit dans tout l'établissement"
        },
        {
          icon: "car",
          name: "Parking",
          description: "Parking sécurisé gratuit pour nos clients"
        },
        {
          icon: "map",
          name: "Excursions Locales",
          description: "Découverte guidée des merveilles de Saint-Marc et ses environs"
        }
      ]
    },
    en: {
      title: "Services & Facilities",
      list: [
        {
          icon: "utensils",
          name: "Gourmet Restaurant",
          description: "Refined cuisine with local and international specialties"
        },
        {
          icon: "waves",
          name: "Swimming Pool",
          description: "Outdoor pool with panoramic view and bar service"
        },
        {
          icon: "flower",
          name: "Spa & Wellness",
          description: "Relaxing treatments and massages in a peaceful setting"
        },
        {
          icon: "users",
          name: "Meeting Room",
          description: "Equipped conference spaces for your professional events"
        },
        {
          icon: "wifi",
          name: "Free WiFi",
          description: "High-speed internet connection throughout the property"
        },
        {
          icon: "car",
          name: "Parking",
          description: "Free secure parking for our guests"
        },
        {
          icon: "map",
          name: "Local Excursions",
          description: "Guided discovery of the wonders of Saint-Marc and its surroundings"
        }
      ]
    }
  },

  contact: {
    phone: "(+509) 55182632",
    email: "infop254@gmail.com",
    address: "Rue wesky saint Marc HT",
    mapCoords: { lat: 19.1107, lng: -72.6938 }, // Saint-Marc coordinates
    fr: {
      title: "Contact",
      subtitle: "Nous sommes là pour vous",
      address_label: "Adresse",
      phone_label: "Téléphone", 
      email_label: "Email"
    },
    en: {
      title: "Contact",
      subtitle: "We are here for you",
      address_label: "Address",
      phone_label: "Phone",
      email_label: "Email"
    }
  },

  testimonials: {
    fr: {
      title: "Témoignages Clients",
      list: [
        {
          id: 1,
          name: "Marie Dubois",
          rating: 5,
          text: "Un séjour exceptionnel ! Le service était impeccable et la vue magnifique. Je recommande vivement La Coline Hôtel."
        },
        {
          id: 2,
          name: "Jean Baptiste",
          rating: 5,
          text: "L'hospitalité haïtienne à son meilleur. Personnel très accueillant et installations de première classe."
        },
        {
          id: 3,
          name: "Sophie Laurent",
          rating: 5,
          text: "Une expérience inoubliable au cœur de Saint-Marc. Le spa est un véritable havre de paix."
        }
      ]
    },
    en: {
      title: "Client Testimonials",
      list: [
        {
          id: 1,
          name: "Marie Dubois", 
          rating: 5,
          text: "An exceptional stay! The service was impeccable and the view magnificent. I highly recommend La Coline Hôtel."
        },
        {
          id: 2,
          name: "Jean Baptiste",
          rating: 5,
          text: "Haitian hospitality at its best. Very welcoming staff and first-class facilities."
        },
        {
          id: 3,
          name: "Sophie Laurent",
          rating: 5,
          text: "An unforgettable experience in the heart of Saint-Marc. The spa is a true haven of peace."
        }
      ]
    }
  },

  reservation: {
    fr: {
      title: "Réservation",
      form: {
        checkin: "Date d'arrivée",
        checkout: "Date de départ", 
        guests: "Nombre d'invités",
        room_type: "Type de chambre",
        name: "Nom complet",
        email: "Email",
        phone: "Téléphone",
        special_requests: "Demandes spéciales",
        submit: "Réserver maintenant",
        success: "Réservation envoyée avec succès !"
      }
    },
    en: {
      title: "Reservation",
      form: {
        checkin: "Check-in date",
        checkout: "Check-out date",
        guests: "Number of guests", 
        room_type: "Room type",
        name: "Full name",
        email: "Email",
        phone: "Phone",
        special_requests: "Special requests",
        submit: "Book now",
        success: "Reservation sent successfully!"
      }
    }
  },

  images: {
    hero: "https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbHxlbnwwfHx8fDE3NTU0ODQxMjV8MA&ixlib=rb-4.1.0&q=85",
    rooms: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBob3RlbHxlbnwwfHx8fDE3NTU0ODQxMjV8MA&ixlib=rb-4.1.0&q=85",
      "https://images.unsplash.com/photo-1630587148265-761cbd139043?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBob3RlbHxlbnwwfHx8fDE3NTU0ODQxMjV8MA&ixlib=rb-4.1.0&q=85",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBob3RlbHxlbnwwfHx8fDE3NTU0ODQxMjV8MA&ixlib=rb-4.1.0&q=85"
    ],
    pool: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBob3RlbHxlbnwwfHx8fDE3NTU0ODQxMjV8MA&ixlib=rb-4.1.0&q=85",
    spa: "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg",
    gallery: [
      "https://images.unsplash.com/photo-1561501900-3701fa6a0864?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbHxlbnwwfHx8fDE3NTU0ODQxMjV8MA&ixlib=rb-4.1.0&q=85",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBob3RlbHxlbnwwfHx8fDE3NTU0ODQxMjV8MA&ixlib=rb-4.1.0&q=85",
      "https://images.unsplash.com/photo-1623718649591-311775a30c43?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxob3RlbCUyMHBvb2x8ZW58MHx8fHwxNzU1NDg0MTMxfDA&ixlib=rb-4.1.0&q=85",
      "https://images.unsplash.com/photo-1687834618283-1b9e12de54a7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwzfHxob3RlbCUyMHBvb2x8ZW58MHx8fHwxNzU1NDg0MTMxfDA&ixlib=rb-4.1.0&q=85",
      "https://images.pexels.com/photos/3212179/pexels-photo-3212179.jpeg",
      "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg"
    ]
  }
};

// Mock reservation data
export const mockReservations = [];

// Mock availability check
export const checkAvailability = (checkIn, checkOut, roomType) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        available: true,
        price: 2000,
        currency: 'gdes'
      });
    }, 1000);
  });
};

// Mock reservation submission
export const submitReservation = (reservationData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const reservation = {
        id: Date.now(),
        ...reservationData,
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      mockReservations.push(reservation);
      resolve(reservation);
    }, 1500);
  });
};