import { useState } from 'react';
import { NavLink, Link } from 'react-router';
import { useAtomValue } from 'jotai';
import { 
  Search, 
  Home, 
  Users, 
  Briefcase, 
  MessageSquare, 
  Bell, 
  Grid, 
  ChevronDown,
  LogOut,
  User as UserIcon,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { userAtom } from '../../atoms/authAtom.ts';
import { useAuth } from '../../hooks/useAuth.ts';
import { cn } from '../../lib/utils.ts';

export default function Navbar() {
  const user = useAtomValue(userAtom);
  const { logout } = useAuth();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Users, label: 'My Network', path: '/network' },
    { icon: Briefcase, label: 'Jobs', path: '/jobs' },
    { icon: MessageSquare, label: 'Messaging', path: '/messages' },
    { icon: Bell, label: 'Notifications', path: '/notifications' },
    { icon: Sparkles, label: 'AI Assistant', path: '/ai' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50 h-14">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between gap-4">
        
        {/* LEFT: Logo & Search */}
        <div className="flex items-center gap-2 flex-1 md:flex-none">
          <Link to="/" className="text-2xl font-black tracking-tighter text-blue-600 italic">
            AI-JOB
          </Link>
          <div className="relative hidden md:block">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder="Search"
              className="bg-gray-100 border-none rounded-md py-1.5 pl-10 pr-4 text-sm w-64 focus:ring-2 focus:ring-blue-600/20 focus:w-80 transition-all outline-none"
            />
          </div>
        </div>

        {/* CENTER: Navigation Links */}
        <div className="flex items-center h-full">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "flex flex-col items-center justify-center min-w-[80px] h-full border-b-2 transition-colors relative group",
                isActive 
                  ? "border-black text-black" 
                  : "border-transparent text-gray-500 hover:text-black"
              )}
            >
              <item.icon size={22} className="mb-0.5" />
              <span className="text-[11px] font-medium hidden lg:block">{item.label}</span>
            </NavLink>
          ))}
        </div>

        {/* RIGHT: Profile & Business */}
        <div className="flex items-center gap-1 h-full border-l border-gray-100 pl-4">
          
          {/* Profile Dropdown */}
          <div className="relative h-full flex items-center">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex flex-col items-center justify-center min-w-[64px] h-full text-gray-500 hover:text-black transition-colors"
            >
              <div className="w-6 h-6 rounded-full bg-gray-200 overflow-hidden mb-0.5 border border-gray-100">
                {user?.fullName ? (
                  <img 
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.fullName)}&background=random`} 
                    alt="Me" 
                  />
                ) : (
                  <UserIcon size={20} className="m-auto" />
                )}
              </div>
              <div className="flex items-center text-[11px] font-medium hidden lg:flex">
                Me <ChevronDown size={12} className="ml-0.5" />
              </div>
            </button>

            {/* Dropdown Menu */}
            {isProfileOpen && (
              <>
                <div 
                  className="fixed inset-0 z-0" 
                  onClick={() => setIsProfileOpen(false)} 
                />
                <div className="absolute top-full right-0 mt-1 w-64 bg-white rounded-lg shadow-2xl border border-gray-100 py-2 z-10">
                  <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gray-100 overflow-hidden">
                       <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || '')}&background=random`} alt="User" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">{user?.fullName}</h4>
                      <p className="text-xs text-gray-500">{user?.role}</p>
                    </div>
                  </div>
                  <Link 
                    to={`/profile/${user?.id}`} 
                    className="block px-4 py-2 text-sm text-blue-600 hover:bg-gray-50 font-medium"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    View Profile
                  </Link>
                  <div className="border-t border-gray-100 mt-2">
                    <button 
                      onClick={() => { logout(); setIsProfileOpen(false); }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 flex items-center gap-2"
                    >
                      <LogOut size={16} /> Sign Out
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* For Business */}
          <button className="flex flex-col items-center justify-center min-w-[80px] h-full text-gray-500 hover:text-black border-l border-gray-100 ml-2">
            <Grid size={22} className="mb-0.5" />
            <span className="text-[11px] font-medium hidden lg:block">For Business</span>
          </button>

          {/* Premium CTA */}
          <Link 
            to="/premium" 
            className="hidden xl:flex items-center text-xs font-semibold text-amber-700 hover:underline max-w-[120px] text-center ml-2"
          >
            Try Premium for $0
          </Link>
        </div>

      </div>
    </nav>
  );
}
