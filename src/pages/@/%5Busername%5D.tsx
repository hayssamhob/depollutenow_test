import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { 
  User as UserIcon, 
  CreditCard, 
  Activity, 
  Settings, 
  Shield, 
  Trophy 
} from 'lucide-react';
import { useUser } from '@/lib/context/user-context';
import { 
  collection, 
  query, 
  where, 
  getDocs, 
  orderBy, 
  limit 
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { UserProfile, Transaction, Activity as UserActivity } from '@/lib/types/user';

interface ProfilePageProps {
  isOwnProfile: boolean;
}

export default function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const { user, profile, isAdmin } = useUser();
  const [profileData, setProfileData] = useState<UserProfile | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activities, setActivities] = useState<UserActivity[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'activities'>('overview');

  useEffect(() => {
    async function fetchProfileData() {
      if (!username) return;

      try {
        // Fetch user profile
        const userQuery = query(
          collection(db, 'users'),
          where('username', '==', username),
          limit(1)
        );
        const userSnapshot = await getDocs(userQuery);

        if (!userSnapshot.empty) {
          const userData = userSnapshot.docs[0].data() as UserProfile;
          setProfileData(userData);

          // Fetch transactions
          const transactionsQuery = query(
            collection(db, 'transactions'),
            where('userId', '==', userSnapshot.docs[0].id),
            orderBy('timestamp', 'desc'),
            limit(10)
          );
          const transactionsSnapshot = await getDocs(transactionsQuery);
          setTransactions(
            transactionsSnapshot.docs.map(doc => doc.data() as Transaction)
          );

          // Fetch activities
          const activitiesQuery = query(
            collection(db, 'activities'),
            where('userId', '==', userSnapshot.docs[0].id),
            orderBy('timestamp', 'desc'),
            limit(10)
          );
          const activitiesSnapshot = await getDocs(activitiesQuery);
          setActivities(
            activitiesSnapshot.docs.map(doc => doc.data() as UserActivity)
          );
        }
      } catch (error) {
        console.error('Error fetching profile data:', error);
      }
    }

    fetchProfileData();
  }, [username]);

  if (!profileData) return <div>Loading...</div>;

  const isOwnProfile = user?.uid === profileData.uid;
  const canEditProfile = isOwnProfile || isAdmin;

  const renderRolePrivileges = () => {
    const privilegeMap = {
      admin: [
        { icon: Shield, text: 'Full System Administration' },
        { icon: Trophy, text: 'Complete User Management' },
        { icon: CreditCard, text: 'Transaction Monitoring' }
      ],
      team: [
        { icon: Shield, text: 'Team Member Access' },
        { icon: Trophy, text: 'Preferential Transaction Rates' },
        { icon: CreditCard, text: 'Custom Vanity Page' }
      ],
      crossline: [
        { icon: UserIcon, text: 'Standard User Access' },
        { icon: CreditCard, text: 'Basic Transaction Features' }
      ]
    };

    return (
      <div className="bg-gray-100 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-3">Role Privileges</h3>
        {privilegeMap[profileData.role].map((privilege, index) => (
          <div key={index} className="flex items-center mb-2">
            <privilege.icon className="mr-2 text-green-600" size={20} />
            <span>{privilege.text}</span>
          </div>
        ))}
      </div>
    );
  };

  const renderTransactions = () => (
    <div>
      <h3 className="text-lg font-semibold mb-3">Recent Transactions</h3>
      {transactions.length === 0 ? (
        <p>No transactions yet</p>
      ) : (
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 text-left">ID</th>
              <th className="p-2 text-left">Type</th>
              <th className="p-2 text-left">Amount</th>
              <th className="p-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(transaction => (
              <tr key={transaction.id} className="border-b">
                <td className="p-2">{transaction.id.slice(0, 8)}</td>
                <td className="p-2">{transaction.type}</td>
                <td className="p-2">${transaction.amount.toFixed(2)}</td>
                <td className="p-2">
                  <span className={`
                    px-2 py-1 rounded-full text-xs
                    ${transaction.status === 'completed' ? 'bg-green-100 text-green-800' : 
                      transaction.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                      'bg-red-100 text-red-800'}
                  `}>
                    {transaction.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );

  const renderActivities = () => (
    <div>
      <h3 className="text-lg font-semibold mb-3">Recent Activities</h3>
      {activities.length === 0 ? (
        <p>No recent activities</p>
      ) : (
        <ul>
          {activities.map(activity => (
            <li key={activity.id} className="mb-2 p-2 bg-gray-50 rounded">
              <div className="flex justify-between">
                <span>{activity.description}</span>
                <span className="text-sm text-gray-500">
                  {activity.timestamp.toLocaleString()}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <div className="container mx-auto p-6">
      <div className="grid md:grid-cols-3 gap-6">
        {/* Profile Header */}
        <div className="md:col-span-3 flex items-center space-x-6 bg-white p-6 rounded-lg shadow">
          <img 
            src={profileData.photoURL || `https://ui-avatars.com/api/?name=${profileData.displayName}`} 
            alt={profileData.displayName}
            className="w-24 h-24 rounded-full object-cover"
          />
          <div>
            <h2 className="text-2xl font-bold">{profileData.displayName}</h2>
            <p className="text-gray-600">@{profileData.username}</p>
            <p className="text-sm text-gray-500 capitalize">{profileData.role} Role</p>
          </div>
        </div>

        {/* Profile Tabs */}
        <div className="md:col-span-3 bg-white p-6 rounded-lg shadow">
          <div className="flex border-b mb-4">
            {['overview', 'transactions', 'activities'].map(tab => (
              <button
                key={tab}
                className={`px-4 py-2 ${
                  activeTab === tab 
                    ? 'border-b-2 border-green-500 text-green-600' 
                    : 'text-gray-500'
                }`}
                onClick={() => setActiveTab(tab as any)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Profile Information</h3>
                <div className="space-y-2">
                  <p><strong>Email:</strong> {profileData.email}</p>
                  <p><strong>Joined:</strong> {profileData.createdAt.toLocaleDateString()}</p>
                  {profileData.bio && (
                    <p><strong>Bio:</strong> {profileData.bio}</p>
                  )}
                </div>
              </div>
              {renderRolePrivileges()}
            </div>
          )}

          {activeTab === 'transactions' && renderTransactions()}
          {activeTab === 'activities' && renderActivities()}
        </div>

        {/* Profile Customization */}
        {canEditProfile && (
          <div className="md:col-span-3 bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-3">Profile Customization</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2">Theme Preference</label>
                <select 
                  value={profileData.preferences.theme}
                  className="w-full p-2 border rounded"
                >
                  <option value="system">System Default</option>
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                </select>
              </div>
              <div>
                <label className="block mb-2">Language</label>
                <select 
                  value={profileData.preferences.language}
                  className="w-full p-2 border rounded"
                >
                  <option value="en">English</option>
                  <option value="fr">Français</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
