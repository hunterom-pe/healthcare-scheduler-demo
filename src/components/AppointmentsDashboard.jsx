import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, User, X, Trash2 } from 'lucide-react';

const AppointmentsDashboard = ({ isOpen, onClose }) => {
  const [appointments, setAppointments] = useState([]);

  const loadAppointments = () => {
    const saved = JSON.parse(localStorage.getItem('appointments') || '[]');
    setAppointments(saved);
  };

  useEffect(() => {
    loadAppointments();
    window.addEventListener('appointmentBooked', loadAppointments);
    return () => window.removeEventListener('appointmentBooked', loadAppointments);
  }, []);

  const deleteAppointment = (id) => {
    const updated = appointments.filter(a => a.id !== id);
    localStorage.setItem('appointments', JSON.stringify(updated));
    setAppointments(updated);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 p-8 flex flex-col"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-[var(--primary)]">My Appointments</h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
              {appointments.length === 0 ? (
                <div className="text-center py-20 opacity-40">
                  <Calendar size={48} className="mx-auto mb-4" />
                  <p>No appointments booked yet.</p>
                </div>
              ) : (
                appointments.map((apt) => (
                  <motion.div
                    key={apt.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-5 border border-[var(--glass-border)] rounded-3xl bg-gray-50/50 flex flex-col gap-3 relative group"
                  >
                    <button 
                      onClick={() => deleteAppointment(apt.id)}
                      className="absolute top-4 right-4 p-2 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 rounded-xl"
                    >
                      <Trash2 size={16} />
                    </button>
                    
                    <div className="flex items-center gap-2 text-[var(--secondary)] font-bold text-xs uppercase tracking-wider">
                      <User size={14} /> {apt.specialist}
                    </div>
                    
                    <h3 className="font-bold text-[var(--primary)] text-lg">{apt.reason}</h3>
                    
                    <div className="flex gap-4 mt-1">
                      <div className="flex items-center gap-1.5 text-sm text-[var(--text-muted)]">
                        <Calendar size={14} /> {apt.date}
                      </div>
                      <div className="flex items-center gap-1.5 text-sm text-[var(--text-muted)]">
                        <Clock size={14} /> {apt.time}
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AppointmentsDashboard;
