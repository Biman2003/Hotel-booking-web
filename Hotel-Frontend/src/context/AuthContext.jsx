import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in on initial load
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get('/auth/me');
        if (response.data && response.data.data && response.data.data.user) {
          setCurrentUser(response.data.data.user);
        }
      } catch (error) {
        // Not logged in or token expired
        setCurrentUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const user = response.data.data.user;
      setCurrentUser(user);
      return user;
    } catch (error) {
      console.error("Login Error:", error);
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      // Backend expects username, email, password, etc. Let's make sure the form sends the right fields.
      // We will map firstName/lastName to a 'username' or whatever the backend expects if needed, 
      // but let's pass userData directly.
      const response = await api.post('/auth/register', userData);
      const user = response.data.data.user;
      setCurrentUser(user);
      return true;
    } catch (error) {
      console.error("Register Error:", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await api.get('/auth/logout');
      setCurrentUser(null);
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  const updateProfile = async (userData) => {
    try {
      const res = await api.put('/auth/me', userData);
      setCurrentUser(res.data.data.user);
      return res.data;
    } catch (err) {
      throw err;
    }
  };

  const updateAvatar = async (formData) => {
    try {
      const res = await api.put('/auth/avatar', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setCurrentUser(res.data.data.user);
      return res.data;
    } catch (err) {
      throw err;
    }
  };

  const updatePassword = async (passwordData) => {
    try {
      const res = await api.put('/auth/updateMyPassword', passwordData);
      setCurrentUser(res.data.data.user);
      return res.data;
    } catch (err) {
      throw err;
    }
  };

  const deleteAccount = async () => {
    try {
      await api.delete('/auth/deleteMe');
      setCurrentUser(null);
    } catch (err) {
      throw err;
    }
  };

  const value = {
    currentUser,
    login,
    register,
    logout,
    updateProfile,
    updateAvatar,
    updatePassword,
    deleteAccount,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
