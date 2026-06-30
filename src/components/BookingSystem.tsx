import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, CheckCircle, ArrowRight, User, AlertCircle, Sparkles } from 'lucide-react';
import { ServiceItem } from '../types';

interface BookingSystemProps {
  services: ServiceItem[];
  onSubmitBooking: (bookingData: { serviceId: string; serviceName: string; date: string; time: string }) => void;
}

export default function BookingSystem({ services, onSubmitBooking }: BookingSystemProps) {
  const [selectedServiceId, setSelectedServiceId] = useState(services[0]?.id || '');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Time Slots
  const timeSlots = [
    '09:00 AM',
    '10:30 AM',
    '01:00 PM',
    '02:30 PM',
    '04:00 PM',
    '05:30 PM'
  ];

  // Helper to generate the next 10 available days for booking
  const getNextBookingDays = () => {
    const days = [];
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    for (let i = 1; i <= 10; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      days.push({
        dayName: weekdays[d.getDay()],
        dayNum: d.getDate(),
        month: months[d.getMonth()],
        fullString: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
      });
    }
    return days;
  };

  const bookingDays = getNextBookingDays();

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedServiceId || !selectedDate || !selectedTimeSlot) return;

    const selectedService = services.find(s => s.id === selectedServiceId);
    if (selectedService) {
      onSubmitBooking({
        serviceId: selectedService.id,
        serviceName: selectedService.title,
        date: selectedDate,
        time: selectedTimeSlot
      });
      setIsSuccess(true);
    }
  };

  const selectedServiceObj = services.find(s => s.id === selectedServiceId);

  return (
    <section id="booking-section" className="bg-brand-bg py-20 border-b border-brand-dark/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-brand-muted block mb-2">04 / Seamless Scheduling</span>
          <h2 className="text-3xl font-serif text-brand-dark">Book an Interactive Design Consultation</h2>
          <div className="w-16 h-[1.5px] bg-brand-dark/25 mx-auto mt-4" />
          <p className="text-xs text-brand-muted max-w-lg mx-auto mt-4 font-sans leading-relaxed">
            Connect with Shhalini for an exclusive 1-on-1 branding alignment, personal wardrobe styling, or creative custom design review.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-white border border-brand-dark/10 p-6 sm:p-10 rounded-none shadow-none"
            >
              <form onSubmit={handleBookingSubmit} className="space-y-8">
                
                {/* 1. Choose Service */}
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange mb-3 font-bold">
                    Step 1: Select Creative Service
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {services.map((service) => (
                      <div
                        id={`booking-service-opt-${service.id}`}
                        key={service.id}
                        onClick={() => setSelectedServiceId(service.id)}
                        className={`p-5 rounded-none border cursor-pointer transition-all ${
                          selectedServiceId === service.id
                            ? 'border-brand-orange bg-brand-bg shadow-none'
                            : 'border-brand-dark/10 bg-brand-bg/50 hover:bg-white'
                        }`}
                      >
                        <h4 className="text-sm font-serif font-medium text-brand-dark mb-1">{service.title}</h4>
                        <div className="flex justify-between items-center text-[10px] font-mono text-brand-orange">
                          <span className="uppercase tracking-widest">{service.category}</span>
                          <span className="font-semibold text-brand-dark">{service.priceRange}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Service Details Card */}
                {selectedServiceObj && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-none bg-brand-light/30 border border-brand-dark/10 text-xs text-brand-muted font-sans"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-4 h-4 text-brand-orange" />
                      <span className="font-semibold text-brand-dark">Included Deliverables:</span>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 list-inside list-disc">
                      {selectedServiceObj.deliverables.map((item, idx) => (
                        <li key={idx} className="text-xs text-brand-muted">{item}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {/* 2. Custom Visual Calendar */}
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange mb-3 font-bold">
                    Step 2: Choose Date
                  </label>
                  
                  <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-thin">
                    {bookingDays.map((day, idx) => {
                      const isChosen = selectedDate === day.fullString;
                      return (
                        <button
                          id={`booking-day-${day.fullString}`}
                          type="button"
                          key={idx}
                          onClick={() => setSelectedDate(day.fullString)}
                          className={`flex-shrink-0 w-16 py-3.5 rounded-none border flex flex-col items-center justify-center transition-all cursor-pointer ${
                            isChosen
                              ? 'border-brand-dark bg-brand-dark text-white font-bold shadow-md'
                              : 'border-brand-dark/10 bg-white text-brand-dark hover:border-brand-dark/30'
                          }`}
                        >
                          <span className="text-[9px] font-mono uppercase tracking-wider opacity-85">{day.dayName}</span>
                          <span className="text-xl font-bold leading-tight my-0.5">{day.dayNum}</span>
                          <span className="text-[9px] font-mono uppercase tracking-wider opacity-85">{day.month}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Choose Time Slot */}
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange mb-3 font-bold">
                    Step 3: Select Available Time (US Pacific)
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                    {timeSlots.map((slot, idx) => {
                      const isChosen = selectedTimeSlot === slot;
                      return (
                        <button
                          id={`booking-slot-${idx}`}
                          type="button"
                          key={idx}
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`py-3 px-1 text-[10px] font-mono font-bold rounded-none border text-center transition-all cursor-pointer ${
                            isChosen
                              ? 'border-brand-orange bg-brand-orange text-white'
                              : 'border-brand-dark/10 bg-white text-brand-dark hover:bg-brand-light'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Action Submit */}
                <div className="border-t border-brand-dark/10 pt-6 flex flex-col sm:flex-row sm:justify-between items-center gap-4">
                  <div className="flex items-center gap-2.5 text-xs text-brand-muted font-sans">
                    <AlertCircle className="w-4 h-4 text-brand-orange" />
                    <span>Video links and calendar invites will be sent automatically.</span>
                  </div>
                  <button
                    id="submit-booking-btn"
                    type="submit"
                    disabled={!selectedServiceId || !selectedDate || !selectedTimeSlot}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-dark text-white font-mono font-bold text-[10px] uppercase tracking-widest px-6 py-4 hover:bg-brand-orange transition-all disabled:opacity-40 disabled:pointer-events-none rounded-none cursor-pointer"
                  >
                    Confirm Appointment
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </form>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white border border-brand-orange p-8 sm:p-12 text-center rounded-none"
            >
              <div className="w-16 h-16 bg-brand-light border border-brand-dark/10 rounded-none flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-brand-orange" />
              </div>
              <h3 className="text-2xl font-serif text-brand-dark mb-2 font-medium">Booking Confirmed!</h3>
              <p className="text-xs text-brand-muted max-w-md mx-auto mb-6 font-sans leading-relaxed">
                Your consulting session for <span className="font-semibold text-brand-dark">{selectedServiceObj?.title}</span> is scheduled on <span className="font-semibold text-brand-dark">{selectedDate}</span> at <span className="font-semibold text-brand-dark">{selectedTimeSlot}</span>.
              </p>

              <div className="bg-brand-bg border border-brand-dark/10 p-5 max-w-sm mx-auto text-left space-y-3 mb-8 rounded-none">
                <div className="flex items-center gap-3 text-xs text-brand-muted font-sans">
                  <User className="w-4 h-4 text-brand-orange" />
                  <span>Host: <strong className="text-brand-dark">Shhalini</strong> (Lead Designer)</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-brand-muted font-sans">
                  <Calendar className="w-4 h-4 text-brand-orange" />
                  <span>Date: <strong className="text-brand-dark">{selectedDate}</strong></span>
                </div>
                <div className="flex items-center gap-3 text-xs text-brand-muted font-sans">
                  <Clock className="w-4 h-4 text-brand-orange" />
                  <span>Time: <strong className="text-brand-dark">{selectedTimeSlot}</strong></span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <button
                  id="book-another-btn"
                  onClick={() => {
                    setSelectedDate('');
                    setSelectedTimeSlot('');
                    setIsSuccess(false);
                  }}
                  className="px-5 py-3 rounded-none border border-brand-dark/15 bg-brand-bg text-[10px] font-mono font-bold uppercase tracking-widest text-brand-dark hover:bg-brand-light transition-colors cursor-pointer"
                >
                  Book Another Service
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
