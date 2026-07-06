import React from 'react';
import { RouterProvider } from 'react-router';
import { router } from './router';

/**
 * App component that wraps the centralized RouterProvider.
 */
export const App: React.FC = () => {
  return <RouterProvider router={router} />;
};

export default App;
