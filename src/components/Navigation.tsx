import React from 'react';
import { Home, History, BarChart3, Tag, Settings } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNav({ activeTab, onTabChange }: NavProps) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'history', label: 'History', icon: History },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'tags', label: 'Tags', icon: Tag },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 glass rounded-t-xl shadow-[0px_-12px_32px_rgba(25,28,30,0.06)]">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              'flex flex-col items-center justify-center px-5 py-1.5 transition-all active:scale-90 rounded-full',
              isActive 
                ? 'bg-secondary-container text-primary' 
                : 'text-secondary hover:text-primary'
            )}
          >
            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] font-medium mt-1">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export function TopBar({ onSettingsClick }: { onSettingsClick?: () => void }) {
  return (
    <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md flex justify-between items-center px-6 py-4 w-full">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high">
          <img 
            src="https://picsum.photos/seed/user/100/100" 
            alt="Profile" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <h1 className="text-lg font-bold tracking-tighter text-on-surface font-headline">Financial Sanctuary</h1>
      </div>
      <button 
        onClick={onSettingsClick}
        className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors"
      >
        <Settings size={20} className="text-secondary" />
      </button>
    </header>
  );
}
