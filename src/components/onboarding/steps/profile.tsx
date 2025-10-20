'use client';

import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/components/auth/auth-provider';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { updateProfile } from '@/lib/firebase/auth';
import { Camera, Upload } from 'lucide-react';
import { uploadFile } from '@/lib/firebase/storage';

const profileSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  bio: z.string().max(500, 'Bio must be less than 500 characters').optional(),
  interests: z.array(z.string()).optional(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

interface ProfileStepProps {
  onNext: () => void;
  initialData?: {
    username?: string;
    bio?: string;
    interests?: string[];
    photoURL?: string;
  };
}

export function ProfileStep({ onNext, initialData }: ProfileStepProps) {
  const { user } = useAuth();
  const [photoURL, setPhotoURL] = useState<string>(initialData?.photoURL || user?.photoURL || '');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      username: initialData?.username || '',
      bio: initialData?.bio || '',
      interests: initialData?.interests || [],
    }
  });

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !user) return;

    try {
      setUploading(true);
      const path = `users/${user.uid}/profile-photo`;
      const url = await uploadFile(path, file, { contentType: file.type });
      setPhotoURL(url);
      toast.success('Photo uploaded successfully');
    } catch (error) {
      console.error('Photo upload error:', error);
      toast.error('Failed to upload photo');
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (data: ProfileFormData) => {
    if (!user) return;

    try {
      await updateProfile(user, {
        ...data,
        photoURL,
      });
      onNext();
    } catch (error) {
      toast.error('Failed to update profile');
      console.error('Profile update error:', error);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Complete Your Profile</h2>
        <p className="mt-1 text-sm text-gray-500">
          Tell us a bit about yourself so we can personalize your experience.
        </p>
      </div>

      <div className="flex flex-col items-center">
        <div className="relative group">
          <div className={`w-32 h-32 rounded-full overflow-hidden bg-gray-100 border-2 border-gray-200 ${uploading ? 'opacity-50' : ''}`}>
            {photoURL ? (
              <img src={photoURL} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Camera className="w-8 h-8 text-gray-400" />
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg border border-gray-200 
              hover:bg-gray-50 transition-colors group-hover:scale-110"
          >
            <Upload className="w-4 h-4 text-gray-600" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
        <p className="mt-2 text-sm text-gray-500">
          {uploading ? 'Uploading...' : 'Click to upload profile picture'}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Username</label>
          <input
            type="text"
            {...register('username')}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500"
          />
          {errors.username && (
            <p className="mt-1 text-sm text-red-600">{errors.username.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Bio</label>
          <textarea
            {...register('bio')}
            rows={4}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-green-500"
            placeholder="Tell us about yourself..."
          />
          {errors.bio && (
            <p className="mt-1 text-sm text-red-600">{errors.bio.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Interests</label>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {['Environment', 'Sustainability', 'Community', 'Education', 'Technology'].map((interest) => (
              <label key={interest} className="inline-flex items-center">
                <input
                  type="checkbox"
                  value={interest}
                  {...register('interests')}
                  className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                />
                <span className="ml-2 text-sm text-gray-700">{interest}</span>
              </label>
            ))}
          </div>
        </div>

        <Button
          type="submit"
          className="w-full"
          disabled={isSubmitting || uploading}
        >
          {isSubmitting ? 'Saving...' : 'Continue'}
        </Button>
      </form>
    </div>
  );
}