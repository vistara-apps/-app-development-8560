import React, { useState } from 'react';
import { PostJobForm } from '../components/PostJobForm';
import { CheckCircle } from 'lucide-react';
import { PrimaryButton } from '../components/PrimaryButton';

export function PostJobView({ onJobPosted, onNavigateToJobs }) {
  const [showSuccess, setShowSuccess] = useState(false);
  const [postedJob, setPostedJob] = useState(null);

  const handleSubmit = async (jobData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setPostedJob(jobData);
    setShowSuccess(true);
    onJobPosted(jobData);
    
    // Auto-hide success message after 3 seconds
    setTimeout(() => {
      setShowSuccess(false);
      setPostedJob(null);
    }, 3000);
  };

  const handleCancel = () => {
    onNavigateToJobs();
  };

  if (showSuccess && postedJob) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-surface rounded-lg p-8 text-center">
          <CheckCircle size={64} className="mx-auto text-green-400 mb-4" />
          <h2 className="text-2xl font-semibold text-text-primary mb-2">
            Job Posted Successfully!
          </h2>
          <p className="text-text-secondary mb-6">
            Your job "{postedJob.title}" has been posted and is now visible to nearby users.
          </p>
          
          <div className="bg-bg rounded-lg p-4 mb-6">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-text-secondary">Reward:</span>
                <div className="font-medium text-accent">{postedJob.reward}</div>
              </div>
              <div>
                <span className="text-text-secondary">Duration:</span>
                <div className="font-medium text-text-primary">{postedJob.estimatedDuration}</div>
              </div>
              <div className="col-span-2">
                <span className="text-text-secondary">Location:</span>
                <div className="font-medium text-text-primary">{postedJob.address}</div>
              </div>
            </div>
          </div>

          <div className="space-x-4">
            <PrimaryButton onClick={onNavigateToJobs}>
              View All Jobs
            </PrimaryButton>
            <PrimaryButton 
              variant="outline" 
              onClick={() => {
                setShowSuccess(false);
                setPostedJob(null);
              }}
            >
              Post Another
            </PrimaryButton>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">
          Post a Micro-Job
        </h1>
        <p className="text-text-secondary">
          Get help with quick tasks from nearby users
        </p>
      </div>

      <PostJobForm onSubmit={handleSubmit} onCancel={handleCancel} />
    </div>
  );
}