import { User } from 'firebase/auth';

export interface AuthUser extends User {
  isAdmin?: boolean;
}

export interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  isAdmin: boolean;
}
