import React from 'react';
import { Clock, MapPin, DollarSign, AlertCircle } from 'lucide-react';

export function JobListItem({ job, variant = 'expanded', onAccept, onViewDetails }) {
  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      default: return 'bg-blue-500';
    }
  };

  const getUrgencyIcon = (urgency) => {
    if (urgency === 'urgent' || urgency === 'high') {
      return <AlertCircle size={16} className="text-white" />;
    }
    return null;
  };

  const timeAgo = (date) => {
    const minutes = Math.floor((Date.now() - new Date(date).getTime()) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  if (variant === 'compact') {
    return (
      <div className="bg-surface rounded-lg p-4 border border-surface hover:border-accent transition-colors cursor-pointer"
           onClick={onViewDetails}>
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <div className={`w-3 h-3 rounded-full ${getUrgencyColor(job.urgency)}`} />
              <span className="text-accent font-medium">{job.reward}</span>
              <span className="text-text-secondary text-sm">• {job.distance}</span>
            </div>
            <h3 className="font-medium text-text-primary mb-1 truncate">{job.title}</h3>
            <p className="text-text-secondary text-sm line-clamp-2">{job.description}</p>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAccept(job);
            }}
            className="bg-accent text-bg px-4 py-2 rounded-md font-medium hover:bg-orange-400 transition-colors ml-4"
          >
            Accept
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg p-6 border border-surface hover:border-accent transition-all duration-250 animate-slide-up">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-4 h-4 rounded-full ${getUrgencyColor(job.urgency)} flex items-center justify-center`}>
            {getUrgencyIcon(job.urgency)}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-text-primary">{job.title}</h3>
            <p className="text-text-secondary text-sm">{timeAgo(job.createdAt)}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-accent">{job.reward}</div>
          <div className="text-text-secondary text-sm">{job.distance} away</div>
        </div>
      </div>

      {/* Description */}
      <p className="text-text-primary mb-4 leading-relaxed">{job.description}</p>

      {/* Job Details */}
      <div className="flex items-center space-x-6 mb-6 text-text-secondary">
        <div className="flex items-center space-x-2">
          <Clock size={16} />
          <span className="text-sm">{job.estimatedDuration}</span>
        </div>
        <div className="flex items-center space-x-2">
          <MapPin size={16} />
          <span className="text-sm">{job.location.address}</span>
        </div>
        <div className="flex items-center space-x-2">
          <DollarSign size={16} />
          <span className="text-sm">{job.category}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex space-x-3">
        <button 
          onClick={() => onAccept(job)}
          className="flex-1 bg-accent text-bg py-3 px-6 rounded-md font-semibold hover:bg-orange-400 transition-colors"
        >
          Accept Job
        </button>
        <button 
          onClick={() => onViewDetails(job)}
          className="px-6 py-3 border border-surface rounded-md text-text-secondary hover:text-text-primary hover:border-accent transition-colors"
        >
          Details
        </button>
      </div>

      {/* Expiry Notice */}
      <div className="mt-4 text-center">
        <span className="text-text-secondary text-sm">
          Expires in {Math.floor((new Date(job.expiresAt) - Date.now()) / 60000)} minutes
        </span>
      </div>
    </div>
  );
}