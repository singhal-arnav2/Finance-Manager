import { useEffect, useState } from 'react';
import { Building2, User, Plus, Trash2, LogOut } from 'lucide-react';
import { profileAPI } from '../../../services/api';
import { useAuth } from '../../../context/AuthContext';
import { toast } from 'sonner';

export interface Profile {
  profile_id: string;
  profile_name: string;
  profile_type: 'personal' | 'business';
  user_id: number;
}

interface ProfileSelectorProps {
  profiles: Profile[];
  onSelectProfile: (profileId: string) => void;
  onAddProfile: () => void;
  onDeleteProfile: (profileId: string) => void;
  onLogout: () => void;
}

export function ProfileSelector({
  onSelectProfile,
  onAddProfile,
  onDeleteProfile,
  onLogout,
}: ProfileSelectorProps) {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, logout } = useAuth();

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = async () => {
    try {
      setLoading(true);
      const data = await profileAPI.getAll();
      setProfiles(data);
    } catch (error: any) {
      console.error('Error fetching profiles:', error);
      toast.error(error.response?.data?.message || 'Failed to load profiles');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProfile = async (profileId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (profiles.length <= 1) {
      toast.error('Cannot delete your last profile');
      return;
    }

    if (window.confirm('Are you sure you want to delete this profile? This action cannot be undone.')) {
      try {
        // Note: You'll need to add a delete endpoint in your backend
        // For now, we'll just call the parent handler
        onDeleteProfile(profileId);
        await fetchProfiles();
        toast.success('Profile deleted successfully');
      } catch (error: any) {
        console.error('Error deleting profile:', error);
        toast.error(error.response?.data?.message || 'Failed to delete profile');
      }
    }
  };

  const handleLogout = () => {
    logout();
    onLogout();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-teal-600 border-r-transparent"></div>
          <p className="mt-4 text-gray-600">Loading profiles...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-semibold text-gray-900 mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600">Select a profile to continue</p>
        </div>

        {/* Profiles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {profiles.map((profile) => (
            <div
              key={profile.profile_id}
              onClick={() => onSelectProfile(profile.profile_id)}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer p-6 relative group"
            >
              {/* Delete Button */}
              {profiles.length > 1 && (
                <button
                  onClick={(e) => handleDeleteProfile(profile.profile_id, e)}
                  className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}

              {/* Profile Icon */}
              <div className="mb-4">
                {profile.profile_type === 'personal' ? (
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-blue-600" />
                  </div>
                ) : (
                  <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center">
                    <Building2 className="w-8 h-8 text-teal-600" />
                  </div>
                )}
              </div>

              {/* Profile Info */}
              <h3 className="text-xl font-semibold text-gray-900 mb-1">
                {profile.profile_name}
              </h3>
              <p className="text-sm text-gray-500 capitalize">
                {profile.profile_type}
              </p>
            </div>
          ))}

          {/* Add New Profile Card */}
          <div
            onClick={onAddProfile}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer p-6 border-2 border-dashed border-gray-300 hover:border-teal-500 flex flex-col items-center justify-center min-h-[200px]"
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Plus className="w-8 h-8 text-gray-600" />
            </div>
            <p className="text-gray-600 font-medium">Add New Profile</p>
          </div>
        </div>

        {/* Logout Button */}
        <div className="text-center">
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-lg shadow hover:shadow-md transition-shadow text-gray-700 hover:text-gray-900"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}