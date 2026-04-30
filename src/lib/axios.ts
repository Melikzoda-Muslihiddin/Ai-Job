import axios from 'axios';

import { getDefaultStore } from 'jotai';
import { tokenAtom } from '../atoms/authAtom.ts';

const store = getDefaultStore();

export const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = store.get(tokenAtom);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
