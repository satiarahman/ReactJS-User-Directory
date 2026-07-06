import type { ContactFormInput, ContactResponse } from '../types';

/**
 * Service function to submit a contact message.
 * Adheres to rule constraints: ONLY uses native browser fetch, pure TS, handles errors.
 */
export async function submitContact(data: ContactFormInput): Promise<ContactResponse> {
  try {
    // Perform simulated/real post request to JSONPlaceholder posts endpoint
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status} ${response.statusText}`);
    }

    const responseData = await response.json();

    // Check if we received an ID from the post endpoint (JSONPlaceholder generates ID 101)
    if (!responseData || typeof responseData.id === 'undefined') {
      throw new Error('Invalid response received from the server.');
    }

    return {
      success: true,
      message: 'Your message has been submitted successfully!',
      id: responseData.id,
    };
  } catch (error) {
    console.error('Failed to submit contact message:', error);
    throw error instanceof Error ? error : new Error('An unknown error occurred during submission');
  }
}
