import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  updateProfile as firebaseUpdateProfile,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  sendEmailVerification,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './config';
import { toast } from 'sonner';
import { useState, useEffect } from 'react';

interface ProfileData {
  username?: string;
  bio?: string;
  interests?: string[];
  photoURL?: string;
  [key: string]: any;
}

export async function updateProfile(user: User, data: ProfileData): Promise<void> {
  try {
    const profileUpdate: { displayName?: string; photoURL?: string } = {};
    if (data.username) profileUpdate.displayName = data.username;
    if (data.photoURL) profileUpdate.photoURL = data.photoURL;
    
    if (Object.keys(profileUpdate).length > 0) {
      await firebaseUpdateProfile(user, profileUpdate);
    }

    const userRef = doc(db, 'users', user.uid);
    await setDoc(userRef, {
      ...data,
      updatedAt: new Date(),
      isOnboarded: true
    }, { merge: true });

    toast.success('Profile updated successfully');
  } catch (error: any) {
    console.error('Error updating profile:', error);
    toast.error('Failed to update profile');
    throw error;
  }
}

export async function signUp(email: string, password: string, displayName: string) {
  try {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    
    if (displayName) {
      await firebaseUpdateProfile(user, { displayName });
    }

    await setDoc(doc(db, 'users', user.uid), {
      email: user.email,
      displayName,
      createdAt: new Date(),
      isOnboarded: false
    });

    await sendEmailVerification(user);
    toast.success('Account created! Please check your email to verify your account.');

    return user;
  } catch (error: any) {
    console.error('Signup error:', error);
    toast.error(error.message);
    throw error;
  }
}

export async function signIn(email: string, password: string, rememberMe: boolean = false) {
  console.log('signIn');
  try {
    await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
    
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    
    if (!user.emailVerified) {
      await sendEmailVerification(user);
      await firebaseSignOut(auth);
      throw new Error('Please verify your email before signing in. A new verification email has been sent.');
    }

    const userRef = doc(db, 'users', user.uid);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      await setDoc(userRef, {
        email: user.email,
        displayName: user.displayName,
        createdAt: new Date(),
        isOnboarded: false
      });
    }

    toast.success('Signed in successfully');
    return user;
  } catch (error: any) {
    console.error('Login error:', error);
    toast.error(error.message);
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