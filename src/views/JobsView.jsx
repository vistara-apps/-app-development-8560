import React, { useState, useEffect } from 'react';
import { JobListItem } from '../components/JobListItem';
import { PrimaryButton } from '../components/PrimaryButton';
import { MapPin, Filter, Zap } from 'lucide-react';
import { mockJobs } from '../data/mockJobs';

export function JobsView({ onJobAccepted }) {
  const [jobs, setJobs] = useState(mockJobs);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('distance');

  const handleAcceptJob = (job) => {
    const updatedJobs = jobs.map(j => 
      j.jobId === job.jobId 
        ? { ...j, status: 'accepted', acceptedByUserId: 'current-user' }
        : j
    );
    setJobs(updatedJobs);
    onJobAccepted(job);
  };

  const handleViewDetails = (job) => {
    console.log('View details for job:', job);
  };

  const filteredJobs = jobs.filter(job => {
    if (filter === 'urgent') return job.urgency === 'urgent';
    if (filter === 'high-pay') return parseInt(job.reward.replace('$', '')) >= 20;
    return job.status === 'open';
  });

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortBy === 'distance') {
      return parseFloat(a.distance) - parseFloat(b.distance);
    }
    if (sortBy === 'reward') {
      return parseInt(b.reward.replace('$', '')) - parseInt(a.reward.replace('$', ''));
    }
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
            Nearby Jobs
          </h1>
          <p className="text-text-secondary mt-1">
            {sortedJobs.length} jobs available in your area
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-surface border border-surface rounded-md px-3 py-2 text-text-primary focus:border-accent focus:outline-none"
          >
            <option value="all">All Jobs</option>
            <option value="urgent">Urgent Only</option>
            <option value="high-pay">High Pay ($20+)</option>
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-surface border border-surface rounded-md px-3 py-2 text-text-primary focus:border-accent focus:outline-none"
          >
            <option value="distance">Distance</option>
            <option value="reward">Reward</option>
            <option value="recent">Most Recent</option>
          </select>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-2">
        <button 
          onClick={() => setFilter('urgent')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm transition-colors ${
            filter === 'urgent' 
              ? 'bg-red-500 text-white' 
              : 'bg-surface text-text-secondary hover:text-text-primary'
          }`}
        >
          <Zap size={14} />
          <span>Urgent</span>
        </button>
        
        <button 
          onClick={() => setSortBy('distance')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm transition-colors ${
            sortBy === 'distance' 
              ? 'bg-accent text-bg' 
              : 'bg-surface text-text-secondary hover:text-text-primary'
          }`}
        >
          <MapPin size={14} />
          <span>Closest First</span>
        </button>
      </div>

      {/* Job List */}
      <div className="space-y-4">
        {sortedJobs.length > 0 ? (
          sortedJobs.map((job) => (
            <JobListItem
              key={job.jobId}
              job={job}
              variant="expanded"
              onAccept={handleAcceptJob}
              onViewDetails={handleViewDetails}
            />
          ))
        ) : (
          <div className="text-center py-12">
            <MapPin size={48} className="mx-auto text-text-secondary mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">
              No jobs match your filters
            </h3>
            <p className="text-text-secondary mb-4">
              Try adjusting your filters or check back later for new opportunities.
            </p>
            <PrimaryButton onClick={() => setFilter('all')}>
              Show All Jobs
            </PrimaryButton>
          </div>
        )}
      </div>

      {/* Load More */}
      {sortedJobs.length > 0 && (
        <div className="text-center pt-6">
          <PrimaryButton variant="outline">
            Load More Jobs
          </PrimaryButton>
        </div>
      )}
    </div>
  );
}