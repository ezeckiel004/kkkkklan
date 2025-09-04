import React, { useState } from 'react';
import { ArrowLeft, Calendar, Clock, Video, MessageCircle, CreditCard, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { mockInstructors } from '../../data/mockData';

interface BookingScreenProps {
  onBack: () => void;
}

const BookingScreen: React.FC<BookingScreenProps> = ({ onBack }) => {
  const [selectedInstructor, setSelectedInstructor] = useState(mockInstructors[0]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  const [currentWeek, setCurrentWeek] = useState(0);

  const generateCalendarDays = () => {
    const days = [];
    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(today.getDate() + currentWeek * 7);
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      days.push({
        date: date.toISOString().split('T')[0],
        day: date.getDate(),
        dayName: date.toLocaleDateString('fr-FR', { weekday: 'short' }),
        isToday: date.toDateString() === today.toDateString()
      });
    }
    return days;
  };

  const calendarDays = generateCalendarDays();

  const getAvailableTimesForDate = (date: string) => {
    return selectedInstructor.availability.filter(slot => slot.date === date);
  };

  const handleBooking = () => {
    if (selectedDate && selectedTime) {
      setShowPayment(true);
    }
  };

  if (showPayment) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center space-x-4">
            <button onClick={() => setShowPayment(false)} className="p-2">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-bold text-gray-800">Paiement</h1>
          </div>
        </div>

        <div className="p-4 pb-20">
          {/* Booking Summary */}
          <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Récapitulatif</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Professeur</span>
                <span className="font-medium">{selectedInstructor.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date</span>
                <span className="font-medium">{new Date(selectedDate).toLocaleDateString('fr-FR')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Heure</span>
                <span className="font-medium">{selectedTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Durée</span>
                <span className="font-medium">1 heure</span>
              </div>
              <hr />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-orange-500">
                  {getAvailableTimesForDate(selectedDate).find(slot => slot.time === selectedTime)?.price.toLocaleString()} FCFA
                </span>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Méthode de paiement</h2>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-4 border-2 border-orange-500 rounded-xl bg-orange-50">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">OM</span>
                  </div>
                  <span className="font-medium">Orange Money</span>
                </div>
                <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
              </button>
              
              <button className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50">
                <div className="flex items-center space-x-3">
                  <CreditCard className="text-gray-400" size={24} />
                  <span className="font-medium">Carte bancaire</span>
                </div>
                <div className="w-4 h-4 border border-gray-300 rounded-full"></div>
              </button>
            </div>
          </div>

          {/* Orange Money Form */}
          <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-3">Informations Orange Money</h3>
            <div className="space-y-3">
              <input
                type="tel"
                placeholder="Numéro de téléphone"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <input
                type="password"
                placeholder="Code PIN"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Confirm Button */}
          <button className="w-full bg-orange-500 text-white py-4 rounded-xl font-semibold text-lg hover:bg-orange-600 transition-colors">
            Confirmer le paiement
          </button>

          {/* Virtual Room Preview */}
          <div className="bg-white rounded-xl p-4 mt-6 shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-3">Aperçu de la salle virtuelle</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-100 rounded-lg p-4 text-center">
                <Video className="mx-auto mb-2 text-gray-400" size={24} />
                <p className="text-sm text-gray-600">Caméra</p>
              </div>
              <div className="bg-gray-100 rounded-lg p-4 text-center">
                <MessageCircle className="mx-auto mb-2 text-gray-400" size={24} />
                <p className="text-sm text-gray-600">Chat</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4 sticky top-0 z-40">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="p-2">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-800">Réserver un cours</h1>
        </div>
      </div>

      <div className="p-4 pb-20">
        {/* Instructor Selection */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Choisir un professeur</h2>
          <div className="space-y-3">
            {mockInstructors.map(instructor => (
              <button
                key={instructor.id}
                onClick={() => {
                  setSelectedInstructor(instructor);
                  setSelectedDate('');
                  setSelectedTime('');
                }}
                className={`w-full flex items-center space-x-4 p-3 rounded-xl transition-colors ${
                  selectedInstructor.id === instructor.id
                    ? 'bg-orange-50 border-2 border-orange-500'
                    : 'border border-gray-200 hover:bg-gray-50'
                }`}
              >
                <img
                  src={instructor.avatar}
                  alt={instructor.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1 text-left">
                  <h3 className="font-semibold text-gray-800">{instructor.name}</h3>
                  <p className="text-gray-600 text-sm">{instructor.specialty}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <Star className="text-yellow-500" size={14} />
                    <span className="text-sm text-gray-600">{instructor.rating}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-primary-500">
                    {instructor.availability[0]?.price.toLocaleString()} FCFA
                  </div>
                  <div className="text-sm text-gray-500">/heure</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Calendar */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">Choisir une date</h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentWeek(Math.max(0, currentWeek - 1))}
                disabled={currentWeek === 0}
                className="p-2 disabled:opacity-50"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => setCurrentWeek(currentWeek + 1)}
                className="p-2"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map(day => (
              <button
                key={day.date}
                onClick={() => setSelectedDate(day.date)}
                className={`p-3 rounded-lg text-center transition-colors ${
                  selectedDate === day.date
                    ? 'bg-orange-500 text-white'
                    : day.isToday
                    ? 'bg-blue-100 text-blue-600'
                    : 'hover:bg-gray-100'
                }`}
              >
                <div className="text-xs font-medium">{day.dayName}</div>
                <div className="text-lg font-bold">{day.day}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Time Slots */}
        {selectedDate && (
          <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Horaires disponibles</h2>
            <div className="grid grid-cols-2 gap-3">
              {getAvailableTimesForDate(selectedDate).map(slot => (
                <button
                  key={slot.time}
                  onClick={() => setSelectedTime(slot.time)}
                  disabled={!slot.available}
                  className={`p-3 rounded-xl font-medium transition-colors ${
                    selectedTime === slot.time
                      ? 'bg-success text-white'
                      : slot.available
                      ? 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                      : 'bg-gray-50 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <Clock size={16} />
                    <span>{slot.time}</span>
                  </div>
                </button>
              ))}
            </div>
            
            {getAvailableTimesForDate(selectedDate).length === 0 && (
              <p className="text-center text-gray-500 py-8">
                Aucun créneau disponible pour cette date
              </p>
            )}
          </div>
        )}

        {/* Book Button */}
        {selectedDate && selectedTime && (
          <button
            onClick={handleBooking}
            className="w-full bg-primary-500 text-white py-4 rounded-xl font-semibold text-lg hover:bg-primary-600 transition-colors shadow-lg"
          >
            Réserver ce cours
          </button>
        )}
      </div>
    </div>
  );
};

export default BookingScreen;