import React from 'react';

interface LoadingProps {
  count?: number;
}

export const LoadingFeedback: React.FC<LoadingProps> = ({ count = 6 }) => {
  return (
    <div className="skeleton-grid" data-testid="loading-feedback">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton-circle" />
          <div className="skeleton-line short" />
          <div className="skeleton-line medium" />
          <div className="skeleton-line long" />
          <div className="skeleton-line medium" />
          <div className="skeleton-line short" />
        </div>
      ))}
    </div>
  );
};

interface ErrorProps {
  message: string | null;
  onRetry: () => void;
}

export const ErrorFeedback: React.FC<ErrorProps> = ({ message, onRetry }) => {
  return (
    <div className="feedback-container" data-testid="error-feedback">
      <div className="feedback-icon" style={{ textShadow: '0 0 20px rgba(239, 68, 68, 0.4)' }}>⚠️</div>
      <h2 className="feedback-title">Something went wrong</h2>
      <p className="feedback-description">
        {message || 'We encountered an error while trying to fetch the user directory.'}
      </p>
      <button className="btn" onClick={onRetry}>
        <span>🔄</span> Retry Loading
      </button>
    </div>
  );
};

interface EmptyProps {
  message?: string;
  onRefresh?: () => void;
}

export const EmptyFeedback: React.FC<EmptyProps> = ({ 
  message = 'No users were found in the directory.', 
  onRefresh 
}) => {
  return (
    <div className="feedback-container" data-testid="empty-feedback">
      <div className="feedback-icon" style={{ textShadow: '0 0 20px rgba(99, 102, 241, 0.4)' }}>📂</div>
      <h2 className="feedback-title">No Users Found</h2>
      <p className="feedback-description">{message}</p>
      {onRefresh && (
        <button className="btn" onClick={onRefresh}>
          <span>🔄</span> Refresh Directory
        </button>
      )}
    </div>
  );
};
