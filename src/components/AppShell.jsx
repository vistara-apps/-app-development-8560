import React from 'react';
import { Bell, MapPin, Plus, Settings } from 'lucide-react';

export function AppShell({ children, activeView, onViewChange, notificationCount = 0 }) {
  return (
    <div className="min-h-screen bg-bg text-text-primary">
      {/* Header */}
      <header className="bg-surface border-b border-surface px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
              <span className="text-bg font-bold text-sm">QG</span>
            </div>
            <div>
              <h1 className="text-xl font-semibold">QuickGig</h1>
              <p className="text-text-secondary text-sm">Real-time micro-jobs</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => onViewChange('notifications')}
              className={`relative p-2 rounded-md transition-colors ${
                activeView === 'notifications' ? 'bg-primary text-white' : 'hover:bg-surface'
              }`}
            >
              <Bell size={20} />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {notificationCount}
                </span>
              )}
            </button>
            <button className="p-2 hover:bg-surface rounded-md transition-colors">
              <Settings size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-surface px-4 py-2">
        <div className="max-w-4xl mx-auto flex items-center justify-around">
          <button 
            onClick={() => onViewChange('jobs')}
            className={`flex flex-col items-center py-2 px-4 rounded-md transition-colors ${
              activeView === 'jobs' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <MapPin size={20} />
            <span className="text-xs mt-1">Jobs</span>
          </button>
          
          <button 
            onClick={() => onViewChange('post')}
            className={`flex flex-col items-center py-2 px-4 rounded-md transition-colors ${
              activeView === 'post' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Plus size={20} />
            <span className="text-xs mt-1">Post Job</span>
          </button>
          
          <button 
            onClick={() => onViewChange('notifications')}
            className={`flex flex-col items-center py-2 px-4 rounded-md transition-colors ${
              activeView === 'notifications' ? 'bg-primary text-white' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Bell size={20} />
            <span className="text-xs mt-1">Alerts</span>
          </button>
        </div>
      </nav>
    </div>
  );
}