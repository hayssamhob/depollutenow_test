import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  query,
  where,
  getDocs,
  increment,
  Timestamp,
  limit,
} from 'firebase/firestore';
import { db } from './config';
import { ReferralLink, ReferralStats, ReferralEvent } from '@/types/referral';
import { toast } from 'sonner';

export async function createReferralLink(userId: string, username: string): Promise<ReferralLink> {
  try {
    // Check if username is already taken
    const existingQuery = query(
      collection(db, 'referralLinks'),
      where('username', '==', username),
      limit(1)
    );
    
    const existingDocs = await getDocs(existingQuery);
    if (!existingDocs.empty) {
      throw new Error('Username already taken');
    }

    const linkRef = doc(collection(db, 'referralLinks'), userId);
    
    const referralLink: ReferralLink = {
      id: userId,
      userId,
      username,
      url: `${window.location.origin}/with/${username}`,
      createdAt: new Date(),
      clicks: 0,
      conversions: 0,
    };

    await setDoc(linkRef, {
      ...referralLink,
      createdAt: Timestamp.fromDate(referralLink.createdAt)
    });
    
    return referralLink;
  } catch (error) {
    console.error('Error creating referral link:', error);
    throw error;
  }
}

export async function getReferralLink(username: string): Promise<ReferralLink | null> {
  try {
    const q = query(
      collection(db, 'referralLinks'),
      where('username', '==', username.toLowerCase()),
      limit(1)
    );
    
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      console.log('No referral link found for username:', username);
      return null;
    }
    
    const doc = snapshot.docs[0];
    const data = doc.data();
    
    return {
      ...data,
      id: doc.id,
      createdAt: data.createdAt.toDate(),
    } as ReferralLink;
  } catch (error) {
    console.error('Error getting referral link:', error);
    toast.error('Error loading referral data');
    return null;
  }
}

export async function trackReferralClick(linkId: string): Promise<void> {
  try {
    const linkRef = doc(db, 'referralLinks', linkId);
    await updateDoc(linkRef, {
      clicks: increment(1),
      lastClickedAt: Timestamp.now()
    });
  } catch (error) {
    console.error('Error tracking referral click:', error);
  }
}

export async function createReferralEvent(
  referrerId: string,
  referredId: string
): Promise<void> {
  try {
    const eventRef = doc(collection(db, 'referralEvents'));
    
    const event: ReferralEvent = {
      id: eventRef.id,
      referrerId,
      referredId,
      status: 'pending',
      createdAt: new Date(),
    };

    await setDoc(eventRef, {
      ...event,
      createdAt: Timestamp.fromDate(event.createdAt)
    });
  } catch (error) {
    console.error('Error creating referral event:', error);
    throw error;
  }
}

export async function getReferralStats(userId: string): Promise<ReferralStats> {
  try {
    const eventsRef = collection(db, 'referralEvents');
    const q = query(eventsRef, where('referrerId', '==', userId));
    const snapshot = await getDocs(q);

    let totalReferrals = 0;
    let activeReferrals = 0;
    let totalEarnings = 0;
    let pendingEarnings = 0;

    snapshot.forEach((doc) => {
      const event = doc.data() as ReferralEvent;
      totalReferrals++;
      if (event.status === 'completed') {
        activeReferrals++;
        totalEarnings += event.commission || 0;
      } else if (event.status === 'converted') {
        pendingEarnings += event.commission || 0;
      }
    });

    return {
      totalReferrals,
      activeReferrals,
      totalEarnings,
      pendingEarnings,
      conversionRate: totalReferrals > 0 ? (activeReferrals / totalReferrals) * 100 : 0,
    };
  } catch (error) {
    console.error('Error getting referral stats:', error);
    throw error;
  }
}

export async function completeReferral(
  eventId: string,
  packageId: string,
  commission: number
): Promise<void> {
  try {
    const eventRef = doc(db, 'referralEvents', eventId);
    await updateDoc(eventRef, {
      status: 'completed',
      packageId,
      commission,
      convertedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Error completing referral:', error);
    throw error;
  }
}