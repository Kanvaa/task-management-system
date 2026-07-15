import React, { createContext, useContext, useState, useEffect } from 'react';
import { authLogin, authRegister } from '../api/taskApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [username, setUsername] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Warm up the backend server immediately on app load (Render free tier spin-up)
    const warmUpBackend = async () => {
      try {
        const BASE_URL = `${process.env.REACT_APP_API_URL || 'https://task-management-system-f3zf.onrender.com'}`;
        await fetch(`${BASE_URL}/api/auth/ping`);
      } catch (err) {
        // Silent catch: just for warming up the server
      }
    };
    warmUpBackend();

    const savedToken = localStorage.getItem('token');
    const savedUsername = localStorage.getItem('username');
    if (savedToken) {
      setToken(savedToken);
      setUsername(savedUsername);
    }
    setLoading(false);
  }, []);

  const login = async (usernameInput, password) => {
    const data = await authLogin(usernameInput, password);
    localStorage.setItem('token', data.token);
    localStorage.setItem('username', data.username);
    setToken(data.token);
    setUsername(data.username);
    return data;
  };

  const register = async (usernameInput, email, password) => {
    const data = await authRegister(usernameInput, email, password);
    localStorage.setItem('token', data.token);
    localStorage.setItem('username', data.username);
    setToken(data.token);
    setUsername(data.username);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setToken(null);
    setUsername(null);
  };

  const isAuthenticated = !!token;

  if (loading) return null;

  return (
    <AuthContext.Provider value={{ token, username, isAuthenticated, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
