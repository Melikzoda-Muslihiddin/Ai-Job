import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router';
import { api } from '../../lib/axios.ts';
import { useAtomValue } from 'jotai';
import { useTranslation } from 'react-i18next';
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
  Sparkles,
  Moon,
  Sun
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext.tsx';
import { userAtom } from '../../atoms/authAtom.ts';
import { useAuth } from '../../hooks/useAuth.ts';
import { cn } from '../../lib/utils.ts';

export default function Navbar() {
  const user = useAtomValue(userAtom);
  const { logout } = useAuth();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { t, i18n } = useTranslation();

  const [headerAvatar, setHeaderAvatar] = useState<string | null>(null);
  const [headerInitials, setHeaderInitials] = useState<string>("U");

  useEffect(() => {
    const loadHeaderProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        
        const payload = JSON.parse(atob(token.split('.')[1]));
        const myId = payload.sub || payload.id;
        const myName = payload.fullName || "User";
        setHeaderInitials(myName.substring(0, 2).toUpperCase());
        
        const res = await api.get(`/Profile/by-user/${myId}`);
        const avatarUrl = res.data?.data?.avatarUrl || res.data?.avatarUrl;
        if (avatarUrl) setHeaderAvatar(avatarUrl);
      } catch (e) {
        console.error("Failed to load header avatar", e);
      }
    };
    loadHeaderProfile();
  }, [user]);

  const getFullImageUrl = (path: string | undefined | null) => {
    if (!path) return "";
    if (path.startsWith("http")) return path;
    return `https://backendaijob.onrender.com${path.startsWith('/') ? '' : '/'}${path}`;
  };

  const navItems = [
    { icon: Home, label: 'home', path: '/' },
    { icon: Users, label: 'network', path: '/network' },
    { icon: Briefcase, label: 'jobs', path: '/jobs' },
    { icon: MessageSquare, label: 'messaging', path: '/messages' },
    { icon: Bell, label: 'notifications', path: '/notifications' },
    { icon: Sparkles, label: 'ai', path: '/ai' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white dark:bg-[#1d2226] border-b border-gray-200 dark:border-white/10 z-50 h-14 transition-colors">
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
              className="bg-gray-100 dark:bg-gray-800 dark:text-gray-100 border-none rounded-md py-1.5 pl-10 pr-4 text-sm w-64 focus:ring-2 focus:ring-blue-600/20 focus:w-80 transition-all outline-none"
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
                  ? "border-black text-black dark:border-white dark:text-white" 
                  : "border-transparent text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white"
              )}
            >
              <item.icon size={22} className="mb-0.5" />
              <span className="text-[11px] font-medium hidden lg:block">{t(`nav.${item.label}`)}</span>
            </NavLink>
          ))}
        </div>

        {/* RIGHT: Profile & Business */}
        <div className="flex items-center gap-4 shrink-0 h-full border-l border-gray-100 dark:border-gray-800 pl-4">
          
          {/* Language Switcher */}
          <select 
            value={i18n.language} 
            onChange={(e) => i18n.changeLanguage(e.target.value)}
            className="bg-transparent text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white text-xs font-semibold outline-none cursor-pointer hidden md:block"
          >
            <option value="en" className="text-black">EN</option>
            <option value="ru" className="text-black">RU</option>
            <option value="tj" className="text-black">TJ</option>
          </select>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="flex flex-col items-center justify-center min-w-[48px] h-full text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={22} className="mb-0.5" /> : <Moon size={22} className="mb-0.5" />}
            <span className="text-[11px] font-medium hidden lg:block">Theme</span>
          </button>

          {/* Profile Dropdown */}
          <div className="relative h-full flex items-center">
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex flex-col items-center justify-center min-w-[64px] h-full text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors"
            >
              <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold overflow-hidden mb-0.5 border border-gray-100 dark:border-gray-700">
                {headerAvatar ? (
                  <img src={getFullImageUrl(headerAvatar)} alt="Me" className="w-full h-full object-cover" />
                ) : (
                  headerInitials
                )}
              </div>
              <div className="flex items-center text-[11px] font-medium hidden lg:flex whitespace-nowrap">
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
                <div className="absolute top-full right-0 mt-1 w-64 bg-white dark:bg-[#1d2226] rounded-lg shadow-2xl border border-gray-100 dark:border-gray-700 py-2 z-10">
                  <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold overflow-hidden">
                      {headerAvatar ? (
                        <img src={getFullImageUrl(headerAvatar)} alt="User" className="w-full h-full object-cover" />
                      ) : (
                        headerInitials
                      )}
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm dark:text-gray-100">{user?.fullName}</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{user?.role}</p>
                    </div>
                  </div>
                  {user?.id ? (
                    <Link 
                      to={`/profile/${user.id}`} 
                      className="block px-4 py-2 text-sm text-blue-600 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      View Profile
                    </Link>
                  ) : (
                    <Link 
                      to="/auth/login" 
                      className="block px-4 py-2 text-sm text-blue-600 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      Sign In
                    </Link>
                  )}
                  <div className="border-t border-gray-100 dark:border-gray-800 mt-2">
                    <button 
                      onClick={() => { logout(); setIsProfileOpen(false); }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center gap-2"
                    >
                      <LogOut size={16} /> Sign Out
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* For Business */}
          <button className="flex flex-col items-center justify-center min-w-[80px] h-full text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white border-l border-gray-100 dark:border-gray-800 ml-2">
            <Grid size={22} className="mb-0.5" />
            <span className="text-[11px] font-medium hidden lg:block whitespace-nowrap">For Business</span>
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
