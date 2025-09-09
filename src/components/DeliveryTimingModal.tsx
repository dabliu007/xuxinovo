import React, { useState } from 'react';
import { X, Clock, CalendarClock } from 'lucide-react';

interface DeliveryTimingModalProps {
  onClose: () => void;
  onSelectTiming: (type: 'now' | 'scheduled', scheduledTime?: { date: string; time: string }) => void;
}

export function DeliveryTimingModal({ onClose, onSelectTiming }: DeliveryTimingModalProps) {
  const [showScheduling, setShowScheduling] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  // Generate available dates (today and tomorrow)
  const availableDates = Array.from({ length: 2 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date.toISOString().split('T')[0];
  });

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Hoje';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Amanhã';
    }

    return date.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: '2-digit',
      month: 'long'
    });
  };

  const handleScheduleConfirm = () => {
    if (selectedDate && selectedTime) {
      onSelectTiming('scheduled', { date: selectedDate, time: selectedTime });
    }
  };

  const validateTime = (time: string) => {
    // Check if the time is in HH:mm format
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    if (!timeRegex.test(time)) return false;

    // Convert time to minutes for easy comparison
    const [hours, minutes] = time.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes;

    // Define valid time range (09:00 to 23:30)
    const startMinutes = 9 * 60; // 09:00
    const endMinutes = 23 * 60 + 30; // 23:30

    // Check if time is within valid range
    return totalMinutes >= startMinutes && totalMinutes <= endMinutes;
  };

  if (showScheduling) {
    return (
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-[9999] p-4">
        <div className="w-full max-w-lg mx-4 bg-white rounded-2xl shadow-xl">
          <div className="p-6 border-b border-gray-100">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Agendar Entrega</h2>
                <p className="text-sm text-emerald-600 mt-1">Escolha a data e horário para receber seu pedido</p>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Date Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Selecione a data
              </label>
              <div className="grid grid-cols-2 gap-2">
                {availableDates.map((date) => (
                  <button
                    key={date}
                    onClick={() => setSelectedDate(date)}
                    className={`p-3 rounded-lg border text-center transition-colors ${
                      selectedDate === date
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-gray-200 hover:border-emerald-200'
                    }`}
                  >
                    <span className="capitalize">{formatDate(date)}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Input */}
            {selectedDate && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Digite o horário desejado (09:00 às 23:30)
                </label>
                <input
                  type="time"
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  min="09:00"
                  max="23:30"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  required
                />
                <p className="mt-1 text-xs text-gray-500">
                  Horário de funcionamento: 09:00 às 23:30
                </p>
              </div>
            )}
          </div>

          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <button
              onClick={handleScheduleConfirm}
              disabled={!selectedDate || !selectedTime || !validateTime(selectedTime)}
              className="w-full bg-emerald-600 text-white py-3 rounded-xl font-medium hover:bg-emerald-700 transition-colors disabled:bg-gray-200 disabled:cursor-not-allowed"
            >
              Confirmar Agendamento
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-[9999]">
      <div className="w-full max-w-lg mx-4 bg-white rounded-2xl shadow-xl">
        <div className="p-6 border-b border-gray-100">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900">Como você quer receber seu pedido?</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <button
            onClick={() => onSelectTiming('now')}
            className="w-full p-6 bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl border border-emerald-100 hover:border-emerald-300 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center group-hover:bg-emerald-200 transition-colors">
                <Clock className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Quero receber agora</h3>
                <p className="text-sm text-emerald-600">Entrega em até 30-45 minutos</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => setShowScheduling(true)}
            className="w-full p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100 hover:border-blue-300 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                <CalendarClock className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Quero agendar a entrega</h3>
                <p className="text-sm text-blue-600">Escolha data e hora para receber</p>
              </div>
            </div>
          </button>
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50">
          <p className="text-sm text-gray-600 text-center">
            Escolha como quer receber seu pedido para prosseguir com o pagamento
          </p>
        </div>
      </div>
    </div>
  );
}