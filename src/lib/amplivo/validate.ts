import axios from 'axios';

export interface ValidationResponse {
  exists: boolean;
  error?: string;
}

// Username format validation
const isValidUsername = (username: string): boolean => {
  // Amplivo username rules:
  // - 3-30 characters
  // - Only letters, numbers, dots, and underscores
  // - Must start with a letter
  const usernameRegex = /^[a-zA-Z][a-zA-Z0-9._]{2,29}$/;
  return usernameRegex.test(username);
};

export async function validateAmplivoUsername(username: string): Promise<ValidationResponse> {
  try {
    // Input validation
    if (!username || typeof username !== 'string') {
      return {
        exists: false,
        error: 'Please enter a valid username'
      };
    }

    // Format validation
    if (!isValidUsername(username)) {
      return {
        exists: false,
        error: 'Username must be 3-30 characters long and can only contain letters, numbers, dots, and underscores. It must start with a letter.'
      };
    }

    // Make the validation request through our proxy
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/validate-amplivo`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username })
    });

    // Handle different HTTP status codes
    if (response.status === 400) {
      return {
        exists: false,
        error: 'Invalid username format'
      };
    }

    if (response.status === 429) {
      return {
        exists: false,
        error: 'Too many requests. Please try again later.'
      };
    }

    if (response.status === 504) {
      return {
        exists: false,
        error: 'Request timed out. Please try again.'
      };
    }

    if (response.status === 503) {
      return {
        exists: false,
        error: 'Service temporarily unavailable. Please try again later.'
      };
    }

    if (!response.ok) {
      console.error('Response not OK:', response.status, response.statusText);
      return {
        exists: false,
        error: 'Unable to validate username. Please try again later.'
      };
    }

    const data = await response.json();
    return { exists: data.exists };
  } catch (error) {
    console.error('Error validating Amplivo username:', error);
    return { 
      exists: false, 
      error: 'Network error. Please check your connection and try again.' 
    };
  }
}
