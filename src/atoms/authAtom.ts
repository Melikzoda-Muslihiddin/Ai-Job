import { atom } from 'jotai';
import { jwtDecode } from 'jwt-decode';

// Define basic User type
export interface User {
  id: string;
  fullName: string;
  email: string;
  role: 'Candidate' | 'Organization' | 'Admin';
}

const getInitialToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
};

const getInitialUser = (): User | null => {
  const token = getInitialToken();
  if (token) {
    try {
      const decoded: any = jwtDecode(token);
      return {
        id: decoded.id || decoded.sub || '',
        fullName: decoded.fullName || decoded.unique_name || 'User',
        email: decoded.email || '',
        role: decoded.role || 'Candidate',
      };
    } catch (error) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
      }
      return null;
    }
  }
  return null;
};

export const tokenAtom = atom<string | null>(getInitialToken());
export const userAtom = atom<User | null>(getInitialUser());
