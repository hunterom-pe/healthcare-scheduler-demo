import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Calendar, Clock, User, CheckCircle, ChevronRight, Send, Plus } from 'lucide-react';
import CalendarGrid from './CalendarGrid';
import TimePicker from './TimePicker';
import SpecialistList from './SpecialistList';
import ConfirmationMockup from './ConfirmationMockup';

const ChatInterface = () => {
  const [messages, setMessages] = useState([
    { id: 1, type: 'ai', text: "Hello! I'm your Care Assistant. I can help you schedule an appointment. May I start by getting your name?", sender: 'CareBot' }
  ]);
  const [step, setStep] = useState('name');
  const [userData, setUserData] = useState({ name: '', date: '', time: '', reason: '', specialist: '' });
  const [isMockupOpen, setIsMockupOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const addMessage = (text, type = 'ai') => {
    setMessages(prev => [...prev, { id: Date.now(), type, text }]);
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;
    
    const userText = inputValue.trim();
    addMessage(userText, 'user');
    setInputValue('');

    // Topic Guardrail
    if (isOffTopic(userText)) {
      setTimeout(() => {
        addMessage("I'm here to assist with your healthcare scheduling and provider information. For other topics, I recommend consulting the appropriate resources. How can I help with your appointment today?");
      }, 600);
      return;
    }

    // Logic flow
    setTimeout(() => {
      processNextStep(userText);
    }, 600);
  };

  const isOffTopic = (input) => {
    const offTopicKeywords = ['movie', 'film', 'actor', 'weather', 'recipe', 'game', 'sport', 'joke', 'song', 'music'];
    const lowerInput = input.toLowerCase();
    return offTopicKeywords.some(keyword => lowerInput.includes(keyword));
  };

  const processNextStep = (input) => {
    switch (step) {
      case 'name':
        setUserData({ ...userData, name: input });
        addMessage(`Nice to meet you, ${input}. What is the reason for your visit today?`);
        setStep('reason');
        break;
      case 'reason':
        setUserData({ ...userData, reason: input });
        addMessage("Understood. I've found a few specialists who can help with that. Please choose one below:");
        setStep('specialist');
        break;
      default:
        break;
    }
  };

  const handleSpecialistSelect = (specialist) => {
    setUserData({ ...userData, specialist });
    addMessage(`Perfect. Scheduling with ${specialist}. Now, let's find a date:`);
    setStep('date');
  };

  const handleDateSelect = (date) => {
    setUserData({ ...userData, date });
    addMessage(`You selected ${date}. Now, let's pick a time:`);
    setStep('time');
  };

  const handleTimeSelect = (time) => {
    setUserData({ ...userData, time });
    addMessage(`Great! I've Penciled you in with ${userData.specialist} for ${userData.date} at ${time}. Does this look correct?`);
    setStep('confirm');
  };

  const handleConfirm = () => {
    // Save to local storage
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    const newAppointment = { ...userData, id: Date.now() };
    localStorage.setItem('appointments', JSON.stringify([...appointments, newAppointment]));
    
    addMessage("Wonderful! Your appointment has been secured. You will receive a confirmation shortly. Is there anything else I can help you with?");
    setStep('final');
    setIsMockupOpen(true);
    
    // Trigger any global update if needed (e.g., dashboard refresh)
    window.dispatchEvent(new Event('appointmentBooked'));
  };

  return (
    <div className="glass-card flex flex-col h-full animate-in relative">
      {/* Header */}
      <div className="p-7 border-b border-[var(--glass-border)] bg-gradient-to-r from-[#0F4C81] to-[#1A5A8F] text-white flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-inner">
          <Heart className="text-white fill-white" size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold tracking-tight">Care Assistant</h2>
          <div className="flex items-center gap-2 mt-0.5 text-xs font-semibold text-[#48C9B0]">
            <span className="w-2 h-2 rounded-full bg-[#48C9B0] shadow-[0_0_8px_#48C9B0]" />
            LIVE SUPPORT
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-7 space-y-8 bg-[#F4F7F9]/30" ref={scrollRef}>
        <AnimatePresence>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${m.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[88%] p-5 rounded-[22px] text-[15px] leading-relaxed shadow-sm ${
                  m.type === 'user' 
                    ? 'bg-[#0F4C81] text-white rounded-br-none shadow-[0_4px_15px_rgba(15,76,129,0.15)]' 
                    : 'bg-white text-[var(--text-main)] border border-[var(--glass-border)] rounded-bl-none shadow-[var(--shadow-soft)]'
                }`}
              >
                {m.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Dynamic Controls based on step */}
        {step === 'specialist' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
            <SpecialistList onSelect={handleSpecialistSelect} />
          </motion.div>
        )}

        {step === 'date' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
            <CalendarGrid onSelect={handleDateSelect} />
          </motion.div>
        )}
        
        {step === 'time' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
            <TimePicker onSelect={handleTimeSelect} />
          </motion.div>
        )}

        {step === 'confirm' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 flex flex-col gap-3">
             <div className="p-4 bg-[var(--secondary-soft)] border border-[var(--secondary)] rounded-2xl text-[var(--primary)] text-sm font-medium">
               Please review and confirm your slot.
             </div>
            <button onClick={handleConfirm} className="btn-primary py-4 rounded-2xl w-full flex items-center justify-center gap-2 text-base shadow-lg active:scale-95 transition-transform">
              <CheckCircle size={20} /> Secure Appointment
            </button>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      {['name', 'reason', 'final'].includes(step) && (
        <div className="p-8 border-t border-[var(--glass-border)] bg-white/80 backdrop-blur-xl">
          <div className="flex gap-3 p-2 bg-gray-50/50 border border-[var(--glass-border)] rounded-[20px] focus-within:bg-white focus-within:shadow-[0_0_0_2px_rgba(15,76,129,0.1)] transition-all">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={step === 'final' ? "Ask anything else..." : "Describe here..."}
              className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-[15px] font-medium placeholder:text-gray-400"
            />
            <button
              onClick={handleSend}
              className="w-12 h-12 bg-[#0F4C81] text-white rounded-2xl flex items-center justify-center hover:bg-[#48C9B0] hover:shadow-[0_4px_12px_rgba(72,201,176,0.3)] transition-all active:scale-90"
            >
              <Send size={20} className="ml-0.5" />
            </button>
          </div>
        </div>
      )}

      <ConfirmationMockup 
        isOpen={isMockupOpen} 
        onClose={() => setIsMockupOpen(false)} 
        data={userData} 
      />
    </div>
  );
};

export default ChatInterface;
