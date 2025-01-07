import { useAuth } from '@/lib/firebase/auth';
import { db } from '@/lib/firebase/firebase';
import { DEFAULT_PERMISSIONS, UserProfile, ADMIN_EMAILS } from '@/lib/types/user';
import { User } from 'firebase/auth';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { createContext, useContext, useEffect, useState } from 'react';

interface UserContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  hasPermission: (permissionId: string) => boolean;
  isAdmin: boolean;
  isTeamMember: boolean;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
}

const UserContext = createContext<UserContextType>({
  user: null,
  profile: null,
  loading: true,
  hasPermission: () => false,
  isAdmin: false,
  isTeamMember: false,
  updateProfile: async () => {},
});

export function UserProvider({ children }: { children: React.ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setProfile(null);
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(
      doc(db, 'users', user.uid),
      (doc) => {
        if (doc.exists()) {
          const data = doc.data() as Omit<UserProfile, 'uid'>;
          setProfile({
            ...data,
            uid: user.uid,
            isEmailVerified: user.emailVerified,
          } as UserProfile);
        } else {
          // If document doesn't exist but user is admin by email, create admin profile
          if (user.email && ADMIN_EMAILS.includes(user.email.toLowerCase())) {
            const adminProfile: UserProfile = {
              uid: user.uid,
              email: user.email,
              username: user.email.split('@')[0],
              displayName: user.displayName || user.email.split('@')[0],
              role: 'admin',
              isOnboarded: true,
              isEmailVerified: user.emailVerified,
              createdAt: new Date(),
              updatedAt: new Date(),
              transactionRate: 0,
              notifications: {
                email: true,
                push: true
              },
              preferences: {
                theme: 'system',
                language: 'en'
              }
            };
            updateDoc(doc(db, 'users', user.uid), adminProfile);
            setProfile(adminProfile);
          }
        }
        setLoading(false);
      },
      (error) => {
        console.error('Error fetching user profile:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  // Check if user is admin based on email or role
  const isAdmin = Boolean(
    (user?.email && ADMIN_EMAILS.includes(user.email.toLowerCase())) ||
    profile?.role === 'admin'
  );
  
  const isTeamMember = profile?.role === 'team';

  const hasPermission = (permissionId: string): boolean => {
    // Admin users have all permissions
    if (isAdmin) return true;
    
    if (!profile) return false;
    
    const rolePermissions = DEFAULT_PERMISSIONS[profile.role];
    if (!rolePermissions) return false;

    return rolePermissions.some(permission => permission.id === permissionId);
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user || !profile) return;

    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        ...updates,
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  };

  return (
    <UserContext.Provider
      value={{
        user,
        profile,
        loading: loading || authLoading,
        hasPermission,
        isAdmin,
        isTeamMember,
        updateProfile,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
