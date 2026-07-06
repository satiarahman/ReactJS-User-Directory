import React from 'react';
import { useUsers } from '../../packages/domain/user/hooks/useUsers';
import { UserList } from '../../packages/ui-components/UserList/UserList';
import { LoadingFeedback, ErrorFeedback, EmptyFeedback } from '../../packages/ui-components/Feedback/Feedback';

export const UserDirectoryPage: React.FC = () => {
  const { status, users, error, refetch } = useUsers();

  return (
    <div className="page-container">
      <header className="app-header">
        <h1 className="app-title">User Directory</h1>
        <p className="app-subtitle">
          A learning showcase of production-grade React architecture demonstrating strict 
          separation of concerns, explicit state management, and custom domain interfaces.
        </p>
      </header>

      <main>
        {status === 'loading' && <LoadingFeedback count={6} />}
        
        {status === 'error' && (
          <ErrorFeedback message={error} onRetry={refetch} />
        )}
        
        {status === 'idle' && (
          <EmptyFeedback onRefresh={refetch} />
        )}
        
        {status === 'success' && users && (
          <UserList users={users} />
        )}
      </main>
    </div>
  );
};

// Export default for lazy loading support in routes
export default UserDirectoryPage;
