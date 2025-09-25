import React, { useState } from 'react';
import { PrimaryButton } from './PrimaryButton';
import { MapPin, DollarSign, Clock, FileText } from 'lucide-react';

export function PostJobForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    reward: '',
    estimatedDuration: '',
    address: '',
    category: 'general',
    urgency: 'normal'
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await onSubmit({
        ...formData,
        jobId: Date.now(),
        posterId: 'current-user',
        status: 'open',
        createdAt: new Date(),
        expiresAt: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours
        location: {
          address: formData.address,
          lat: 37.7749 + (Math.random() - 0.5) * 0.01,
          lng: -122.4194 + (Math.random() - 0.5) * 0.01
        }
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-surface rounded-lg p-6">
        <h2 className="text-2xl font-semibold text-text-primary mb-6">Post a New Job</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Job Title */}
          <div>
            <label className="block text-text-primary font-medium mb-2">
              Job Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Quick delivery, event help, etc."
              className="w-full bg-bg border border-surface rounded-md px-4 py-3 text-text-primary placeholder-text-secondary focus:border-accent focus:outline-none"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-text-primary font-medium mb-2">
              <FileText size={16} className="inline mr-2" />
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Provide details about the task..."
              rows={4}
              className="w-full bg-bg border border-surface rounded-md px-4 py-3 text-text-primary placeholder-text-secondary focus:border-accent focus:outline-none resize-none"
              required
            />
          </div>

          {/* Reward and Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-text-primary font-medium mb-2">
                <DollarSign size={16} className="inline mr-2" />
                Reward
              </label>
              <input
                type="text"
                value={formData.reward}
                onChange={(e) => handleChange('reward', e.target.value)}
                placeholder="$15"
                className="w-full bg-bg border border-surface rounded-md px-4 py-3 text-text-primary placeholder-text-secondary focus:border-accent focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-text-primary font-medium mb-2">
                <Clock size={16} className="inline mr-2" />
                Duration
              </label>
              <input
                type="text"
                value={formData.estimatedDuration}
                onChange={(e) => handleChange('estimatedDuration', e.target.value)}
                placeholder="30 mins"
                className="w-full bg-bg border border-surface rounded-md px-4 py-3 text-text-primary placeholder-text-secondary focus:border-accent focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-text-primary font-medium mb-2">
              <MapPin size={16} className="inline mr-2" />
              Location
            </label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => handleChange('address', e.target.value)}
              placeholder="Street address or neighborhood"
              className="w-full bg-bg border border-surface rounded-md px-4 py-3 text-text-primary placeholder-text-secondary focus:border-accent focus:outline-none"
              required
            />
          </div>

          {/* Category and Urgency */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-text-primary font-medium mb-2">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => handleChange('category', e.target.value)}
                className="w-full bg-bg border border-surface rounded-md px-4 py-3 text-text-primary focus:border-accent focus:outline-none"
              >
                <option value="general">General</option>
                <option value="delivery">Delivery</option>
                <option value="investigation">Investigation</option>
                <option value="documentation">Documentation</option>
                <option value="collection">Collection</option>
              </select>
            </div>

            <div>
              <label className="block text-text-primary font-medium mb-2">
                Urgency
              </label>
              <select
                value={formData.urgency}
                onChange={(e) => handleChange('urgency', e.target.value)}
                className="w-full bg-bg border border-surface rounded-md px-4 py-3 text-text-primary focus:border-accent focus:outline-none"
              >
                <option value="normal">Normal</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-4 pt-4">
            <PrimaryButton
              type="submit"
              loading={loading}
              className="flex-1"
            >
              Post Job
            </PrimaryButton>
            <PrimaryButton
              type="button"
              variant="outline"
              onClick={onCancel}
              className="px-8"
            >
              Cancel
            </PrimaryButton>
          </div>
        </form>
      </div>
    </div>
  );
}