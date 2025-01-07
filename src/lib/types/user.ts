export type UserRole = 'admin' | 'team' | 'crossline';

export interface Permission {
  id: string;
  name: string;
  description: string;
}

export interface RolePermissions {
  admin: Permission[];
  team: Permission[];
  crossline: Permission[];
}

export interface UserProfile {
  uid: string;
  email: string;
  username: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  bio?: string;
  createdAt: Date;
  updatedAt: Date;
  isOnboarded: boolean;
  isEmailVerified: boolean;
  lastLoginAt?: Date;
  customVanityPage?: boolean;
  transactionRate: number;
  notifications: {
    email: boolean;
    push: boolean;
  };
  preferences: {
    theme: 'light' | 'dark' | 'system';
    language: string;
  };
}

export interface Activity {
  id: string;
  userId: string;
  type: string;
  description: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export interface Transaction {
  id: string;
  userId: string;
  type: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  timestamp: Date;
  metadata?: Record<string, any>;
}

export const DEFAULT_PERMISSIONS: RolePermissions = {
  admin: [
    { id: 'cms.full', name: 'Full CMS Access', description: 'Complete access to CMS functionality' },
    { id: 'users.manage', name: 'User Management', description: 'Manage all users and their permissions' },
    { id: 'transactions.manage', name: 'Transaction Management', description: 'Monitor and manage all transactions' },
    { id: 'system.config', name: 'System Configuration', description: 'Access and modify system settings' },
    { id: 'analytics.view', name: 'Analytics Access', description: 'View and export analytics data' },
    { id: 'permissions.modify', name: 'Modify Permissions', description: 'Modify user roles and permissions' }
  ],
  team: [
    { id: 'cms.limited', name: 'Limited CMS Access', description: 'Limited access to CMS functionality' },
    { id: 'vanity.page', name: 'Vanity Page', description: 'Create and manage custom vanity pages' },
    { id: 'profile.enhanced', name: 'Enhanced Profile', description: 'Access to enhanced profile features' },
    { id: 'team.resources', name: 'Team Resources', description: 'Access team-specific resources' },
    { id: 'rates.preferred', name: 'Preferred Rates', description: 'Access to preferential transaction rates' }
  ],
  crossline: [
    { id: 'profile.basic', name: 'Basic Profile', description: 'Basic profile management' },
    { id: 'content.public', name: 'Public Content', description: 'Access to public content only' },
    { id: 'transactions.basic', name: 'Basic Transactions', description: 'Access to standard transaction rates' }
  ]
};

export const ADMIN_EMAILS = ['hayssam@hoballah.com'];
export const ADMIN_USERNAMES = ['hayssam', 'matthieu'];
