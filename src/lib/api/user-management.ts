import { auth } from '../firebase/config';
import { toast } from 'sonner';

interface UserData {
  email: string;
  displayName: string;
  photoURL?: string;
  isOnboarded?: boolean;
  role?: 'user' | 'admin' | 'moderator';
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

interface UserProfile {
  user: UserData;
  onboarding: OnboardingData | null;
  teamMember: TeamMemberData | null;
}

async function callEdgeFunction(action: string, data: any) {
  try {
    const user = auth.currentUser;
    if (!user) {
      throw new Error('User must be authenticated');
    }

    const token = await user.getIdToken();
    
    const response = await fetch('/api/user-management', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ action, data })
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error);
    }

    return response.json();
  } catch (error) {
    console.error(`Error calling edge function (${action}):`, error);
    toast.error(error.message || 'An error occurred');
    throw error;
  }
}

export async function createUser(userData: UserData) {
  return callEdgeFunction('createUser', userData);
}

export async function updateOnboarding(onboardingData: OnboardingData) {
  return callEdgeFunction('updateOnboarding', onboardingData);
}

export async function manageTeamMember(teamData: TeamMemberData) {
  return callEdgeFunction('manageTeamMember', teamData);
}

export async function getUserProfile(userId: string): Promise<UserProfile> {
  return callEdgeFunction('getUserProfile', { userId });
}

export async function updateUserStatus(userId: string, status: 'active' | 'suspended') {
  return callEdgeFunction('updateUserStatus', { userId, status });
}

export async function getTeamMembers() {
  return callEdgeFunction('getTeamMembers', {});
}

// Hook pour la gestion des utilisateurs
export function useUserManagement() {
  const createNewUser = async (userData: UserData) => {
    try {
      const result = await createUser(userData);
      toast.success('User created successfully');
      return result;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  };

  const updateUserOnboarding = async (onboardingData: OnboardingData) => {
    try {
      const result = await updateOnboarding(onboardingData);
      toast.success('Onboarding updated successfully');
      return result;
    } catch (error) {
      console.error('Error updating onboarding:', error);
      throw error;
    }
  };

  const manageTeam = async (teamData: TeamMemberData) => {
    try {
      const result = await manageTeamMember(teamData);
      toast.success('Team member updated successfully');
      return result;
    } catch (error) {
      console.error('Error managing team member:', error);
      throw error;
    }
  };

  const getProfile = async (userId: string) => {
    try {
      return await getUserProfile(userId);
    } catch (error) {
      console.error('Error getting user profile:', error);
      throw error;
    }
  };

  const changeUserStatus = async (userId: string, status: 'active' | 'suspended') => {
    try {
      const result = await updateUserStatus(userId, status);
      toast.success(`User status updated to ${status}`);
      return result;
    } catch (error) {
      console.error('Error updating user status:', error);
      throw error;
    }
  };

  const listTeamMembers = async () => {
    try {
      return await getTeamMembers();
    } catch (error) {
      console.error('Error getting team members:', error);
      throw error;
    }
  };

  return {
    createNewUser,
    updateUserOnboarding,
    manageTeam,
    getProfile,
    changeUserStatus,
    listTeamMembers
  };
}
