import {
  collection,
  query,
  where,
  getDocs,
  limit,
} from 'firebase/firestore';
import { db } from './config';

export async function checkUsernameExists(username: string): Promise<boolean> {
  try {
    // Check if username is already taken
    const existingQuery = query(
      collection(db, 'referralLinks'),
      where('username', '==', username),
      limit(1)
    );
    
    const existingDocs = await getDocs(existingQuery);
    return !existingDocs.empty;
  } catch (error) {
    console.error('Error checking username:', error);
    throw error;
  }
}
