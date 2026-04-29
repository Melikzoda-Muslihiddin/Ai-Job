import { atomWithStorage } from 'jotai/utils';

// Define basic User type or use any for now
export interface User {
  id: string;
  fullName: string;
  email: string;
  role: 'Candidate' | 'Organization' | 'Admin';
}

export const tokenAtom = atomWithStorage<string | null>('token', null);
export const userAtom = atomWithStorage<User | null>('user', null);
