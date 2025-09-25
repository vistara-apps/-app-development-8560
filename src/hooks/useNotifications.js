import { useState, useEffect } from 'react';

export function useNotifications() {
  const [permission, setPermission] = useState(Notification.permission);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (permission === 'default') {
      requestPermission();
    }
  }, []);

  const requestPermission = async () => {
    if ('Notification' in window) {
      const result = await Notification.requestPermission();
      setPermission(result);
    }
  };

  const showNotification = (title, options) => {
    if (permission === 'granted') {
      const notification = new Notification(title, options);
      
      // Add to internal notifications list for UI
      const newNotification = {
        id: Date.now(),
        title,
        body: options.body,
        timestamp: new Date(),
        ...options.data,
      };
      
      setNotifications(prev => [newNotification, ...prev].slice(0, 10));
      
      return notification;
    }
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return {
    permission,
    notifications,
    requestPermission,
    showNotification,
    clearNotifications,
  };
}