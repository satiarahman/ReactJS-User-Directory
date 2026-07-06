import { useState, useEffect, useCallback } from 'react';
import type { User } from '../types';
import { fetchUsers } from '../services/api';

export type RequestStatus = 'idle' | 'loading' | 'error' | 'success';

interface UseUsersResult {
  status: RequestStatus;
  users: User[] | null;
  error: string | null;
  refetch: () => void;
}

/**
 * Logic hook that handles fetching users, managing status, error messaging, and exposure of data.
 * Adheres strictly to the 4-state architecture requirement.
 */
export function useUsers(): UseUsersResult {
  const [status, setStatus] = useState<RequestStatus>('idle');
  const [users, setUsers] = useState<User[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadUsers = useCallback(async () => {
    setStatus('loading');
    setError(null);
    try {
      const data = await fetchUsers();
      if (data.length === 0) {
        setUsers([]);
        setStatus('idle'); // 4-State requirement: 'idle/empty' is represented when we have no data
      } else {
        setUsers(data);
        setStatus('success');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching users');
      setUsers(null);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  return {
    status,
    users,
    error,
    refetch: loadUsers,
  };
}
