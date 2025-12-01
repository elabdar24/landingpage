import React, { useState } from 'react';
import { Background } from './components/Background';
import { LandingPage } from './components/LandingPage';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { ViewState } from './types';

export default function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setView('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setView('landing');
  };

  return (
    <div className="relative min-h-screen flex flex-col font-sans text-stone-900 selection:bg-purple-200 selection:text-purple-900">
      <Background />

      <div className="flex-grow flex flex-col relative z-10">
        {view === 'landing' && (
          <LandingPage onNavigateToAdmin={() => setView('login')} />
        )}

        {view === 'login' && (
          <AdminLogin 
            onLogin={handleLoginSuccess} 
            onBack={() => setView('landing')} 
          />
        )}

        {view === 'dashboard' && isAuthenticated && (
          <AdminDashboard onLogout={handleLogout} />
        )}
        
        {/* Safety redirect if dashboard is accessed without auth */}
        {view === 'dashboard' && !isAuthenticated && (
           <AdminLogin 
            onLogin={handleLoginSuccess} 
            onBack={() => setView('landing')} 
          />
        )}
      </div>
    </div>
  );
}