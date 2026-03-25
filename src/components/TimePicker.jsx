import React from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

const TimePicker = ({ onSelect }) => {
  const slots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', 
    '11:00 AM', '01:30 PM', '02:00 PM', '02:30 PM',
    '03:00 PM', '04:00 PM'
  ];

  return (
    <div className="bg-white/80 p-6 rounded-3xl border border-[var(--glass-border)] shadow-md animate-in">
      <h3 className="text-[15px] font-bold text-[var(--primary)] mb-5 flex items-center gap-2 uppercase tracking-tight">
        <Clock size={18} className="text-[var(--secondary)]" /> Select Time
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {slots.map((time, idx) => (
          <motion.button
            key={idx}
            whileHover={{ y: -3, backgroundColor: 'var(--secondary-soft)', borderColor: 'var(--secondary)' }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onSelect(time)}
            className="p-4 bg-white border border-gray-100 rounded-2xl text-[13px] font-bold text-[var(--text-main)] transition-all hover:shadow-md"
          >
            {time}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default TimePicker;
