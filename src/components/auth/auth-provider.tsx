import { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChange } from '../../lib/firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase/config';
import { AuthContextType, AuthUser } from '../../types/auth';

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  isAdmin: false
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChange(async (user) => {
      if (user) {
        // Check user roles in Firestore
        const userRef = doc(db, 'users', user.uid);
        const userSnap = await getDoc(userRef);
        const userData = userSnap.exists() ? userSnap.data() : null;
        
        // Check if user is admin
        const userIsAdmin = userData?.role === 'admin';
        setIsAdmin(userIsAdmin);

        // Set user with admin status
        setUser({ ...user, isAdmin: userIsAdmin });

        // Check onboarding status
        const isOnboarded = userData?.isOnboarded ?? false;

        // Redirect based on onboarding status
        if (!isOnboarded && window.location.pathname !== '/onboarding') {
          navigate('/onboarding');
        } else if (window.location.pathname === '/auth') {
          navigate('/');
        }
      } else {
        setUser(null);
        setIsAdmin(false);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [navigate]);

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}