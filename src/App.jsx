import React, { useState } from 'react';
import ChatInterface from './components/ChatInterface';
import AppointmentsDashboard from './components/AppointmentsDashboard';
import { LayoutDashboard } from 'lucide-react';
import './App.css';

function App() {
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);

  return (
    <div className="app-container">
      {/* Decorative Background Blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      
      <main className="main-content">
        <ChatInterface />
      </main>

      {/* Dashboard Toggle */}
      <button 
        onClick={() => setIsDashboardOpen(true)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-white border border-[var(--glass-border)] rounded-2xl shadow-xl flex items-center justify-center text-[var(--primary)] hover:scale-110 active:scale-95 transition-all z-30 group"
      >
        <LayoutDashboard size={24} />
        <span className="absolute right-full mr-3 bg-[var(--primary)] text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">View Appointments</span>
      </button>

      <AppointmentsDashboard isOpen={isDashboardOpen} onClose={() => setIsDashboardOpen(false)} />
      
      <footer className="footer-info">
        <p>&copy; 2026 CareConnect Health Systems • Appointment Scheduler Demo</p>
      </footer>
    </div>
  );
}

export default App;
