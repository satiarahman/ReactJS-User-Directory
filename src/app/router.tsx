/* eslint-disable react/only-export-components */
import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router';
import RootLayout from './layouts/RootLayout';

// Lazy loading page components
const UserDirectoryPage = lazy(() => import('./pages/UserDirectoryPage'));
const ContactUsPage = lazy(() => import('./pages/ContactUsPage'));

const renderFallbackLoader = (message: string) => (
  <div className="feedback-container">
    <div className="feedback-icon" style={{ textShadow: '0 0 20px rgba(99, 102, 241, 0.4)' }}>⏳</div>
    <h2 className="feedback-title" style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>{message}</h2>
  </div>
);


// Centralized data router configuration
export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={renderFallbackLoader("Loading directory module...")}>
            <UserDirectoryPage />
          </Suspense>
        ),
      },
      {
        path: 'contact',
        element: (
          <Suspense fallback={renderFallbackLoader("Loading contact module...")}>
            <ContactUsPage />
          </Suspense>
        ),
      },
    ],
  },
]);

