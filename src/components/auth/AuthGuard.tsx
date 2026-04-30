import { useAtomValue } from 'jotai';
import { Navigate, Outlet } from 'react-router';
import { tokenAtom } from '../../atoms/authAtom.ts';

export default function AuthGuard() {
  const token = useAtomValue(tokenAtom);

  if (!token) {
    return <Navigate to="/auth/login" replace />;
  }

  return <Outlet />;
}
