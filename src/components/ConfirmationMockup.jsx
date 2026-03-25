import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';

const ConfirmationMockup = ({ isOpen, onClose, data }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F4C81]/40 backdrop-blur-md z-[60] flex items-center justify-center p-6"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="fixed z-[70] w-full max-w-[320px] pointer-events-none"
          >
            {/* Phone Frame */}
            <div className="relative bg-[#1a1a1a] rounded-[3rem] p-3 shadow-2xl border-4 border-[#333] overflow-hidden pointer-events-auto">
              {/* Speaker/Camera Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#1a1a1a] rounded-b-2xl z-10" />
              
              <div className="bg-white h-[580px] rounded-[2.2rem] overflow-hidden flex flex-col">
                {/* Status Bar */}
                <div className="h-10 flex items-center justify-between px-8 pt-4">
                  <span className="text-[10px] font-bold">9:41</span>
                  <div className="flex gap-1.5 items-center">
                    <div className="w-3.5 h-2 border border-black rounded-[2px]" />
                    <div className="w-3.5 h-1.5 bg-black rounded-[1px]" />
                  </div>
                </div>

                {/* Chat App Header */}
                <div className="border-b border-gray-100 p-4 pt-6 flex flex-col items-center">
                  <div className="w-10 h-10 bg-[var(--primary)] rounded-full flex items-center justify-center text-white mb-1">
                    <Check size={20} />
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">CareConnect</span>
                  <h4 className="text-xs font-bold text-gray-800">Appointment Confirmed</h4>
                </div>

                {/* SMS Content */}
                <div className="flex-1 p-4 pt-8 space-y-4">
                  <div className="bg-gray-100 rounded-2xl rounded-bl-none p-4 text-[13px] leading-relaxed text-gray-800">
                    Hi <strong>{data.name}</strong>, your appointment with <strong>{data.specialist}</strong> has been successfully booked!
                  </div>
                  <div className="bg-[#0F4C81] text-white rounded-2xl p-5 shadow-lg space-y-3">
                    <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">Appointment Details</div>
                    <div className="space-y-1">
                      <div className="text-[15px] font-bold">{data.reason}</div>
                      <div className="text-sm opacity-90">{data.date}</div>
                      <div className="text-sm opacity-90">{data.time}</div>
                    </div>
                  </div>
                  <div className="text-center pt-4">
                    <button 
                      onClick={onClose}
                      className="text-[var(--primary)] text-xs font-bold hover:underline"
                    >
                      Dismiss Notification
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ConfirmationMockup;
