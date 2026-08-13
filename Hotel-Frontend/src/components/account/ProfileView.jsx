import React, { useState, useRef } from 'react';
import { Upload, User, CheckCircle, Save, X, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ProfileView = ({ user }) => {
  const { updateProfile, updateAvatar } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [avatarLoading, setAvatarLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    firstName: user.firstName || '',
    lastName: user.lastName || '',
    phone: user.phone || ''
  });

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    // Reset form data if canceling
    if (isEditing) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        phone: user.phone || ''
      });
      setError('');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setLoading(true);
    setError('');
    try {
      await updateProfile(formData);
      setIsEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('avatar', file);

    setAvatarLoading(true);
    setError('');
    
    try {
      await updateAvatar(formData);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update avatar.');
    } finally {
      setAvatarLoading(false);
      // Reset input so they can upload the same file again if they want
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const avatarUrl = user.avatar?.startsWith('http') 
    ? user.avatar 
    : `http://localhost:5000${user.avatar}`;

  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">

      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-2xl font-serif text-gray-900 mb-1">Profile Information</h3>
          <p className="text-sm text-gray-500">Manage your personal details and avatar.</p>
        </div>
        {!isEditing ? (
          <button
            onClick={handleEditToggle}
            className="px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg text-sm font-medium border border-gray-200 transition-colors"
          >
            Edit Profile
          </button>
        ) : (
          <div className="flex space-x-2">
            <button
              onClick={handleEditToggle}
              className="flex items-center px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors"
            >
              <X size={16} className="mr-1" /> Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={loading}
              className={`flex items-center px-4 py-2 bg-[#C19B76] hover:bg-[#a88562] text-white rounded-lg text-sm font-medium transition-colors ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              <Save size={16} className="mr-1" /> {loading ? 'Saving...' : 'Save'}
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="mb-6 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Details */}
        <div className="md:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">First Name</p>
              {isEditing ? (
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#C19B76] focus:border-[#C19B76]"
                />
              ) : (
                <p className="font-medium text-gray-900 text-lg">{user.firstName}</p>
              )}
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Last Name</p>
              {isEditing ? (
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#C19B76] focus:border-[#C19B76]"
                />
              ) : (
                <p className="font-medium text-gray-900 text-lg">{user.lastName}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Email Address</p>
              {/* Email is usually read-only unless we have a complex flow, so we keep it static */}
              <p className="font-medium text-gray-500">{user.email}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Phone Number</p>
              {isEditing ? (
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#C19B76] focus:border-[#C19B76]"
                />
              ) : (
                <p className="font-medium text-gray-900">{user.phone || 'Not provided'}</p>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Account Details</h4>
            <div className="flex space-x-4">
              <div className="px-4 py-2 rounded-full bg-green-50 border border-green-100 flex items-center">
                <CheckCircle size={14} className="text-green-500 mr-2" />
                <span className="text-xs font-medium text-green-700">Account Active</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Avatar */}
        <div className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-xl border border-gray-100">
          <div className="w-32 h-32 rounded-full bg-white border-4 border-white shadow-sm flex items-center justify-center overflow-hidden relative">
            <div className="w-full h-full bg-gradient-to-br from-[#D4AF37] to-[#C19B76] text-white flex items-center justify-center text-5xl font-serif font-bold uppercase shadow-inner">
              {user?.firstName ? user.firstName.charAt(0) : <User size={48} />}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ProfileView;
