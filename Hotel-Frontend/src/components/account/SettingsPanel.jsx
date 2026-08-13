import React, { useState } from 'react';
import { Lock, Mail, Shield, CreditCard, MapPin, Trash2, ChevronRight, Phone, ChevronDown, CheckCircle, AlertTriangle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const SettingsPanel = () => {
  const { currentUser, updatePassword, updateProfile, deleteAccount, logout } = useAuth();
  const navigate = useNavigate();
  
  const [expandedSection, setExpandedSection] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  
  // Password State
  const [passwordData, setPasswordData] = useState({
    passwordCurrent: '',
    password: '',
    passwordConfirm: ''
  });
  
  // Address State
  const [addressData, setAddressData] = useState({
    street: currentUser.address?.street || '',
    city: currentUser.address?.city || '',
    state: currentUser.address?.state || '',
    zip: currentUser.address?.zip || ''
  });
  
  // Delete State
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  const toggleSection = (section) => {
    if (expandedSection === section) {
      setExpandedSection(null);
    } else {
      setExpandedSection(section);
      setError('');
      setSuccess('');
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordData.password !== passwordData.passwordConfirm) {
      return setError('New passwords do not match');
    }
    
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      await updatePassword(passwordData);
      setSuccess('Password updated successfully');
      setPasswordData({ passwordCurrent: '', password: '', passwordConfirm: '' });
      setTimeout(() => setExpandedSection(null), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update password');
    } finally {
      setLoading(false);
    }
  };

  const handleNotificationToggle = async (type) => {
    try {
      const currentNotifications = currentUser.notifications || { email: true, phone: false };
      await updateProfile({ 
        notifications: { 
          ...currentNotifications, 
          [type]: !currentNotifications[type] 
        } 
      });
    } catch (err) {
      console.error('Failed to update notifications', err);
    }
  };

  const handleAddressSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      await updateProfile({ address: addressData });
      setSuccess('Address updated successfully');
      setTimeout(() => setExpandedSection(null), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update address');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    setLoading(true);
    try {
      await deleteAccount();
      logout();
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete account');
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-100 flex items-center">
          <AlertTriangle size={20} className="mr-2" /> {error}
        </div>
      )}
      
      {success && (
        <div className="bg-green-50 text-green-700 p-4 rounded-xl border border-green-100 flex items-center">
          <CheckCircle size={20} className="mr-2" /> {success}
        </div>
      )}

      {/* Change Password */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-colors">
        <div className="p-6 flex items-center justify-between cursor-pointer hover:bg-gray-50" onClick={() => toggleSection('password')}>
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-yellow-50 rounded-full flex items-center justify-center">
              <Lock className="text-yellow-600" size={24} />
            </div>
            <div>
              <h4 className="text-lg font-bold text-gray-900">Change Password</h4>
              <p className="text-sm text-gray-500">Update your account password to keep it secure.</p>
            </div>
          </div>
          <button className="flex items-center text-sm font-medium text-[#C19B76]">
            {expandedSection === 'password' ? 'Close' : 'Manage'} 
            {expandedSection === 'password' ? <ChevronDown size={16} className="ml-1" /> : <ChevronRight size={16} className="ml-1" />}
          </button>
        </div>
        
        {expandedSection === 'password' && (
          <div className="px-6 pb-6 pt-2 border-t border-gray-100 bg-gray-50/50">
            <form onSubmit={handlePasswordSubmit} className="space-y-4 mt-4 max-w-md">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                <input 
                  type="password" 
                  required
                  value={passwordData.passwordCurrent}
                  onChange={(e) => setPasswordData({...passwordData, passwordCurrent: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#C19B76] focus:border-[#C19B76]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                <input 
                  type="password" 
                  required
                  minLength="6"
                  value={passwordData.password}
                  onChange={(e) => setPasswordData({...passwordData, password: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#C19B76] focus:border-[#C19B76]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                <input 
                  type="password" 
                  required
                  minLength="6"
                  value={passwordData.passwordConfirm}
                  onChange={(e) => setPasswordData({...passwordData, passwordConfirm: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#C19B76] focus:border-[#C19B76]"
                />
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="bg-[#C19B76] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#a88562] transition-colors disabled:opacity-50"
              >
                {loading ? 'Updating...' : 'Update Password'}
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Phone Number Notifications */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between hover:border-gray-200 transition-colors">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
            <Phone className="text-blue-600" size={24} />
          </div>
          <div>
            <h4 className="text-lg font-bold text-gray-900">Phone Number Notifications</h4>
            <p className="text-sm text-gray-500">Manage what phone calls you receive from us.</p>
          </div>
        </div>
        <button 
          onClick={() => handleNotificationToggle('phone')}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${currentUser.notifications?.phone ? 'bg-[#C19B76]' : 'bg-gray-200'}`}
        >
          <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${currentUser.notifications?.phone ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
      </div>

      {/* Email Notifications */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between hover:border-gray-200 transition-colors">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
            <Mail className="text-blue-600" size={24} />
          </div>
          <div>
            <h4 className="text-lg font-bold text-gray-900">Email Notifications</h4>
            <p className="text-sm text-gray-500">Manage what emails you receive from us.</p>
          </div>
        </div>
        <button 
          onClick={() => handleNotificationToggle('email')}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${currentUser.notifications?.email !== false ? 'bg-[#C19B76]' : 'bg-gray-200'}`}
        >
          <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${currentUser.notifications?.email !== false ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
      </div>

      {/* Privacy & Security */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between opacity-70">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center">
            <Shield className="text-green-600" size={24} />
          </div>
          <div>
            <h4 className="text-lg font-bold text-gray-900">Privacy & Security</h4>
            <p className="text-sm text-gray-500">Manage your data and security preferences.</p>
          </div>
        </div>
        <span className="text-xs font-semibold bg-gray-100 text-gray-500 px-2 py-1 rounded">Coming Soon</span>
      </div>

      {/* Payment Methods */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between opacity-70">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center">
            <CreditCard className="text-purple-600" size={24} />
          </div>
          <div>
            <h4 className="text-lg font-bold text-gray-900">Payment Methods</h4>
            <p className="text-sm text-gray-500">Add, update, or remove your payment details.</p>
          </div>
        </div>
        <span className="text-xs font-semibold bg-gray-100 text-gray-500 px-2 py-1 rounded">Coming Soon</span>
      </div>

      {/* Saved Addresses */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-colors">
        <div className="p-6 flex items-center justify-between cursor-pointer hover:bg-gray-50" onClick={() => toggleSection('address')}>
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center">
              <MapPin className="text-orange-600" size={24} />
            </div>
            <div>
              <h4 className="text-lg font-bold text-gray-900">Saved Addresses</h4>
              <p className="text-sm text-gray-500">Manage your billing and mailing addresses.</p>
            </div>
          </div>
          <button className="flex items-center text-sm font-medium text-[#C19B76]">
            {expandedSection === 'address' ? 'Close' : 'Manage'} 
            {expandedSection === 'address' ? <ChevronDown size={16} className="ml-1" /> : <ChevronRight size={16} className="ml-1" />}
          </button>
        </div>
        
        {expandedSection === 'address' && (
          <div className="px-6 pb-6 pt-2 border-t border-gray-100 bg-gray-50/50">
            <form onSubmit={handleAddressSubmit} className="space-y-4 mt-4 max-w-2xl">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
                <input 
                  type="text" 
                  value={addressData.street}
                  onChange={(e) => setAddressData({...addressData, street: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#C19B76] focus:border-[#C19B76]"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input 
                    type="text" 
                    value={addressData.city}
                    onChange={(e) => setAddressData({...addressData, city: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#C19B76] focus:border-[#C19B76]"
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">State/Province</label>
                  <input 
                    type="text" 
                    value={addressData.state}
                    onChange={(e) => setAddressData({...addressData, state: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#C19B76] focus:border-[#C19B76]"
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">ZIP/Postal Code</label>
                  <input 
                    type="text" 
                    value={addressData.zip}
                    onChange={(e) => setAddressData({...addressData, zip: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#C19B76] focus:border-[#C19B76]"
                  />
                </div>
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="bg-[#C19B76] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#a88562] transition-colors disabled:opacity-50"
              >
                {loading ? 'Saving...' : 'Save Address'}
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Delete Account */}
      <div className="bg-white rounded-2xl shadow-sm border border-red-100 overflow-hidden mt-8 transition-colors">
        <div className="p-6 flex items-center justify-between cursor-pointer hover:bg-red-50/50" onClick={() => toggleSection('delete')}>
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center">
              <Trash2 className="text-red-600" size={24} />
            </div>
            <div>
              <h4 className="text-lg font-bold text-red-700">Delete Account</h4>
              <p className="text-sm text-red-500">Permanently delete your account and all data.</p>
            </div>
          </div>
          <button className="flex items-center text-sm font-medium text-red-600 bg-red-50 px-4 py-2 rounded-lg">
            {expandedSection === 'delete' ? 'Cancel' : 'Delete'}
          </button>
        </div>
        
        {expandedSection === 'delete' && (
          <div className="px-6 pb-6 pt-2 border-t border-red-100 bg-red-50/30">
            <div className="mt-4 p-4 bg-red-100 rounded-lg border border-red-200 text-red-800 text-sm mb-4">
              <strong>Warning:</strong> This action is irreversible. All your booking history, profile data, and settings will be permanently erased.
            </div>
            
            {!deleteConfirm ? (
              <button 
                onClick={() => setDeleteConfirm(true)}
                className="bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors"
              >
                I understand, delete my account
              </button>
            ) : (
              <div className="flex items-center space-x-4">
                <button 
                  onClick={handleDeleteAccount}
                  disabled={loading}
                  className="bg-red-700 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-800 transition-colors disabled:opacity-50"
                >
                  {loading ? 'Deleting...' : 'Confirm Deletion'}
                </button>
                <button 
                  onClick={() => setDeleteConfirm(false)}
                  className="text-gray-600 hover:text-gray-800 font-medium"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsPanel;
