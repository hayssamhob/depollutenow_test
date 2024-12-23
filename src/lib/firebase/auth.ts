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
import { 
  doc, 
  getDoc, 
  setDoc, 
  query, 
  collection, 
  where, 
  getDocs,
  runTransaction, 
  limit
} from 'firebase/firestore';
import { auth, db } from './config';
import { toast } from 'sonner';
import { useState, useEffect } from 'react';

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

export async function signUp(
  email: string,
  password: string,
  displayName: string,
  additionalInfo?: {
    username?: string;
    dateOfBirth?: string;
    gender?: string;
    hasAmplivoAccount?: boolean;
    amplivoUsername?: string;
    hasLowFees?: boolean;
  }
) {
  try {
    // Valider l'email
    if (!email || !email.match(/^[^@]+@[^@]+\.[^@]+$/)) {
      throw new Error('Invalid email format');
    }

    // Valider le displayName
    if (!displayName || displayName.length > 50) {
      throw new Error('Display name must be between 1 and 50 characters');
    }

    // Valider le mot de passe
    if (!validatePassword(password)) {
      throw new Error(
        'Password must contain at least 8 characters, including uppercase, lowercase, number and special character'
      );
    }

    // Créer l'utilisateur
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    
    if (displayName) {
      await firebaseUpdateProfile(user, { displayName });
    }

    const timestamp = new Date();
    await setDoc(doc(db, 'users', user.uid), {
      email: user.email,
      displayName,
      createdAt: timestamp,
      updatedAt: timestamp,
      isOnboarded: false,
      lastLoginAt: timestamp,
      loginAttempts: 0,
      // Ajouter les informations additionnelles si elles existent
      ...(additionalInfo || {})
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
  try {
    // Vérifier si l'utilisateur est bloqué
    const userQuery = query(
      collection(db, 'users'),
      where('email', '==', email),
      limit(1)
    );
    const userDocs = await getDocs(userQuery);
    
    if (!userDocs.empty) {
      const userData = userDocs.docs[0].data();
      const now = new Date();
      const lastAttempt = userData.lastLoginAt?.toDate() || new Date(0);
      const timeDiff = now.getTime() - lastAttempt.getTime();
      
      // Si plus de 5 tentatives en moins de 15 minutes, bloquer
      if (userData.loginAttempts >= 5 && timeDiff < 15 * 60 * 1000) {
        const waitMinutes = Math.ceil((15 * 60 * 1000 - timeDiff) / 60000);
        throw new Error(`Too many login attempts. Please try again in ${waitMinutes} minutes`);
      }
    }

    await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    
    if (!user.emailVerified) {
      await sendEmailVerification(user);
      await firebaseSignOut(auth);
      throw new Error('Please verify your email before signing in. A new verification email has been sent.');
    }

    // Réinitialiser les tentatives de connexion
    const userRef = doc(db, 'users', user.uid);
    await setDoc(userRef, {
      lastLoginAt: new Date(),
      loginAttempts: 0
    }, { merge: true });

    toast.success('Signed in successfully');
    return user;
  } catch (error: any) {
    // Incrémenter le compteur de tentatives
    if (error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
      const userQuery = query(
        collection(db, 'users'),
        where('email', '==', email),
        limit(1)
      );
      const userDocs = await getDocs(userQuery);
      
      if (!userDocs.empty) {
        const userRef = doc(db, 'users', userDocs.docs[0].id);
        await setDoc(userRef, {
          lastLoginAt: new Date(),
          loginAttempts: (userDocs.docs[0].data().loginAttempts || 0) + 1
        }, { merge: true });
      }
    }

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