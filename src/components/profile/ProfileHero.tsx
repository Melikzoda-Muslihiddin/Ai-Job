import { useAtomValue } from 'jotai';
import { userAtom } from '../../atoms/authAtom.ts';
import { Sparkles, MapPin, Camera } from 'lucide-react';

export default function ProfileHero() {
  const user = useAtomValue(userAtom);

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      {/* Banner */}
      <div className="h-48 bg-slate-800 relative group cursor-pointer">
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Camera className="text-white" size={32} />
        </div>
        
        {/* Avatar */}
        <div className="absolute -bottom-16 left-6 group/avatar">
          <div className="w-32 h-32 border-4 border-white rounded-full bg-gray-200 overflow-hidden shadow-md relative">
            <img 
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.fullName || '')}&background=random&size=256`} 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/avatar:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
              <Camera className="text-white" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Info Area */}
      <div className="pt-20 px-6 pb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{user?.fullName}</h1>
            <p className="text-base text-gray-700 mt-1">Frontend Developer at Microsoft</p>
            <div className="flex items-center gap-1 text-sm text-gray-500 mt-2">
              <MapPin size={14} />
              <span>Redmond, Washington, United States</span>
              <span className="mx-1">•</span>
              <button className="text-blue-600 font-bold hover:underline">Contact info</button>
            </div>
            <p className="text-sm text-blue-600 font-bold mt-2 hover:underline cursor-pointer">
              125 connections
            </p>
          </div>
          
          <div className="hidden md:block">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-blue-100 flex items-center justify-center rounded">
                 <img src="https://ui-avatars.com/api/?name=Microsoft&background=0078d4&color=fff" alt="MS" className="w-6" />
              </div>
              <span className="text-sm font-bold text-gray-800 hover:text-blue-600 cursor-pointer">Microsoft</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2 mt-4">
          <button className="px-4 py-1.5 bg-blue-600 text-white rounded-full font-bold text-sm hover:bg-blue-700 transition-colors">
            Open to
          </button>
          <button className="px-4 py-1.5 border border-blue-600 text-blue-600 rounded-full font-bold text-sm hover:bg-blue-50 transition-colors">
            Add profile section
          </button>
          <button className="px-4 py-1.5 border border-gray-500 text-gray-600 rounded-full font-bold text-sm hover:bg-gray-50 transition-colors flex items-center gap-2">
            <Sparkles size={16} className="text-blue-600" /> Enhance profile
          </button>
        </div>
      </div>
    </div>
  );
}
