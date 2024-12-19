import { User as FirebaseUser } from 'firebase/auth';

export interface UserData {
  hasLowFees?: boolean;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  createdAt?: Date;
  isOnboarded?: boolean;
}

// Extended user type that includes both Firebase User and our custom fields
export interface ExtendedUser extends FirebaseUser {
  userData?: UserData;
}
