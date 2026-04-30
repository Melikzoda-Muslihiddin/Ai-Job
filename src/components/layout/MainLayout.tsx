import { Outlet } from 'react-router';
import Navbar from './Navbar.tsx';

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#f3f2ef] flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20 pb-10">
        <Outlet />
      </main>
    </div>
  );
}
