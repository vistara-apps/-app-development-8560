import React, { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { JobsView } from './views/JobsView';
import { NotificationsView } from './views/NotificationsView';
import { PostJobView } from './views/PostJobView';
import { useLocation } from './hooks/useLocation';
import { useNotifications } from './hooks/useNotifications';
import { mockJobs } from './data/mockJobs';

function App() {
  const [activeView, setActiveView] = useState('jobs');
  const [jobs, setJobs] = useState(mockJobs);
  const { location, error: locationError, loading: locationLoading } = useLocation();
  const { 
    permission, 
    notifications, 
    requestPermission, 
    showNotification, 
    clearNotifications 
  } = useNotifications();

  // Simulate receiving new job notifications
  useEffect(() => {
    if (permission === 'granted') {
      const interval = setInterval(() => {
        // Randomly show notifications for demo purposes
        if (Math.random() > 0.8) {
          const sampleJobs = [
            {
              title: 'Urgent: Package Pickup',
              body: 'Quick pickup needed at local store • $18 reward • 0.3 mi away',
              reward: '$18',
              urgency: 'urgent'
            },
            {
              title: 'Photo Documentation',
              body: 'Document event for 20 minutes • $22 reward • 0.5 mi away',
              reward: '$22',
              urgency: 'high'
            }
          ];
          
          const randomJob = sampleJobs[Math.floor(Math.random() * sampleJobs.length)];
          showNotification(randomJob.title, {
            body: randomJob.body,
            icon: '/favicon.ico',
            data: randomJob
          });
        }
      }, 30000); // Check every 30 seconds

      return () => clearInterval(interval);
    }
  }, [permission, showNotification]);

  const handleJobAccepted = (job) => {
    showNotification('Job Accepted!', {
      body: `You've accepted "${job.title}" for ${job.reward}`,
      icon: '/favicon.ico',
      data: { type: 'jobAccepted', job }
    });
  };

  const handleJobPosted = (job) => {
    setJobs(prev => [job, ...prev]);
    showNotification('Job Posted!', {
      body: `Your job "${job.title}" is now live and visible to nearby users`,
      icon: '/favicon.ico',
      data: { type: 'jobPosted', job }
    });
  };

  const handleViewChange = (view) => {
    setActiveView(view);
  };

  const renderCurrentView = () => {
    switch (activeView) {
      case 'notifications':
        return (
          <NotificationsView
            notifications={notifications}
            onClearNotifications={clearNotifications}
            onRequestPermission={requestPermission}
            permission={permission}
          />
        );
      case 'post':
        return (
          <PostJobView
            onJobPosted={handleJobPosted}
            onNavigateToJobs={() => setActiveView('jobs')}
          />
        );
      default:
        return (
          <JobsView onJobAccepted={handleJobAccepted} />
        );
    }
  };

  return (
    <AppShell
      activeView={activeView}
      onViewChange={handleViewChange}
      notificationCount={notifications.length}
    >
      {/* Location Status */}
      {locationLoading && (
        <div className="bg-surface rounded-lg p-4 mb-6 text-center">
          <p className="text-text-secondary">Getting your location...</p>
        </div>
      )}
      
      {locationError && (
        <div className="bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-4 mb-6">
          <p className="text-red-400">
            Location access needed for nearby jobs. Please enable location services.
          </p>
        </div>
      )}

      {/* Main Content */}
      {renderCurrentView()}
    </AppShell>
  );
}

export default App;