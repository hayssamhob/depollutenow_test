import { db } from './firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

export interface TeamMember {
  email: string;
  amplivoUsername: string;
  joinedAt: Date;
}

export async function isTeamMember(email: string, amplivoUsername: string): Promise<boolean> {
  try {
    const teamMembersRef = collection(db, 'teamMembers');
    const q = query(
      teamMembersRef,
      where('email', '==', email.toLowerCase()),
      where('amplivoUsername', '==', amplivoUsername.toLowerCase())
    );

    const querySnapshot = await getDocs(q);
    return !querySnapshot.empty;
  } catch (error) {
    console.error('Error checking team member status:', error);
    return false;
  }
}

export async function addTeamMember(member: Omit<TeamMember, 'joinedAt'>): Promise<void> {
  try {
    const teamMembersRef = collection(db, 'teamMembers');
    await teamMembersRef.add({
      ...member,
      email: member.email.toLowerCase(),
      amplivoUsername: member.amplivoUsername.toLowerCase(),
      joinedAt: new Date()
    });
  } catch (error) {
    console.error('Error adding team member:', error);
    throw error;
  }
}
