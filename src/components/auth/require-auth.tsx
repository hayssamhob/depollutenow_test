import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/lib/firebase/auth';

interface RequireAuthProps {
  children: React.ReactNode;
}

export function RequireAuth({ children }: RequireAuthProps) {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Ne rien faire pendant le chargement
    if (loading) return;

    // Rediriger seulement si l'utilisateur n'est pas connecté et que le chargement est terminé
    if (!user) {
      navigate(`/auth?redirect=${encodeURIComponent(location.pathname + location.search)}`);
    }
  }, [user, loading, navigate, location]);

  // Afficher rien pendant le chargement ou si l'utilisateur n'est pas connecté
  if (loading || !user) {
    return null;
  }

  return <>{children}</>;
}
