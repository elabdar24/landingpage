
import React, { useEffect, useState } from 'react';
import { LogOut, Users, Download, Trash2, Calendar, Mail, Database } from 'lucide-react';
import { Subscriber } from '../types';
import { getSubscribers, clearSubscribers } from '../services/subscriberService';

interface AdminDashboardProps {
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSubscribers = async () => {
    setIsLoading(true);
    try {
      const data = await getSubscribers();
      // Sort by timestamp descending
      setSubscribers(data.sort((a, b) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      ));
    } catch (e) {
      console.error("Failed to load subscribers", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const handleClearData = async () => {
    if (window.confirm('Are you sure you want to delete all waitlist data? This cannot be undone.')) {
      await clearSubscribers();
      setSubscribers([]);
    }
  };

  const handleDownloadCSV = () => {
    const headers = ['Email', 'Date Joined', 'User Agent'];
    const rows = subscribers.map(s => [s.email, new Date(s.timestamp).toLocaleString(), s.userAgent || '-']);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `waitlist_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-6 animate-fade-in">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-white/60 backdrop-blur-md p-6 rounded-2xl border border-stone-200 shadow-sm">
        <div>
          <h1 className="text-3xl font-bold text-stone-900 flex items-center gap-3">
            Waitlist Manager
            <span className="text-sm font-normal px-3 py-1 bg-purple-100 text-purple-800 rounded-full border border-purple-200 flex items-center gap-1">
              <Database className="w-3 h-3" />
              SQLite / Local
            </span>
          </h1>
          <p className="text-stone-500 mt-1">Overview of early access signups</p>
        </div>
        
        <button 
          onClick={onLogout}
          className="flex items-center gap-2 px-4 py-2 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-lg font-medium transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white/80 p-6 rounded-xl border border-stone-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-full">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-stone-900">
              {isLoading ? '...' : subscribers.length}
            </div>
            <div className="text-xs text-stone-500 font-medium uppercase tracking-wide">Total Subscribers</div>
          </div>
        </div>
        
        <div className="bg-white/80 p-6 rounded-xl border border-stone-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-full">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-stone-900">
              {isLoading ? '...' : (subscribers.length > 0 ? new Date(subscribers[0].timestamp).toLocaleDateString() : '-')}
            </div>
            <div className="text-xs text-stone-500 font-medium uppercase tracking-wide">Last Signup</div>
          </div>
        </div>
      </div>

      {/* Actions Toolbar */}
      <div className="flex justify-end gap-3 mb-4">
        <button 
          onClick={handleClearData}
          disabled={subscribers.length === 0}
          className="flex items-center gap-2 px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
        >
          <Trash2 className="w-4 h-4" />
          Clear List
        </button>
        <button 
          onClick={handleDownloadCSV}
          disabled={subscribers.length === 0}
          className="flex items-center gap-2 px-4 py-2 text-stone-700 bg-white hover:bg-stone-50 border border-stone-200 rounded-lg text-sm font-medium transition-colors shadow-sm disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      {/* Table */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200">
                <th className="px-6 py-4 text-xs font-semibold text-stone-500 uppercase tracking-wider">Email Address</th>
                <th className="px-6 py-4 text-xs font-semibold text-stone-500 uppercase tracking-wider">Date Joined</th>
                <th className="px-6 py-4 text-xs font-semibold text-stone-500 uppercase tracking-wider hidden md:table-cell">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {isLoading ? (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center text-stone-500 italic">
                    Loading data...
                  </td>
                </tr>
              ) : subscribers.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center text-stone-500 italic">
                    No subscribers yet. The list is empty.
                  </td>
                </tr>
              ) : (
                subscribers.map((sub, idx) => (
                  <tr key={idx} className="hover:bg-stone-50/50 transition-colors">
                    <td className="px-6 py-4 text-stone-900 font-medium flex items-center gap-2">
                      <Mail className="w-4 h-4 text-stone-400" />
                      {sub.email}
                    </td>
                    <td className="px-6 py-4 text-stone-600 text-sm">
                      {new Date(sub.timestamp).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-stone-400 text-xs hidden md:table-cell font-mono">
                      {sub.userAgent ? 'Web' : 'Unknown'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
