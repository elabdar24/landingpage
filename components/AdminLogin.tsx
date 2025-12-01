import React, { useState } from 'react';
import { Lock, ArrowLeft, ShieldCheck } from 'lucide-react';

interface AdminLoginProps {
  onLogin: () => void;
  onBack: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin, onBack }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate network delay for security feel
    setTimeout(() => {
      if (email === 'elabdar24@gmail.com' && password === 'Usbmaxell') {
        onLogin();
      } else {
        setError('Invalid credentials');
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] w-full max-w-md mx-auto p-6 animate-fade-in">
      <div className="bg-white/60 backdrop-blur-xl border border-stone-200 shadow-xl rounded-2xl p-8 w-full">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-stone-900 p-3 rounded-full mb-4 shadow-lg">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-stone-900 tracking-tight">Superadmin Access</h2>
          <p className="text-stone-500 text-sm mt-1">Restricted area. Authorized personnel only.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 bg-white border border-stone-200 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900/20 focus:border-stone-900 transition-all"
              placeholder="admin@example.com"
            />
          </div>
          
          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 bg-white border border-stone-200 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900/20 focus:border-stone-900 transition-all"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="text-red-600 text-xs bg-red-50 p-2 rounded border border-red-100 font-medium text-center">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 mt-2 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-lg shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {isLoading ? 'Verifying...' : 'Authenticate'}
          </button>
        </form>

        <button 
          onClick={onBack}
          className="w-full mt-4 py-2 text-stone-500 hover:text-stone-800 text-sm font-medium flex items-center justify-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Site
        </button>
      </div>
    </div>
  );
};