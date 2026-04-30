import { useAtomValue } from 'jotai';
import { userAtom } from '../../atoms/authAtom.ts';
import { Bookmark, Users, Plus } from 'lucide-react';

export default function LeftSidebar() {
  const user = useAtomValue(userAtom);

  return (
    <div className="space-y-2">
      {/* Profile Card */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="h-14 bg-gradient-to-r from-blue-400 to-indigo-500" />
        <div className="px-4 pb-4">
          <div className="relative -mt-8 flex justify-center mb-3">
            <div className="w-16 h-16 rounded-full border-2 border-white bg-white overflow-hidden shadow-sm">
              <img 
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || '')}&background=random&size=128`} 
                alt="Avatar" 
              />
            </div>
          </div>
          <div className="text-center">
            <h3 className="font-semibold text-base hover:underline cursor-pointer">{user?.fullName}</h3>
            <p className="text-xs text-gray-500 mt-1">Frontend Developer at Microsoft</p>
          </div>
          
          <div className="border-t border-gray-100 mt-4 pt-3 space-y-3">
            <div className="flex justify-between items-center text-xs group cursor-pointer">
              <span className="text-gray-500 font-medium group-hover:text-black">Connections</span>
              <span className="text-blue-600 font-semibold">125</span>
            </div>
            <div className="flex justify-between items-center text-xs group cursor-pointer">
              <span className="text-gray-500 font-medium group-hover:text-black">Who viewed your profile</span>
              <span className="text-blue-600 font-semibold">42</span>
            </div>
          </div>
        </div>
      </div>

      {/* Links Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm py-3 px-4 sticky top-20">
        <div className="space-y-3">
          <button className="flex items-center gap-3 text-xs font-semibold text-gray-600 hover:text-blue-600 transition-colors w-full">
            <Bookmark size={16} />
            Saved items
          </button>
          <button className="flex items-center gap-3 text-xs font-semibold text-gray-600 hover:text-blue-600 transition-colors w-full">
            <Users size={16} />
            Groups
          </button>
          <button className="flex items-center gap-3 text-xs font-semibold text-gray-600 hover:text-blue-600 transition-colors w-full">
            <Plus size={16} />
            Events
          </button>
        </div>
      </div>
    </div>
  );
}
