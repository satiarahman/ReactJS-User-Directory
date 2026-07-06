import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router';

// Lazy loading page component
const UserDirectoryPage = lazy(() => import('./pages/UserDirectoryPage'));

// Centralized data router configuration
export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Suspense fallback={
        <div className="feedback-container">
          <div className="feedback-icon" style={{ textShadow: '0 0 20px rgba(99, 102, 241, 0.4)' }}>⏳</div>
          <h2 className="feedback-title" style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Loading directory module...</h2>
        </div>
      }>
        <UserDirectoryPage />
      </Suspense>
    ),
  },
]);
