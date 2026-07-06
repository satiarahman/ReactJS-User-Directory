import type { User } from '../types';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Service function to fetch users list from JSONPlaceholder API.
 * This is a pure TypeScript function handling network requests, HTTP error handling, and JSON parsing.
 */
export async function fetchUsers(): Promise<User[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/users`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    
    // Validate that returned data is an array
    if (!Array.isArray(data)) {
      throw new Error('Invalid API response format: Expected an array of users.');
    }
    
    return data as User[];
  } catch (error) {
    console.error('Failed to fetch users:', error);
    throw error instanceof Error ? error : new Error('An unknown network error occurred');
  }
}
