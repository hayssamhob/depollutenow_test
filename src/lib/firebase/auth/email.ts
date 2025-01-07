import { 
  sendPasswordResetEmail as firebaseSendPasswordResetEmail 
} from 'firebase/auth';
import { auth } from '../config';

export async function sendPasswordResetEmail(email: string): Promise<void> {
  try {
    // Check if email is valid
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Invalid email address');
    }

    // Send password reset email directly through Firebase Authentication
    await firebaseSendPasswordResetEmail(auth, email, {
      url: `${window.location.origin}/login`, // Return to login after reset
      handleCodeInApp: false,
    });

    // Log the password reset attempt
    console.log(`Password reset email sent to ${email}`);
  } catch (error: any) {
    console.error('Full password reset error:', error);
    
    // More detailed error logging
    if (error.code) {
      console.error('Firebase error code:', error.code);
      console.error('Firebase error message:', error.message);
    }

    // Translate Firebase error messages
    const errorMessage = error.code ? 
      (error.code === 'auth/user-not-found' 
        ? 'No account found with this email' 
        : 'Failed to send password reset email. Please try again.') 
      : error.message;

    throw new Error(errorMessage);
  }
}
