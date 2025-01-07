import {
  collection,
  query,
  where,
  getDocs,
  limit,
  DocumentData,
} from 'firebase/firestore';
import { db } from './config';

export async function checkUsernameExists(username: string): Promise<boolean> {
  try {
    // Check if username is already taken
    const existingQuery = query(
      collection(db, 'users'),
      where('username', '==', username.toLowerCase()),
      limit(1)
    );
    
    const existingDocs = await getDocs(existingQuery);
    return !existingDocs.empty;
  } catch (error) {
    console.error('Error checking username:', error);
    throw error;
  }
}

export async function getUserEmailByUsername(username: string): Promise<string | null> {
  try {
    const userQuery = query(
      collection(db, 'users'),
      where('username', '==', username.toLowerCase()),
      limit(1)
    );

    const userDocs = await getDocs(userQuery);
    if (userDocs.empty) {
      return null;
    }

    const userData = userDocs.docs[0].data();
    return userData.email || null;
  } catch (error) {
    console.error('Error getting user email:', error);
    throw error;
  }
}

export async function getUserByUsername(username: string): Promise<DocumentData | null> {
  try {
    const userQuery = query(
      collection(db, 'users'),
      where('username', '==', username.toLowerCase()),
      limit(1)
    );

    const userDocs = await getDocs(userQuery);
    if (userDocs.empty) {
      return null;
    }

    const userData = userDocs.docs[0].data();
    return {
      ...userData,
      id: userDocs.docs[0].id,
      createdAt: userData.createdAt?.toDate?.() || new Date(),
    };
  } catch (error) {
    console.error('Error getting user profile:', error);
    throw error;
  }
}
