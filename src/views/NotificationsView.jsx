import React from 'react';
import { NotificationCard } from '../components/NotificationCard';
import { Bell, BellOff } from 'lucide-react';
import { PrimaryButton } from '../components/PrimaryButton';

export function NotificationsView({ notifications, onClearNotifications, onRequestPermission, permission }) {
  const handleDismissNotification = (id) => {
    // This would typically update the notifications state
    console.log('Dismiss notification:', id);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
            Job Alerts
          </h1>
          <p className="text-text-secondary mt-1">
            Stay updated on nearby opportunities
          </p>
        </div>
        
        {notifications.length > 0 && (
          <PrimaryButton 
            variant="outline" 
            size="sm"
            onClick={onClearNotifications}
          >
            Clear All
          </PrimaryButton>
        )}
      </div>

      {/* Permission Status */}
      {permission !== 'granted' && (
        <div className="bg-surface rounded-lg p-6 border-l-4 border-accent">
          <div className="flex items-start space-x-3">
            <BellOff className="text-accent mt-1" size={20} />
            <div className="flex-1">
              <h3 className="font-medium text-text-primary mb-2">
                Enable Notifications
              </h3>
              <p className="text-text-secondary mb-4">
                Get instant alerts when new jobs are posted near you. Never miss an opportunity!
              </p>
              <PrimaryButton onClick={onRequestPermission} size="sm">
                Enable Notifications
              </PrimaryButton>
            </div>
          </div>
        </div>
      )}

      {/* Notifications List */}
      <div className="space-y-4">
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              variant={notification.type || 'newJob'}
              onDismiss={handleDismissNotification}
            />
          ))
        ) : (
          <div className="text-center py-12">
            <Bell size={48} className="mx-auto text-text-secondary mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">
              No notifications yet
            </h3>
            <p className="text-text-secondary mb-4">
              You'll see job alerts and updates here when they arrive.
            </p>
            {permission === 'granted' && (
              <p className="text-text-secondary text-sm">
                Notifications are enabled. You'll be alerted about new jobs nearby.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Sample Notifications for Demo */}
      {notifications.length === 0 && permission === 'granted' && (
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-text-primary">Recent Activity</h3>
          <NotificationCard
            notification={{
              id: 'demo-1',
              title: 'New Job Alert',
              body: 'Emergency documentation job posted 0.2 mi away • $25 reward',
              timestamp: new Date(Date.now() - 5 * 60 * 1000),
              reward: '$25'
            }}
            variant="newJob"
          />
          <NotificationCard
            notification={{
              id: 'demo-2',
              title: 'Job Completed',
              body: 'Your investigation job has been completed successfully!',
              timestamp: new Date(Date.now() - 30 * 60 * 1000),
            }}
            variant="jobAccepted"
          />
        </div>
      )}
    </div>
  );
}