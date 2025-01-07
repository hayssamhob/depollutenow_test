import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getUserByUsername } from '@/lib/firebase/username';
import { Skeleton } from '@/components/ui/skeleton';

interface UserProfile {
  username: string;
  displayName: string;
  bio?: string;
  avatar?: string;
  joinedDate: string;
  // Add more fields as needed
}

export default function UserProfilePage() {
  const { username } = useParams<{ username: string }>();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProfile() {
      if (!username) {
        setError('Username is required');
        setLoading(false);
        return;
      }

      // Remove leading @ if present
      const cleanUsername = username.startsWith('@') ? username.slice(1) : username;

      try {
        const userData = await getUserByUsername(cleanUsername);
        if (!userData) {
          setError('User not found');
          setLoading(false);
          return;
        }

        setProfile({
          username: userData.username,
          displayName: userData.displayName || userData.username,
          bio: userData.bio,
          avatar: userData.avatar,
          joinedDate: new Date(userData.createdAt).toLocaleDateString(),
        });
      } catch (err) {
        setError('Failed to load profile');
        console.error('Error fetching profile:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, [username]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Skeleton className="h-32 w-32 rounded-full mx-auto" />
          <Skeleton className="h-8 w-64 mx-auto mt-4" />
          <Skeleton className="h-4 w-48 mx-auto mt-2" />
          <div className="mt-8">
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-red-500">{error}</h1>
      </div>
    );
  }

  if (!profile) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center">
          {profile.avatar ? (
            <img
              src={profile.avatar}
              alt={profile.displayName}
              className="h-32 w-32 rounded-full mx-auto object-cover"
            />
          ) : (
            <div className="h-32 w-32 rounded-full mx-auto bg-gray-200 flex items-center justify-center">
              <span className="text-4xl text-gray-500">
                {profile.displayName[0]}
              </span>
            </div>
          )}
          
          <h1 className="mt-4 text-3xl font-bold">{profile.displayName}</h1>
          <p className="text-gray-500">@{profile.username}</p>
          
          {profile.bio && (
            <p className="mt-4 text-gray-700">{profile.bio}</p>
          )}
          
          <p className="mt-2 text-sm text-gray-500">
            Joined {profile.joinedDate}
          </p>
        </div>

        {/* Add more sections here as needed */}
      </div>
    </div>
  );
}
