import { useState } from 'react';
import { useSetAtom } from 'jotai';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { jwtDecode } from 'jwt-decode';
import { api } from '../lib/axios.ts';
import { tokenAtom, userAtom, type User } from '../atoms/authAtom.ts';

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const setToken = useSetAtom(tokenAtom);
  const setUser = useSetAtom(userAtom);
  const navigate = useNavigate();

  const login = async (data: any) => {
    setLoading(true);
    try {
      const response = await api.post('/Auth/login', data);
      const { token, refreshToken } = response.data.data;
      if (!token) throw new Error('No token received');

      setToken(token);
      localStorage.setItem('token', token);
      localStorage.setItem('refreshToken', refreshToken);

      // Decode JWT to extract user information
      const decoded: any = jwtDecode(token);
      
      // Map decoded claims to our User interface
      // Note: adjust these keys based on your actual backend JWT structure
      const user: User = {
        id: decoded.id || decoded.sub || '',
        fullName: decoded.fullName || decoded.unique_name || 'User',
        email: decoded.email || '',
        role: decoded.role || 'Candidate',
      };

      setUser(user);
      toast.success('Successfully logged in!');
      navigate('/');
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || 'Login failed';
      toast.error(message);
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  const register = async (data: any) => {
    setLoading(true);
    try {
      await api.post('/Auth/register', data);
      toast.success('Registration successful! Please sign in.');
      navigate('/auth/login');
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || 'Registration failed';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      // Optional: Inform backend about logout
      await api.post('/Auth/logout').catch(() => {});
    } finally {
      setToken(null);
      setUser(null);
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      setLoading(false);
      toast.info('Logged out successfully.');
      navigate('/auth/login');
    }
  };

  return { login, register, logout, loading };
}
