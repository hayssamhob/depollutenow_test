import { Context } from '@netlify/edge-functions';
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

// Initialiser Firebase Admin
if (!getApps().length) {
  initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    }),
  });
}

const db = getFirestore();
const auth = getAuth();

interface UserData {
  email: string;
  displayName: string;
  photoURL?: string;
  isOnboarded?: boolean;
  role?: 'user' | 'admin';
  status?: 'active' | 'suspended';
}

interface OnboardingData {
  userId: string;
  bio?: string;
  interests?: string[];
  skills?: string[];
  completed: boolean;
  steps?: {
    personalInfo?: boolean;
    preferences?: boolean;
    verification?: boolean;
  };
}

interface TeamMemberData {
  userId: string;
  role: 'admin' | 'member' | 'moderator';
  joinedAt: Date;
  permissions?: string[];
  invitedBy?: string;
}

interface ActivityLog {
  userId: string;
  action: string;
  timestamp: Date;
  details?: any;
  ip?: string;
}

export default async function handler(req: Request, context: Context) {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return new Response('Unauthorized', { status: 401 });
    }

    const token = authHeader.split('Bearer ')[1];
    const decodedToken = await auth.verifyIdToken(token);
    const userId = decodedToken.uid;

    // Log de l'activité
    const clientIP = req.headers.get('x-forwarded-for') || 'unknown';
    
    const body = await req.json();
    const { action, data } = body;

    // Log l'action
    await logActivity(userId, action, data, clientIP);

    switch (action) {
      case 'createUser':
        return await handleCreateUser(userId, data as UserData);
      case 'updateOnboarding':
        return await handleOnboarding(userId, data as OnboardingData);
      case 'manageTeamMember':
        return await handleTeamMember(userId, data as TeamMemberData);
      case 'getUserProfile':
        return await handleGetUserProfile(userId);
      case 'updateUserStatus':
        return await handleUpdateUserStatus(userId, data);
      case 'getTeamMembers':
        return await handleGetTeamMembers(userId);
      default:
        return new Response('Invalid action', { status: 400 });
    }
  } catch (error) {
    console.error('Error in user management:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

async function logActivity(userId: string, action: string, details: any, ip: string) {
  const log: ActivityLog = {
    userId,
    action,
    timestamp: new Date(),
    details,
    ip
  };

  await db.collection('activity_logs').add(log);
}

async function handleCreateUser(userId: string, userData: UserData) {
  try {
    if (!userData.email || !userData.displayName) {
      return new Response('Missing required fields', { status: 400 });
    }

    const batch = db.batch();
    
    // Document utilisateur
    const userRef = db.collection('users').doc(userId);
    batch.set(userRef, {
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date(),
      isOnboarded: false,
      role: 'user',
      status: 'active'
    });

    // Document onboarding initial
    const onboardingRef = db.collection('onboarding').doc(userId);
    batch.set(onboardingRef, {
      userId,
      completed: false,
      steps: {
        personalInfo: false,
        preferences: false,
        verification: false
      },
      createdAt: new Date()
    });

    await batch.commit();

    return new Response(
      JSON.stringify({ message: 'User created successfully' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error creating user:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to create user' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

async function handleOnboarding(userId: string, onboardingData: OnboardingData) {
  try {
    const userDoc = await db.collection('users').doc(userId).get();
    if (!userDoc.exists) {
      return new Response('User not found', { status: 404 });
    }

    const batch = db.batch();
    
    // Mise à jour onboarding
    const onboardingRef = db.collection('onboarding').doc(userId);
    batch.set(onboardingRef, {
      ...onboardingData,
      updatedAt: new Date(),
    }, { merge: true });

    // Mise à jour utilisateur
    if (onboardingData.completed) {
      const userRef = db.collection('users').doc(userId);
      batch.update(userRef, {
        isOnboarded: true,
        updatedAt: new Date(),
      });
    }

    await batch.commit();

    return new Response(
      JSON.stringify({ message: 'Onboarding updated successfully' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error updating onboarding:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to update onboarding' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

async function handleTeamMember(userId: string, teamData: TeamMemberData) {
  try {
    const userDoc = await db.collection('users').doc(userId).get();
    const userData = userDoc.data();
    
    if (!userData?.role || !['admin', 'moderator'].includes(userData.role)) {
      return new Response('Unauthorized - Insufficient permissions', { status: 403 });
    }

    const batch = db.batch();

    // Mise à jour membre d'équipe
    const teamRef = db.collection('team_members').doc(teamData.userId);
    batch.set(teamRef, {
      ...teamData,
      updatedAt: new Date(),
      updatedBy: userId
    }, { merge: true });

    // Mise à jour rôle utilisateur
    const userRef = db.collection('users').doc(teamData.userId);
    batch.update(userRef, {
      role: teamData.role,
      updatedAt: new Date()
    });

    await batch.commit();

    return new Response(
      JSON.stringify({ message: 'Team member updated successfully' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error managing team member:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to manage team member' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

async function handleGetUserProfile(userId: string) {
  try {
    const userDoc = await db.collection('users').doc(userId).get();
    if (!userDoc.exists) {
      return new Response('User not found', { status: 404 });
    }

    const onboardingDoc = await db.collection('onboarding').doc(userId).get();
    const teamMemberDoc = await db.collection('team_members').doc(userId).get();

    const profile = {
      ...userDoc.data(),
      onboarding: onboardingDoc.exists ? onboardingDoc.data() : null,
      teamMember: teamMemberDoc.exists ? teamMemberDoc.data() : null
    };

    return new Response(
      JSON.stringify(profile),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error getting user profile:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to get user profile' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

async function handleUpdateUserStatus(userId: string, data: { status: 'active' | 'suspended' }) {
  try {
    const adminDoc = await db.collection('users').doc(userId).get();
    const adminData = adminDoc.data();
    
    if (!adminData?.role || adminData.role !== 'admin') {
      return new Response('Unauthorized - Admin access required', { status: 403 });
    }

    await db.collection('users').doc(data.userId).update({
      status: data.status,
      updatedAt: new Date(),
      updatedBy: userId
    });

    return new Response(
      JSON.stringify({ message: 'User status updated successfully' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error updating user status:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to update user status' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

async function handleGetTeamMembers(userId: string) {
  try {
    const userDoc = await db.collection('users').doc(userId).get();
    const userData = userDoc.data();
    
    if (!userData?.role || !['admin', 'moderator'].includes(userData.role)) {
      return new Response('Unauthorized - Insufficient permissions', { status: 403 });
    }

    const teamSnapshot = await db.collection('team_members').get();
    const teamMembers = [];

    for (const doc of teamSnapshot.docs) {
      const memberData = doc.data();
      const userDoc = await db.collection('users').doc(doc.id).get();
      const userData = userDoc.data();

      teamMembers.push({
        ...memberData,
        user: {
          displayName: userData?.displayName,
          email: userData?.email,
          photoURL: userData?.photoURL
        }
      });
    }

    return new Response(
      JSON.stringify(teamMembers),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error getting team members:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to get team members' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
