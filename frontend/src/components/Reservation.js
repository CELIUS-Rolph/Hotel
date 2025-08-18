import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Calendar, Users, Phone, Mail, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { mockData } from '../mock';
import { useToast } from '../hooks/use-toast';
import { checkAvailability, createReservation } from '../services/api';

const Reservation = () => {
  const { currentLanguage } = useLanguage();
  const reservationData = mockData.reservation[currentLanguage];
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
    roomType: '',
    name: '',
    email: '',
    phone: '',
    specialRequests: ''
  });

  const [loading, setLoading] = useState(false);
  const [checkingAvailability, setCheckingAvailability] = useState(false);
  const [availability, setAvailability] = useState(null);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Reset availability when dates or room type change
    if (['checkIn', 'checkOut', 'roomType'].includes(field)) {
      setAvailability(null);
    }
  };

  const handleCheckAvailability = async () => {
    if (!formData.checkIn || !formData.checkOut || !formData.roomType) {
      toast({
        title: currentLanguage === 'fr' ? "Informations manquantes" : "Missing information",
        description: currentLanguage === 'fr' 
          ? "Veuillez remplir les dates et le type de chambre" 
          : "Please fill in dates and room type",
        variant: "destructive"
      });
      return;
    }

    setCheckingAvailability(true);
    try {
      const availabilityData = {
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        roomType: formData.roomType,
        numGuests: formData.guests
      };

      const result = await checkAvailability(availabilityData);
      setAvailability(result);
      
      if (result.available && result.rooms.length > 0) {
        toast({
          title: currentLanguage === 'fr' ? "Disponibilité confirmée" : "Availability confirmed",
          description: currentLanguage === 'fr' 
            ? `${result.rooms.length} chambre(s) disponible(s)` 
            : `${result.rooms.length} room(s) available`
        });
      } else {
        toast({
          title: currentLanguage === 'fr' ? "Aucune disponibilité" : "No availability",
          description: result.message || (currentLanguage === 'fr' 
            ? "Aucune chambre disponible pour ces dates" 
            : "No rooms available for these dates"),
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Availability check error:', error);
      toast({
        title: currentLanguage === 'fr' ? "Erreur de vérification" : "Check error",
        description: error.message || (currentLanguage === 'fr' 
          ? "Erreur lors de la vérification de disponibilité" 
          : "Error checking availability"),
        variant: "destructive"
      });
    } finally {
      setCheckingAvailability(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: currentLanguage === 'fr' ? "Informations manquantes" : "Missing information",
        description: currentLanguage === 'fr' 
          ? "Veuillez remplir tous les champs obligatoires" 
          : "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    if (!availability || !availability.available) {
      toast({
        title: currentLanguage === 'fr' ? "Vérifiez la disponibilité" : "Check availability",
        description: currentLanguage === 'fr' 
          ? "Veuillez d'abord vérifier la disponibilité" 
          : "Please check availability first",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const reservationRequest = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        roomType: formData.roomType,
        guests: formData.guests,
        specialRequests: formData.specialRequests,
        language: currentLanguage
      };

      const result = await createReservation(reservationRequest);
      
      if (result.success) {
        toast({
          title: currentLanguage === 'fr' ? "Réservation confirmée!" : "Reservation confirmed!",
          description: currentLanguage === 'fr' 
            ? `Votre réservation #${result.reservation_id} a été créée avec succès` 
            : `Your reservation #${result.reservation_id} has been created successfully`
        });

        // Reset form
        setFormData({
          checkIn: '',
          checkOut: '',
          guests: '2',
          roomType: '',
          name: '',
          email: '',
          phone: '',
          specialRequests: ''
        });
        setAvailability(null);
      }
      
    } catch (error) {
      console.error('Reservation error:', error);
      toast({
        title: currentLanguage === 'fr' ? "Erreur de réservation" : "Reservation error",
        description: error.message || (currentLanguage === 'fr' 
          ? "Erreur lors de la création de la réservation" 
          : "Error creating reservation"),
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const roomOptions = mockData.rooms[currentLanguage].types.map(room => ({
    value: room.name,
    label: `${room.name} - ${room.price}`
  }));

  return (
    <section id="reservation" className="py-20 bg-gradient-to-br from-white to-teal-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-teal-100 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
              <span className="text-teal-700 font-medium text-sm uppercase tracking-wider">
                {reservationData.title}
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-teal-900 mb-6">
              {currentLanguage === 'fr' ? 'Réservez Votre Séjour' : 'Book Your Stay'}
            </h2>
            
            <p className="text-lg text-teal-600">
              {currentLanguage === 'fr' 
                ? 'Remplissez le formulaire ci-dessous pour une réservation en temps réel.'
                : 'Fill out the form below for a real-time reservation.'
              }
            </p>
          </div>

          <Card className="shadow-2xl border-0 bg-white">
            <CardHeader className="bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-t-lg">
              <CardTitle className="text-2xl font-bold text-center">
                {currentLanguage === 'fr' ? 'Formulaire de Réservation' : 'Reservation Form'}
              </CardTitle>
            </CardHeader>
            
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* Date Selection */}
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="checkin" className="text-teal-800 font-medium flex items-center space-x-2">
                      <Calendar size={16} />
                      <span>{reservationData.form.checkin}</span>
                    </Label>
                    <Input
                      id="checkin"
                      type="date"
                      value={formData.checkIn}
                      onChange={(e) => handleInputChange('checkIn', e.target.value)}
                      className="border-teal-200 focus:border-teal-500 focus:ring-teal-500"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="checkout" className="text-teal-800 font-medium flex items-center space-x-2">
                      <Calendar size={16} />
                      <span>{reservationData.form.checkout}</span>
                    </Label>
                    <Input
                      id="checkout"
                      type="date"
                      value={formData.checkOut}
                      onChange={(e) => handleInputChange('checkOut', e.target.value)}
                      className="border-teal-200 focus:border-teal-500 focus:ring-teal-500"
                      min={formData.checkIn || new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="guests" className="text-teal-800 font-medium flex items-center space-x-2">
                      <Users size={16} />
                      <span>{reservationData.form.guests}</span>
                    </Label>
                    <Select value={formData.guests} onValueChange={(value) => handleInputChange('guests', value)}>
                      <SelectTrigger className="border-teal-200 focus:border-teal-500 focus:ring-teal-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1</SelectItem>
                        <SelectItem value="2">2</SelectItem>
                        <SelectItem value="3">3</SelectItem>
                        <SelectItem value="4">4</SelectItem>
                        <SelectItem value="5">5+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Room Type Selection */}
                <div className="space-y-2">
                  <Label htmlFor="roomType" className="text-teal-800 font-medium">
                    {reservationData.form.room_type}
                  </Label>
                  <Select value={formData.roomType} onValueChange={(value) => handleInputChange('roomType', value)}>
                    <SelectTrigger className="border-teal-200 focus:border-teal-500 focus:ring-teal-500">
                      <SelectValue placeholder={currentLanguage === 'fr' ? 'Choisir une chambre' : 'Select a room'} />
                    </SelectTrigger>
                    <SelectContent>
                      {roomOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Availability Check */}
                <div className="flex items-center space-x-4">
                  <Button
                    type="button"
                    onClick={handleCheckAvailability}
                    disabled={checkingAvailability}
                    variant="outline"
                    className="border-teal-500 text-teal-600 hover:bg-teal-50"
                  >
                    {checkingAvailability && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {currentLanguage === 'fr' ? 'Vérifier la Disponibilité' : 'Check Availability'}
                  </Button>
                  
                  {availability && (
                    <div className={`flex items-center space-x-2 ${availability.available ? 'text-green-600' : 'text-red-600'}`}>
                      {availability.available ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                      <span className="text-sm font-medium">
                        {availability.available && availability.rooms.length > 0
                          ? `${currentLanguage === 'fr' ? 'Disponible' : 'Available'} - ${availability.rooms[0].total_price} ${availability.rooms[0].currency} (${availability.total_nights} ${currentLanguage === 'fr' ? 'nuits' : 'nights'})`
                          : availability.message || (currentLanguage === 'fr' ? 'Non disponible' : 'Not available')
                        }
                      </span>
                    </div>
                  )}
                </div>

                {/* Personal Information */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-teal-800 font-medium">
                      {reservationData.form.name} *
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="border-teal-200 focus:border-teal-500 focus:ring-teal-500"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-teal-800 font-medium flex items-center space-x-2">
                      <Mail size={16} />
                      <span>{reservationData.form.email} *</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="border-teal-200 focus:border-teal-500 focus:ring-teal-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-teal-800 font-medium flex items-center space-x-2">
                    <Phone size={16} />
                    <span>{reservationData.form.phone} *</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="border-teal-200 focus:border-teal-500 focus:ring-teal-500"
                    placeholder="+509 XXXX XXXX"
                    required
                  />
                </div>

                {/* Special Requests */}
                <div className="space-y-2">
                  <Label htmlFor="requests" className="text-teal-800 font-medium">
                    {reservationData.form.special_requests}
                  </Label>
                  <Textarea
                    id="requests"
                    value={formData.specialRequests}
                    onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                    className="border-teal-200 focus:border-teal-500 focus:ring-teal-500 min-h-[100px]"
                    placeholder={currentLanguage === 'fr' 
                      ? 'Demandes spéciales, allergies, préférences...'
                      : 'Special requests, allergies, preferences...'
                    }
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={loading || !availability?.available}
                  className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white py-4 text-lg font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                  {reservationData.form.submit}
                </Button>
                
                {/* Contact Info */}
                <div className="text-center pt-6 border-t border-teal-100">
                  <p className="text-teal-600 mb-4">
                    {currentLanguage === 'fr' 
                      ? 'Ou contactez-nous directement :'
                      : 'Or contact us directly:'
                    }
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6">
                    <a 
                      href={`tel:${mockData.contact.phone}`}
                      className="flex items-center space-x-2 text-teal-700 hover:text-teal-900 transition-colors"
                    >
                      <Phone size={16} />
                      <span>{mockData.contact.phone}</span>
                    </a>
                    <a 
                      href={`mailto:${mockData.contact.email}`}
                      className="flex items-center space-x-2 text-teal-700 hover:text-teal-900 transition-colors"
                    >
                      <Mail size={16} />
                      <span>{mockData.contact.email}</span>
                    </a>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Reservation;