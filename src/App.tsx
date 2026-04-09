import React, { useState } from 'react';
import { TopBar, BottomNav } from './components/Navigation';
import { HomeScreen } from './screens/HomeScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { AddExpenseScreen } from './screens/AddExpenseScreen';
import { AuthProvider, useAuth } from './lib/AuthContext';
import { AnimatePresence } from 'motion/react';
import { LogIn } from 'lucide-react';

function AppContent() {
  const { user, profile, loading, signIn } = useAuth();
  const [activeTab, setActiveTab] = useState('home');
  const [isAdding, setIsAdding] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-surface px-6 text-center">
        <div className="w-24 h-24 primary-gradient rounded-3xl flex items-center justify-center mb-8 shadow-xl">
          <LogIn size={48} className="text-on-primary" />
        </div>
        <h1 className="text-4xl font-extrabold font-headline mb-4">Financial Sanctuary</h1>
        <p className="text-secondary mb-12 max-w-xs">Your premium space for financial clarity and precision.</p>
        <button 
          onClick={signIn}
          className="w-full max-w-sm h-16 primary-gradient text-on-primary rounded-full font-bold text-lg shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-3"
        >
          <img src="https://www.google.com/favicon.ico" className="w-6 h-6 bg-white rounded-full p-1" alt="Google" />
          Continue with Google
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <TopBar />
      
      <main>
        {activeTab === 'home' && <HomeScreen onAddClick={() => setIsAdding(true)} />}
        {activeTab === 'history' && <HistoryScreen />}
        {activeTab === 'analytics' && (
          <div className="px-6 py-20 text-center opacity-50">
            <h2 className="text-2xl font-headline font-bold">Analytics</h2>
            <p>Deep insights coming soon to your Sanctuary.</p>
          </div>
        )}
        {activeTab === 'tags' && (
          <div className="px-6 py-20 text-center opacity-50">
            <h2 className="text-2xl font-headline font-bold">Tag Management</h2>
            <p>Organize your sanctuary with custom labels.</p>
          </div>
        )}
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      <AnimatePresence>
        {isAdding && (
          <AddExpenseScreen onClose={() => setIsAdding(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
