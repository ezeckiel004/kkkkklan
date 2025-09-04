import React, { useState } from 'react';
import { ArrowLeft, Calendar, Clock, Plus, Edit3, Trash2, Bell, ChevronLeft, ChevronRight } from 'lucide-react';

interface ScheduleManagementScreenProps {
  onBack: () => void;
}

const ScheduleManagementScreen: React.FC<ScheduleManagementScreenProps> = ({ onBack }) => {
  const [currentWeek, setCurrentWeek] = useState(0);
  const [selectedDate, setSelectedDate] = useState('');
  const [showAddSlot, setShowAddSlot] = useState(false);
  const [newSlot, setNewSlot] = useState({
    time: '',
    duration: 60,
    price: 8000,
    subject: '',
    recurring: false
  });

  const [schedule, setSchedule] = useState([
    {
      id: '1',
      date: '2025-01-20',
      time: '09:00',
      duration: 60,
      price: 8000,
      subject: 'Histoire du Mali',
      studentName: 'Aminata Diallo',
      status: 'confirmed'
    },
    {
      id: '2',
      date: '2025-01-20',
      time: '14:00',
      duration: 60,
      price: 8000,
      subject: 'Histoire du Mali',
      studentName: null,
      status: 'available'
    },
    {
      id: '3',
      date: '2025-01-21',
      time: '10:00',
      duration: 90,
      price: 12000,
      subject: 'Mathématiques',
      studentName: 'Ibrahim Keita',
      status: 'confirmed'
    }
  ]);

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

  const getScheduleForDate = (date: string) => {
    return schedule.filter(slot => slot.date === date).sort((a, b) => a.time.localeCompare(b.time));
  };

  const addTimeSlot = () => {
    if (selectedDate && newSlot.time) {
      const newScheduleSlot = {
        id: Date.now().toString(),
        date: selectedDate,
        time: newSlot.time,
        duration: newSlot.duration,
        price: newSlot.price,
        subject: newSlot.subject,
        studentName: null,
        status: 'available' as const
      };
      
      setSchedule([...schedule, newScheduleSlot]);
      setShowAddSlot(false);
      setNewSlot({
        time: '',
        duration: 60,
        price: 8000,
        subject: '',
        recurring: false
      });
    }
  };

  const removeTimeSlot = (slotId: string) => {
    setSchedule(schedule.filter(slot => slot.id !== slotId));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'available':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const subjects = ['Histoire du Mali', 'Mathématiques', 'Français', 'Sciences'];
  const timeSlots = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4 sticky top-0 z-40">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="p-2">
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-gray-800">Gestion des créneaux</h1>
            <p className="text-sm text-gray-600">Définissez vos disponibilités</p>
          </div>
          <button className="p-2 text-gray-600">
            <Bell size={24} />
          </button>
        </div>
      </div>

      <div className="p-4 pb-20">
        {/* Calendar Navigation */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">Calendrier</h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentWeek(Math.max(0, currentWeek - 1))}
                disabled={currentWeek === 0}
                className="p-2 disabled:opacity-50 hover:bg-gray-100 rounded-lg"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => setCurrentWeek(currentWeek + 1)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map(day => {
              const daySchedule = getScheduleForDate(day.date);
              const hasSlots = daySchedule.length > 0;
              
              return (
                <button
                  key={day.date}
                  onClick={() => setSelectedDate(day.date)}
                  className={`p-3 rounded-lg text-center transition-colors relative ${
                    selectedDate === day.date
                      ? 'bg-blue-500 text-white'
                      : day.isToday
                      ? 'bg-blue-100 text-blue-600'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <div className="text-xs font-medium">{day.dayName}</div>
                  <div className="text-lg font-bold">{day.day}</div>
                  {hasSlots && (
                    <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Date Schedule */}
        {selectedDate && (
          <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800">
                {new Date(selectedDate).toLocaleDateString('fr-FR', { 
                  weekday: 'long', 
                  day: 'numeric', 
                  month: 'long' 
                })}
              </h2>
              <button
                onClick={() => setShowAddSlot(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
              >
                <Plus size={16} />
                <span>Ajouter</span>
              </button>
            </div>

            <div className="space-y-3">
              {getScheduleForDate(selectedDate).map(slot => (
                <div key={slot.id} className={`border rounded-lg p-3 ${getStatusColor(slot.status)}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <Clock size={16} />
                        <span className="font-medium">{slot.time}</span>
                        <span className="text-sm">({slot.duration} min)</span>
                      </div>
                      <div className="text-sm mb-1">{slot.subject}</div>
                      {slot.studentName ? (
                        <div className="text-sm font-medium">Avec {slot.studentName}</div>
                      ) : (
                        <div className="text-sm">Disponible</div>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{slot.price.toLocaleString()} FCFA</div>
                      <div className="flex items-center space-x-1 mt-1">
                        <button className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                          <Edit3 size={14} />
                        </button>
                        <button
                          onClick={() => removeTimeSlot(slot.id)}
                          className="p-1 text-red-600 hover:bg-red-50 rounded"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {getScheduleForDate(selectedDate).length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Calendar className="mx-auto mb-2" size={48} />
                  <p>Aucun créneau défini pour cette date</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Statistiques</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {schedule.filter(s => s.status === 'available').length}
              </div>
              <div className="text-sm text-gray-600">Créneaux libres</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {schedule.filter(s => s.status === 'confirmed').length}
              </div>
              <div className="text-sm text-gray-600">Cours confirmés</div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Slot Modal */}
      {showAddSlot && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Ajouter un créneau</h3>
              <button
                onClick={() => setShowAddSlot(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Heure</label>
                <select
                  value={newSlot.time}
                  onChange={(e) => setNewSlot({...newSlot, time: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Choisir une heure</option>
                  {timeSlots.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Durée (min)</label>
                  <select
                    value={newSlot.duration}
                    onChange={(e) => setNewSlot({...newSlot, duration: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value={60}>60 min</option>
                    <option value={90}>90 min</option>
                    <option value={120}>120 min</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Prix (FCFA)</label>
                  <input
                    type="number"
                    value={newSlot.price}
                    onChange={(e) => setNewSlot({...newSlot, price: parseInt(e.target.value) || 0})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Matière</label>
                <select
                  value={newSlot.subject}
                  onChange={(e) => setNewSlot({...newSlot, subject: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Choisir une matière</option>
                  {subjects.map(subject => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="recurring"
                  checked={newSlot.recurring}
                  onChange={(e) => setNewSlot({...newSlot, recurring: e.target.checked})}
                  className="w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
                />
                <label htmlFor="recurring" className="text-sm font-medium text-gray-700">
                  Répéter chaque semaine
                </label>
              </div>
              
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowAddSlot(false)}
                  className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={addTimeSlot}
                  className="flex-1 py-3 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition-colors"
                >
                  Ajouter
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleManagementScreen;