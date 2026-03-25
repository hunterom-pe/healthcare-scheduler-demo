import React from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

const CalendarGrid = ({ onSelect }) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  // Simple mock calendar for the next 14 days
  const today = new Date();
  const dates = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(today.getDate() + i + 1); // Starting from tomorrow
    return d;
  });

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <div className="bg-white/80 p-6 rounded-3xl border border-[var(--glass-border)] shadow-md animate-in">
      <h3 className="text-[15px] font-bold text-[var(--primary)] mb-5 flex items-center gap-2 uppercase tracking-tight">
        <Calendar size={18} className="text-[var(--secondary)]" /> Choose a Date
      </h3>
      <div className="grid grid-cols-2 gap-4">
        {dates.map((date, idx) => (
          <motion.button
            key={idx}
            whileHover={{ y: -3, boxShadow: '0 8px 20px rgba(0,0,0,0.06)', borderColor: 'var(--secondary)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(formatDate(date))}
            className="p-4 bg-white border border-gray-100 rounded-[20px] text-xs font-medium text-[var(--text-main)] transition-all text-left flex flex-col gap-1.5 group"
          >
            <span className="text-[var(--text-muted)] text-[10px] font-bold uppercase tracking-widest group-hover:text-[var(--secondary)] transition-colors">{date.toLocaleDateString('en-US', { weekday: 'long' })}</span>
            <span className="text-[15px] font-bold">{date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default CalendarGrid;
