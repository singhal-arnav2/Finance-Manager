import { useState } from 'react';
import { X } from 'lucide-react';
import { profileAPI } from '../../../services/api';
import { toast } from 'sonner';

interface AddProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: () => void; // Callback to refresh profiles list
}

export function AddProfileModal({ isOpen, onClose, onAdd }: AddProfileModalProps) {
  const [profileName, setProfileName] = useState('');
  const [profileType, setProfileType] = useState<'personal' | 'business'>('personal');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!profileName.trim()) {
      toast.error('Please enter a profile name');
      return;
    }

    try {
      setLoading(true);
      await profileAPI.create(profileName.trim(), profileType);
      toast.success('Profile created successfully!');
      setProfileName('');
      setProfileType('personal');
      onAdd(); // Trigger refresh
      onClose();
    } catch (error: any) {
      console.error('Error creating profile:', error);
      toast.error(error.response?.data?.message || 'Failed to create profile');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      setProfileName('');
      setProfileType('personal');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-lg max-w-md w-full p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">Add New Profile</h2>
          <button
            onClick={handleClose}
            disabled={loading}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Profile Name */}
          <div className="mb-4">
            <label htmlFor="profile-name" className="block text-sm font-medium text-gray-700 mb-2">
              Profile Name
            </label>
            <input
              id="profile-name"
              type="text"
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
              placeholder="e.g., Personal, My Business"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              disabled={loading}
              autoFocus
            />
          </div>

          {/* Profile Type */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Profile Type
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setProfileType('personal')}
                disabled={loading}
                className={`p-4 border-2 rounded-lg transition-colors ${
                  profileType === 'personal'
                    ? 'border-teal-500 bg-teal-50'
                    : 'border-gray-300 hover:border-gray-400'
                } disabled:opacity-50`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-2">👤</div>
                  <div className="font-medium">Personal</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setProfileType('business')}
                disabled={loading}
                className={`p-4 border-2 rounded-lg transition-colors ${
                  profileType === 'business'
                    ? 'border-teal-500 bg-teal-50'
                    : 'border-gray-300 hover:border-gray-400'
                } disabled:opacity-50`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-2">🏢</div>
                  <div className="font-medium">Business</div>
                </div>
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating...' : 'Create Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}