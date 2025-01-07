import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile as firebaseUpdateProfile,
  getRedirectResult,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  User
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  runTransaction,
  setDoc,
  where
} from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { auth, db } from './config';
import { ADMIN_USERNAMES } from '@/lib/types/user';

interface ProfileData {
  username?: string;
  photoURL?: string;
  bio?: string;
  [key: string]: any;
}

function validateProfileData(data: ProfileData) {
  // Valider les champs autorisés
  const allowedFields = ['username', 'photoURL', 'bio'];
  const invalidFields = Object.keys(data).filter(key => !allowedFields.includes(key));
  if (invalidFields.length > 0) {
    throw new Error(`Invalid fields: ${invalidFields.join(', ')}`);
  }

  // Valider les formats
  if (data.username && (typeof data.username !== 'string' || data.username.length > 50)) {
    throw new Error('Username must be a string of 50 characters or less');
  }
  if (data.bio && (typeof data.bio !== 'string' || data.bio.length > 500)) {
    throw new Error('Bio must be a string of 500 characters or less');
  }
  if (data.photoURL && typeof data.photoURL !== 'string') {
    throw new Error('PhotoURL must be a string');
  }
}

function validatePassword(password: string): boolean {
  // Au moins 8 caractères
  if (password.length < 8) return false;
  
  // Au moins une majuscule
  if (!/[A-Z]/.test(password)) return false;
  
  // Au moins une minuscule
  if (!/[a-z]/.test(password)) return false;
  
  // Au moins un chiffre
  if (!/[0-9]/.test(password)) return false;
  
  // Au moins un caractère spécial
  if (!/[!@#$%^&*]/.test(password)) return false;
  
  return true;
}

export async function updateProfile(user: User, data: ProfileData): Promise<void> {
  try {
    // Vérifier que l'utilisateur est authentifié
    if (!user || !user.uid) {
      throw new Error('User must be authenticated to update profile');
    }

    // Vérifier que l'utilisateur modifie son propre profil
    const currentUser = auth.currentUser;
    if (!currentUser || currentUser.uid !== user.uid) {
      throw new Error('Unauthorized profile modification');
    }

    // Valider les données avant la mise à jour
    validateProfileData(data);
    
    // Préparer les données à mettre à jour
    const updateData: Partial<ProfileData> & { updatedAt: Date; isOnboarded: boolean } = {
      updatedAt: new Date(),
      isOnboarded: true
    };

    // N'inclure que les champs autorisés et non-null
    if (data.username) updateData.username = data.username;
    if (data.photoURL) updateData.photoURL = data.photoURL;
    if (data.bio) updateData.bio = data.bio;

    // Mettre à jour le profil Firebase Auth si nécessaire
    if (data.username || data.photoURL) {
      const authUpdate: { displayName?: string; photoURL?: string } = {};
      if (data.username) authUpdate.displayName = data.username;
      if (data.photoURL) authUpdate.photoURL = data.photoURL;
      await firebaseUpdateProfile(currentUser, authUpdate);
    }

    // Vérifier que le document existe avant la mise à jour
    const userRef = doc(db, 'users', currentUser.uid);
    const userDoc = await getDoc(userRef);
    if (!userDoc.exists()) {
      throw new Error('User document not found');
    }

    // Vérifier que les champs sensibles ne sont pas modifiés
    const existingData = userDoc.data();
    if (existingData.email !== currentUser.email) {
      throw new Error('Email modification not allowed');
    }

    // Mettre à jour le document Firestore avec une transaction
    await runTransaction(db, async (transaction) => {
      const userDoc = await transaction.get(userRef);
      if (!userDoc.exists()) {
        throw new Error('User document not found in transaction');
      }
      
      // Vérifier à nouveau les champs sensibles
      const currentData = userDoc.data();
      if (currentData.email !== currentUser.email) {
        throw new Error('Email modification not allowed in transaction');
      }

      transaction.update(userRef, updateData);
    });

    toast.success('Profile updated successfully');
  } catch (error: any) {
    console.error('Error updating profile:', error);
    toast.error(error.message || 'Failed to update profile');
    throw error;
  }
}

export async function signUp(email: string, password: string, username: string) {
  try {
    // Validate password
    if (!validatePassword(password)) {
      throw new Error('Password must be at least 8 characters long and contain uppercase, lowercase, number, and special character');
    }

    // Check if username exists
    const usernameQuery = query(
      collection(db, 'users'),
      where('username', '==', username),
      limit(1)
    );
    const usernameSnapshot = await getDocs(usernameQuery);
    if (!usernameSnapshot.empty) {
      throw new Error('Username already exists');
    }

    // Create user account
    const { user } = await createUserWithEmailAndPassword(auth, email, password);

    // Determine user role
    const role = ADMIN_USERNAMES.includes(username) ? 'admin' : 'crossline';

    // Set initial profile data
    const userData = {
      email,
      username,
      displayName: username,
      role,
      createdAt: new Date(),
      updatedAt: new Date(),
      isOnboarded: false,
      transactionRate: role === 'team' ? 0.8 : 1, // 20% discount for team members
      notifications: {
        email: true,
        push: true
      },
      preferences: {
        theme: 'system',
        language: 'en'
      }
    };

    // Create user document
    await setDoc(doc(db, 'users', user.uid), userData);

    // Update display name
    await firebaseUpdateProfile(user, {
      displayName: username
    });

    // Send verification email
    await sendEmailVerification(user);

    // Log the successful registration
    console.log(`User registered successfully: ${username} (${role})`);
    toast.success('Registration successful! Please verify your email.');

    return user;
  } catch (error: any) {
    console.error('Signup error:', error);
    toast.error(error.message);
    throw error;
  }
}

export async function signIn(email: string, password: string, rememberMe: boolean = false) {
  try {
    // Set persistence first
    await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
    
    // Attempt to sign in
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    
    // Check email verification
    if (!user.emailVerified) {
      await sendEmailVerification(user);
      await firebaseSignOut(auth);
      throw new Error('Please verify your email before signing in. A new verification email has been sent.');
    }

    // After successful authentication, update the user's login data
    try {
      const userRef = doc(db, 'users', user.uid);
      await setDoc(userRef, {
        lastLoginAt: new Date(),
        loginAttempts: 0
      }, { merge: true });
    } catch (updateError) {
      // Don't fail the login if we can't update the login attempts
      console.warn('Failed to update login attempts:', updateError);
    }

    toast.success('Signed in successfully');
    return user;
  } catch (error: any) {
    console.error('Login error:', error);
    
    // Provide user-friendly error messages
    let errorMessage = 'Failed to sign in. Please try again.';
    if (error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
      errorMessage = 'Invalid email or password';
    } else if (error.code === 'auth/too-many-requests') {
      errorMessage = 'Too many login attempts. Please try again later.';
    }
    
    toast.error(errorMessage);
    throw error;
  }
}

export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  provider.addScope('profile');
  provider.addScope('email');

  try {
    const { user } = await signInWithPopup(auth, provider);
    await handleGoogleUser(user);
    return user;
  } catch (error: any) {
    if (error.code === 'auth/popup-blocked') {
      try {
        toast.info('Redirecting to Google Sign In...');
        await signInWithRedirect(auth, provider);
      } catch (redirectError: any) {
        toast.error('Sign in failed. Please try again.');
        throw redirectError;
      }
    } else {
      toast.error('Sign in failed. Please try again.');
      throw error;
    }
  }
}

export async function signOut() {
  try {
    await firebaseSignOut(auth);
    toast.success('Signed out successfully');
  } catch (error: any) {
    console.error('Sign out error:', error);
    toast.error('Failed to sign out');
    throw error;
  }
}

export async function handleRedirectResult() {
  try {
    const result = await getRedirectResult(auth);
    if (result?.user) {
      await handleGoogleUser(result.user);
      return result.user;
    }
  } catch (error: any) {
    toast.error('Sign in failed. Please try again.');
    throw error;
  }
}

async function handleGoogleUser(user: User) {
  const userRef = doc(db, 'users', user.uid);
  const userSnap = await getDoc(userRef);
  
  if (!userSnap.exists()) {
    await setDoc(userRef, {
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
      createdAt: new Date(),
      isOnboarded: false
    });
    
    window.location.href = '/onboarding';
  }
}

export function onAuthStateChange(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  return { user, loading };
}

export async function sendPasswordResetEmail(email: string): Promise<void> {
  try {
    // Check if email is valid
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Invalid email address');
    }

    // Check if user exists in Firestore before sending reset email
    const userQuery = query(
      collection(db, 'users'), 
      where('email', '==', email)
    );
    const userSnapshot = await getDocs(userQuery);

    if (userSnapshot.empty) {
      throw new Error('No account found with this email');
    }

    // Send password reset email
    await sendPasswordResetEmail(auth, email, {
      url: `${window.location.origin}/login`, // Return to login after reset
      handleCodeInApp: false,
    });

    // Log the password reset attempt
    console.log(`Password reset email sent to ${email}`);
  } catch (error: any) {
    console.error('Password reset error:', error);
    
    // Translate Firebase error messages
    const errorMessage = error.code ? 
      (error.code === 'auth/user-not-found' 
        ? 'No account found with this email' 
        : 'Failed to send password reset email. Please try again.') 
      : error.message;

    throw new Error(errorMessage);
  }
}