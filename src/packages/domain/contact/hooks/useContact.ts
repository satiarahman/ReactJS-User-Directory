import { useState, useCallback } from 'react';
import type { ContactFormInput, ContactResponse } from '../types';
import { submitContact } from '../services/api';

export type FormStatus = 'idle' | 'loading' | 'error' | 'success';

interface UseContactResult {
  status: FormStatus;
  response: ContactResponse | null;
  error: string | null;
  submitForm: (data: ContactFormInput) => Promise<void>;
  resetForm: () => void;
}

/**
 * Custom logic hook handling form submission state and lifecycle.
 * Explicitly separates form states: idle, loading, error, success.
 */
export function useContact(): UseContactResult {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [response, setResponse] = useState<ContactResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submitForm = useCallback(async (data: ContactFormInput) => {
    setStatus('loading');
    setError(null);
    try {
      const res = await submitContact(data);
      setResponse(res);
      setStatus('success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
      setResponse(null);
      setStatus('error');
    }
  }, []);

  const resetForm = useCallback(() => {
    setStatus('idle');
    setResponse(null);
    setError(null);
  }, []);

  return {
    status,
    response,
    error,
    submitForm,
    resetForm,
  };
}
