import { useAtomValue } from 'jotai';
import { userAtom } from '../../atoms/authAtom.ts';
import { Settings, ClipboardList, TrendingUp, PenSquare } from 'lucide-react';

export default function JobsSidebar() {
  const user = useAtomValue(userAtom);

  // Avatar shape: circle for individual users, rounded square for organisations
  const isOrganization = user?.role === 'Organization';
  const avatarShape = isOrganization ? 'rounded-lg' : 'rounded-full';

  return (
    <div className="space-y-2">
      {/* Mini Profile Card */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="h-12 bg-gray-200" />
        <div className="px-4 pb-4">
          <div className="relative -mt-6 flex justify-start mb-3">
            {/* Avatar shape is dynamic: circle for Candidate, rounded-square for Organization */}
            <div className={`w-12 h-12 border-2 border-white bg-white overflow-hidden shadow-sm ${avatarShape}`}>
              <img
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || '')}&background=random`}
                alt="Avatar"
              />
            </div>
          </div>
          <h3 className="font-semibold text-sm">{user?.fullName}</h3>
          <p className="text-xs text-gray-500">Frontend Developer at Microsoft</p>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm py-2 px-1">
        <button className="flex items-center gap-3 px-3 py-3 text-xs font-bold text-gray-600 hover:bg-gray-100 transition-colors w-full rounded-lg">
          <Settings size={18} />
          Preferences
        </button>
        <button className="flex items-center gap-3 px-3 py-3 text-xs font-bold text-gray-600 hover:bg-gray-100 transition-colors w-full rounded-lg">
          <ClipboardList size={18} />
          Job tracker
        </button>
        <button className="flex items-center gap-3 px-3 py-3 text-xs font-bold text-gray-600 hover:bg-gray-100 transition-colors w-full rounded-lg">
          <TrendingUp size={18} />
          My Career Insights
        </button>
      </div>

      {/* Post a Job — visible ONLY for Organization role */}
      {isOrganization && (
        <button className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full border-2 border-blue-600 text-blue-600 font-bold text-sm hover:bg-blue-50 transition-all">
          <PenSquare size={18} />
          Post a free job
        </button>
      )}

      {/* Footer */}
      <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 p-4 text-[11px] text-gray-500">
        <a href="#" className="hover:underline">About</a>
        <a href="#" className="hover:underline">Accessibility</a>
        <a href="#" className="hover:underline">Help Center</a>
        <a href="#" className="hover:underline">Privacy & Terms</a>
      </div>
    </div>
  );
}
