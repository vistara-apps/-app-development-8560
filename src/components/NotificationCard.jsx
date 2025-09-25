import React from 'react';
import { Bell, CheckCircle, AlertTriangle, Info } from 'lucide-react';

export function NotificationCard({ notification, variant = 'newJob', onDismiss }) {
  const getIcon = () => {
    switch (variant) {
      case 'jobAccepted':
        return <CheckCircle className="text-green-400" size={20} />;
      case 'urgent':
        return <AlertTriangle className="text-red-400" size={20} />;
      default:
        return <Bell className="text-accent" size={20} />;
    }
  };

  const getBorderColor = () => {
    switch (variant) {
      case 'jobAccepted':
        return 'border-green-400';
      case 'urgent':
        return 'border-red-400';
      default:
        return 'border-accent';
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / 60000);
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const hours = Math.floor(diffInMinutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div className={`bg-surface rounded-lg p-4 border-l-4 ${getBorderColor()} animate-fade-in`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          <div className="mt-0.5">
            {getIcon()}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-text-primary mb-1">{notification.title}</h4>
            <p className="text-text-secondary text-sm leading-relaxed">{notification.body}</p>
            <div className="flex items-center justify-between mt-2">
              <span className="text-text-secondary text-xs">{formatTime(notification.timestamp)}</span>
              {notification.reward && (
                <span className="text-accent font-medium text-sm">{notification.reward}</span>
              )}
            </div>
          </div>
        </div>
        {onDismiss && (
          <button 
            onClick={() => onDismiss(notification.id)}
            className="text-text-secondary hover:text-text-primary ml-2"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}